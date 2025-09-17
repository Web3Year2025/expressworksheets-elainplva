import express, {Application, Request, Response} from "express";

const PORT = process.env.PORT || 3030;

const app: Application = express();

app.get("/ping", async (_req : Request, res: Response) => {
    res.json({
    message: "hello from Elain Polakova s00250500",
    });
});

app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
});
