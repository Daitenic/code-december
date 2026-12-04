import { Context, Hono, type TypedResponse } from "hono";

export class ApplicationController {
  public routes(): Hono {
    return new Hono()
        .get('/', this.hello.bind(this));
  }

  public hello(c: Context): TypedResponse<{ message: string }> {
    return c.json({ message: "Hello, test!" });
  }
}
