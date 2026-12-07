import { Database } from "bun:sqlite";
import type { PostType } from "./post.types";

export class PostRepository {
    constructor(private readonly database: Database) { }

    public init(): void {
        this.database.run(`
      CREATE TABLE IF NOT EXISTS posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        PostTitle TEXT NOT NULL,
        likes INTEGER NOT NULL,
        text TEXT NOT NULL,
        userName TEXT NOT NULL,
        date TEXT NOT NULL
      );
    `);
    }

    public findAll(): PostType[] {
        return this.database
            .query<PostType, []>("SELECT * FROM posts")
            .all();
    }

    public findById(id: number): PostType | null {
        return this.database
            .query<PostType, { $id: number }>("SELECT * FROM posts WHERE id = $id")
            .get({ $id: id });
    }

    public findByPostTitle(PostTitle: string): PostType | null {
        return this.database
            .query<
                PostType,
                { $PostTitle: string }
            >("SELECT * FROM posts WHERE PostTitle = $PostTitle")
            .get({ $PostTitle: PostTitle.trim().toLowerCase() });
    }

    public createPost(
        PostTitle: string,
        text: string,
        userName: string,
    ): PostType | null {
        return this.database
            .query<PostType, { $PostTitle: string; $text: string; $userName: string }>(
                `
        INSERT INTO users (PostTitle, text, userName)
         VALUES ($PostTitle, $text, $userName) RETURNING id, PostTitle, text
      `,
            )
            .get({ $PostTitle: PostTitle, $userName: userName.toLowerCase(), $text: text });
    }
    public update(id: number, PostTitle: string, text: string): PostType | null {
        return this.database
            .query<PostType, { $id: number; $PostTitle: string, text: string }>(
                `UPDATE posts
        SET PostTitle = $PostTitle, text = $text
        WHERE id = $id
        RETURNING *`,
            )
            .get({ $id: id, $PostTitle: PostTitle, text: $text })
    }
    public delete(id: number): void {
        this.database
            .quuery("DELETE FROM posts  WHERE id = $id")
            .run({ $id: id });
    }
}
