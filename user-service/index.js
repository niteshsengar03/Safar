import express from 'express';
import 'dotenv/config'

const app = express();

const port = 3000

app.get('/', (req, res) => {
    return res.json("hii");
})



const startServer = async () => {
    app.listen(port, () => {
        console.log(`App is running on port ` + process.env.PORT);
    })
}

startServer();