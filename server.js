const express = require("express");
const app = express();
const port = 3000;

app.use(express.static("public"));

app.get('/api/roll', (req, res) => {

    const dice1 = Math.floor(Math.random() * 6) + 1;
    const dice2 = Math.floor(Math.random() * 6) + 1;
    const dice3 = Math.floor(Math.random() * 6) + 1;

    const total = dice1 + dice2 + dice3;

    let result = (total >= 11) ? 'สูง' : 'ต่ำ';

    res.json({
        dice: [dice1, dice2, dice3],
        total: total,
        result: result
    });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});