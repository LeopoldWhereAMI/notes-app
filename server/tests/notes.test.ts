import { afterAll, beforeAll, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../src/app.js";
import { prisma } from "../src/lib/prisma.js";

const nonExistentId = 2_147_483_647;

beforeAll(async () => {
  const result = await prisma.$queryRaw<
    { current_database: string }[]
  >`SELECT current_database()`;

  expect(result[0].current_database).toBe("notes_test");
});

describe("POST /api/notes", () => {
  it("returns 400 if title is empty", async () => {
    await request(app)
      .post("/api/notes")
      .send({ title: "", content: "Test content" })
      .expect(400);
  });

  it("returns 400 if JSON is incorrect", async () => {
    await request(app)
      .post("/api/notes")
      .set("Content-Type", "application/json")
      .send("incorrect json")
      .expect(400);
  });

  it("returns 201 if request is correct", async () => {
    let noteId: number | undefined;

    try {
      const response = await request(app)
        .post("/api/notes")
        .send({
          title: "Test title",
          content: "Test content",
        })
        .expect(201);

      noteId = response.body.id;

      expect(response.body).toMatchObject({
        title: "Test title",
        content: "Test content",
      });

      expect(response.body.id).toBeTypeOf("number");
    } finally {
      if (noteId !== undefined) {
        await prisma.note.delete({
          where: { id: noteId },
        });
      }
    }
  });
});

describe("GET /api/notes/:id", () => {
  it("returns 200 if note is found", async () => {
    let noteId: number | undefined;

    try {
      const note = await prisma.note.create({
        data: {
          title: "Test note",
          content: "Test content",
        },
      });

      noteId = note.id;

      await request(app).get(`/api/notes/${noteId}`).expect(200);
    } finally {
      if (noteId !== undefined) {
        await prisma.note.delete({
          where: { id: noteId },
        });
      }
    }
  });

  it("returns 404 if note is not found", async () => {
    await request(app).get(`/api/notes/${nonExistentId}`).expect(404);
  });

  it("returns 400 if ID is negative", async () => {
    await request(app).get("/api/notes/-1").expect(400);
  });

  it("returns 400 if ID is not a number", async () => {
    await request(app).get("/api/notes/abc").expect(400);
  });
});

describe("PATCH /api/notes/:id", () => {
  it("returns 200 if note is updated", async () => {
    let noteId: number | undefined;

    try {
      const note = await prisma.note.create({
        data: {
          title: "Old title",
          content: "Test content",
        },
      });

      noteId = note.id;

      const response = await request(app)
        .patch(`/api/notes/${noteId}`)
        .send({ title: "Updated title" })
        .expect(200);

      expect(response.body.title).toBe("Updated title");
      expect(response.body.content).toBe("Test content");
    } finally {
      if (noteId !== undefined) {
        await prisma.note.delete({ where: { id: noteId } });
      }
    }
  });

  it("returns 400 if request body is empty", async () => {
    let noteId: number | undefined;

    try {
      const note = await prisma.note.create({
        data: {
          title: "Old title",
          content: "Test content",
        },
      });

      noteId = note.id;

      await request(app).patch(`/api/notes/${noteId}`).send({}).expect(400);
    } finally {
      if (noteId !== undefined) {
        await prisma.note.delete({ where: { id: noteId } });
      }
    }
  });

  it("returns 404 if note not found", async () => {
    await request(app)
      .patch(`/api/notes/${nonExistentId}`)
      .send({ title: "New title", content: "New content" })
      .expect(404);
  });
});

describe("DELETE /api/notes/:id", () => {
  it("returns 204 if note is deleted", async () => {
    let noteId: number | undefined;

    try {
      const note = await prisma.note.create({
        data: {
          title: "Test title",
          content: "Test content",
        },
      });

      noteId = note.id;

      await request(app).delete(`/api/notes/${noteId}`).expect(204);
    } finally {
      if (noteId !== undefined) {
        await prisma.note.deleteMany({
          where: { id: noteId },
        });
      }
    }
  });

  it("returns 404 if note is already deleted", async () => {
    let noteId: number | undefined;

    try {
      const note = await prisma.note.create({
        data: {
          title: "Test title",
          content: "Test content",
        },
      });

      noteId = note.id;

      await request(app).delete(`/api/notes/${noteId}`).expect(204);
      await request(app).delete(`/api/notes/${noteId}`).expect(404);
    } finally {
      if (noteId !== undefined) {
        await prisma.note.deleteMany({
          where: { id: noteId },
        });
      }
    }
  });

  it("returns 400 if ID is incorrect", async () => {
    await request(app).delete("/api/notes/abc").expect(400);
  });
});

afterAll(async () => {
  await prisma.$disconnect();
});
