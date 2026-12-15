// Swagger (OpenAPI) description of the CampusBuzz API. Shown at /api/docs.
// All 10 Week 4 endpoints are listed for you. Week 5: F1 adds DELETE /api/posts/{id}.
const id = { name: "id", in: "path", required: true, schema: { type: "string", example: "p10" } };
const slug = { name: "slug", in: "path", required: true, schema: { type: "string", example: "hackathon-winners-meet-team-nullpointer" } };
const json = (example) => ({ required: true, content: { "application/json": { example: example } } });

module.exports = {
  openapi: "3.0.3",
  info: { title: "CampusBuzz API", version: "1.0.0", description: "The campus magazine API. WAD Capstone, VNRVJIET." },
  servers: [{ url: "http://localhost:5000" }],
  paths: {
    "/api/health": { get: { tags: ["Health"], summary: "Is the server running?", responses: { 200: { description: "{ status: 'ok' }" } } } },

    "/api/posts": {
      get: {
        tags: ["F1 · Read"], summary: "Published posts (?category, ?tag)",
        parameters: [
          { name: "category", in: "query", schema: { type: "string", example: "TECH" } },
          { name: "tag", in: "query", schema: { type: "string", example: "beginners" } }
        ],
        responses: { 200: { description: "Published posts, newest first" } }
      },
      post: {
        tags: ["F2 · Write"], summary: "Create a draft",
        requestBody: json({ authorId: "u1", title: "Robotics Club open day", category: "CLUBS", tags: ["robotics", "open-day"], body: "Paste the 230-word sample text" }),
        responses: { 201: { description: "The new draft: p25, 230 words, reading time 2" } }
      }
    },
    "/api/posts/{slug}": { get: { tags: ["F1 · Read"], summary: "One published post", parameters: [slug], responses: { 200: { description: "The post" }, 404: { description: "Post not found" } } } },
    "/api/posts/{id}/comments": {
      get: { tags: ["F1 · Read"], summary: "A post's comments", parameters: [id], responses: { 200: { description: "Comments, oldest first" } } },
      post: { tags: ["F1 · Read"], summary: "Add a comment", parameters: [id], requestBody: json({ userId: "u1", text: "Is it open to 1st years?" }), responses: { 201: { description: "The new comment" } } }
    },
    "/api/posts/{id}": { put: { tags: ["F2 · Write"], summary: "Save a draft again", parameters: [id], requestBody: json({ title: "My first React app: three mistakes I made", category: "TECH", tags: ["react"], body: "…" }), responses: { 200: { description: "The saved draft" } } } },
    "/api/posts/{id}/submit": { put: { tags: ["F2 · Write"], summary: "Submit for review (100+ words)", parameters: [id], responses: { 200: { description: "Now IN_REVIEW" }, 400: { description: "Write at least 100 words" } } } },
    "/api/my-posts": { get: { tags: ["F3 · Review"], summary: "My posts (?userId=u1)", parameters: [{ name: "userId", in: "query", schema: { type: "string", example: "u1" } }], responses: { 200: { description: "Every status, newest first" } } } },
    "/api/review-queue": { get: { tags: ["F3 · Review"], summary: "Posts in review", responses: { 200: { description: "IN_REVIEW posts, oldest first" } } } },
    "/api/posts/{id}/status": { put: { tags: ["F3 · Review"], summary: "Publish or send back", parameters: [id], requestBody: json({ status: "DRAFT", note: "Add the venue." }), responses: { 200: { description: "The post" }, 409: { description: "Only posts in review" } } } }
  }
};
