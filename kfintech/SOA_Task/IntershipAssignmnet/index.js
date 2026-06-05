import express from "express";
// import dotenv from "dotenv";


const app = express();
app.use(express.json());

const PORT = 3000;

app.use("/", (req, res) => {
    res.status(200).json({message: "You are currently in the homr page of the app!"});
});

app.listen(PORT, () => console.log(`Server is ruuning in thr port: ${PORT}`));

export default app;