const request = require("supertest");
const app = require("../index");
const { connectToDatabase, clearDatabase } = require("../db.connection");

describe("lab testing:", () => {
    let token;
    let userId;
    let todoId;

    beforeAll(async () => {
        await connectToDatabase();
        await clearDatabase();

        const signupRes = await request(app)
            .post("/user/signup")
            .send({ name: "ahmed", email: "ahmed@test.com", password: "123456" });
        userId = signupRes.body.data._id;

        const loginRes = await request(app)
            .post("/user/login")
            .send({ email: "ahmed@test.com", password: "123456" });
        token = loginRes.body.data;

        const todoRes = await request(app)
            .post("/todo")
            .set("Authorization", token)
            .send({ title: "my first todo" });
        todoId = todoRes.body.data._id;
    });

    afterAll(async () => {
        await clearDatabase();
    });

    describe("users routes:", () => {
        it("(GET /user/search) should respond with the correct user with the name requested", async () => {
            const res = await request(app)
                .get("/user/search")
                .query({ name: "ahmed" });
            expect(res.status).toBe(200);
            expect(res.body.data).toBeDefined();
            expect(res.body.data.name).toBe("ahmed");
            expect(res.body.data.email).toBe("ahmed@test.com");
        });

        it("GET /user/search with invalid name should respond with status 404 and the message", async () => {
            const res = await request(app)
                .get("/user/search")
                .query({ name: "nonexistent" });
            expect(res.status).toBe(404);
            expect(res.body.message).toBe("There is no user with name: nonexistent");
        });
    });

    describe("todos routes:", () => {
        it("(PATCH /todo) without title with id only should respond with res status 400 and a message", async () => {
            const res = await request(app)
                .patch(`/todo/${todoId}`)
                .set("Authorization", token)
                .send({});
            expect(res.status).toBe(400);
            expect(res.body.message).toBe("must provide title and id to edit todo");
        });

        it("(PATCH /todo) with id and title should respond with status 200 and the new todo", async () => {
            const res = await request(app)
                .patch(`/todo/${todoId}`)
                .set("Authorization", token)
                .send({ title: "updated todo" });
            expect(res.status).toBe(200);
            expect(res.body.data).toBeDefined();
            expect(res.body.data.title).toBe("updated todo");
            expect(res.body.data._id).toBe(todoId);
        });

        it("(GET /todo/user) should respond with the user's all todos", async () => {
            const res = await request(app)
                .get("/todo/user")
                .set("Authorization", token);
            expect(res.status).toBe(200);
            expect(res.body.data).toBeDefined();
            expect(res.body.data.length).toBeGreaterThan(0);
            expect(res.body.data[0].userId).toBe(userId);
        });

        it("(GET /todo/user) for a user hasn't any todo, should respond with status 200 and a message", async () => {
            const signupRes = await request(app)
                .post("/user/signup")
                .send({ name: "emptyuser", email: "empty@test.com", password: "123456" });

            const loginRes = await request(app)
                .post("/user/login")
                .send({ email: "empty@test.com", password: "123456" });
            const emptyToken = loginRes.body.data;

            const res = await request(app)
                .get("/todo/user")
                .set("Authorization", emptyToken);
            expect(res.status).toBe(200);
            expect(res.body.message).toBe("Couldn't find any todos for this user");
        });
    });

});