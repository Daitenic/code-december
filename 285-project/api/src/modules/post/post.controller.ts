import { Context, Hono, TypedResponse } from "hono";
import { ApplicationValidator } from "../application.validator";
import {
  IDParamSchema,
  type ApplicationEnvironment,
  type ApplicationResult,
  type IDParamType,
} from "../application.types";
import type { PostRepository } from "./post.repository";
import {
  postCreateSchema,
  postUpdateSchema,
  type PostCreateType,
  type PostType,
  type PostUpdateType,
} from "./post.types";

export class PostController {
  constructor(private readonly repository: PostRepository) {}

  public routes(): Hono<ApplicationEnvironment> {
    return new Hono<ApplicationEnvironment>()
      .get("/", this.findAll.bind(this))
      .get(
        "/:id",
        ApplicationValidator.validate("param", IDParamSchema),
        this.findById.bind(this),
      )
      .post(
        "/",
        ApplicationValidator.validate("json", postCreateSchema),
        this.create.bind(this),
      )
      .patch(
        "/:id",
        ApplicationValidator.validate("param", IDParamSchema),
        ApplicationValidator.validate("json", postUpdateSchema),
        this.update.bind(this),
      )
      .delete(
        "/:id",
        ApplicationValidator.validate("param", IDParamSchema),
        this.remove.bind(this),
      );
  }

  public async findAll(
    c: Context<ApplicationEnvironment>,
  ): Promise<TypedResponse<ApplicationResult<PostType[]>>> {
    return c.json({
      success: true,
      data: this.repository.findAll(),
    });
  }

  public async findById(
    c: Context<ApplicationEnvironment, "/:id", { out: { param: IDParamType } }>,
  ): Promise<TypedResponse<ApplicationResult<PostType>>> {
    const { id } = c.req.valid("param");
    const post = this.repository.findById(id);

    if (!post) {
      return c.json({ success: false, error: "Post not found" }, 404);
    }

    return c.json({ success: true, data: post });
  }

  public async create(
    c: Context<ApplicationEnvironment, "/", { out: { json: PostCreateType } }>,
  ): Promise<TypedResponse<ApplicationResult<PostType>>> {
    const { PostTitle, text } = c.req.valid("json");
    const user = c.get("user");
    const post = this.repository.create(PostTitle, text, user.email);

    return c.json({ success: true, data: post! });
  }

  public async update(
    c: Context<
      ApplicationEnvironment,
      "/:id",
      { out: { param: IDParamType; json: PostUpdateType } }
    >,
  ): Promise<TypedResponse<ApplicationResult<PostType>>> {
    const { id } = c.req.valid("param");
    const { PostTitle, text } = c.req.valid("json");
    const user = c.get("user");

    const post = this.repository.findById(id);
    if (!post) {
      return c.json({ success: false, error: "Post not found" }, 404);
    }
    if (post.userName !== user.email) {
      return c.json({ success: false, error: "Forbidden" }, 403);
    }

    const updated = this.repository.update(
      id,
      PostTitle ?? post.PostTitle,
      text ?? post.text,
    );
    return c.json({ success: true, data: updated! });
  }

  public async remove(
    c: Context<ApplicationEnvironment, "/:id", { out: { param: IDParamType } }>,
  ): Promise<TypedResponse<ApplicationResult<{ id: number }>>> {
    const { id } = c.req.valid("param");
    const user = c.get("user");

    const post = this.repository.findById(id);
    if (!post) {
      return c.json({ success: false, error: "Post not found" }, 404);
    }
    if (post.userName !== user.email) {
      return c.json({ success: false, error: "Forbidden" }, 403);
    }

    this.repository.delete(id);
    return c.json({ success: true, data: { id } });
  }
}