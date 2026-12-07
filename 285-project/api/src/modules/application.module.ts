import { Hono } from "hono";
import { Database } from "bun:sqlite";
import { UsersModule } from "./users/users.module";
import { PostModule } from "./post/post.module";

export class ApplicationModule {
  private readonly server: Hono; // CHANGED
  private readonly database: Database;
  private readonly users: UsersModule;
  private readonly post: PostModule;

  constructor() {
    this.server = new Hono(); // CHANGED
    this.database = new Database("api.sqlite");
    this.users = new UsersModule(this.database);
    this.post = new PostModule(this.database);
  }

  public init(): ApplicationModule {
    const { usersRouter, authRouter, validate } = this.users.init();
    const {postRouter} = this.post.init();

    this.server.use('*', validate);

    this.server.route('/users', usersRouter)
    this.server.route('/auth', authRouter)
    this.server.route('/posts', postRouter)

    return this;
  }
  // CHANGED
  public start(): Hono {
    return this.server;
  }
}
