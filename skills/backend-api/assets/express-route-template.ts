// ForgeKit Express route template: validation, layering, auth, central errors.
import { Router, type Request, type Response, type NextFunction } from "express";
import { z } from "zod";

// ---- Schema (validation at the edge) ----
const createPostSchema = z.object({
  title: z.string().min(1).max(200),
  body: z.string().min(1),
  published: z.boolean().default(false),
});
type CreatePostInput = z.infer<typeof createPostSchema>;

// ---- Errors ----
export class AppError extends Error {
  constructor(public status: number, public code: string, message: string, public details?: unknown) {
    super(message);
  }
}

// ---- Service (business logic only) ----
const postsService = {
  async create(userId: string, input: CreatePostInput) {
    // return db.post.create({ data: { ...input, authorId: userId } });
    return { id: "new-id", authorId: userId, ...input };
  },
  async getForUser(userId: string, id: string) {
    const post = null as null | { id: string; authorId: string }; // await db.post.findUnique(...)
    if (!post) throw new AppError(404, "NOT_FOUND", "Post not found.");
    if (post.authorId !== userId) throw new AppError(403, "FORBIDDEN", "Not your post."); // object-level auth
    return post;
  },
};

// ---- Middleware helpers ----
const validate =
  <T extends z.ZodTypeAny>(schema: T) =>
  (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return next(
        new AppError(422, "VALIDATION_ERROR", "Some fields are invalid.",
          result.error.issues.map((i) => ({ field: i.path.join("."), message: i.message })))
      );
    }
    req.body = result.data; // only whitelisted, parsed fields
    next();
  };

// Assumes an auth middleware earlier in the chain sets req.user.
type AuthedRequest = Request & { user: { id: string } };

// ---- Routes (thin controllers) ----
export const postsRouter = Router();

postsRouter.post("/", validate(createPostSchema), async (req, res, next) => {
  try {
    const post = await postsService.create((req as AuthedRequest).user.id, req.body);
    res.status(201).location(`/v1/posts/${post.id}`).json(post);
  } catch (err) {
    next(err);
  }
});

postsRouter.get("/:id", async (req, res, next) => {
  try {
    res.json(await postsService.getForUser((req as AuthedRequest).user.id, req.params.id));
  } catch (err) {
    next(err);
  }
});

// ---- Central error handler (register last in app.ts) ----
export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction) {
  const requestId = req.headers["x-request-id"];
  if (err instanceof AppError) {
    return res.status(err.status).json({ error: { code: err.code, message: err.message, details: err.details, requestId } });
  }
  console.error({ err, requestId }); // use a structured logger in production
  res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Something went wrong.", requestId } });
}
