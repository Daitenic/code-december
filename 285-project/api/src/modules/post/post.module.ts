import { Database } from "bun:sqlite";
import { PostRepository } from "./post.repository";
import { PostController } from "./post.controller";

export class PostModule {
  private readonly repository: PostRepository;
  private readonly post: PostController;


  constructor(private readonly database: Database) {
    this.repository = new PostRepository(this.database);
    this.post = new PostController(this.repository);

  }

  public init() {
    this.repository.init();

    return {
      postRouter: this.post.routes(),
    }

  }
}
