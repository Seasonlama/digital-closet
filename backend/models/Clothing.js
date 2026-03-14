const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let clothes = {
    tops: ["Black Hoodie", "White T-Shirt"],
    bottoms: ["Blue Jeans", "Black Shorts"],
    shoes: ["White Sneakers", "Running Shoes"]
};

app.get("/api/outfit", (req, res) => {

    const randomTop = clothes.tops[Math.floor(Math.random() * clothes.tops.length)];
    const randomBottom = clothes.bottoms[Math.floor(Math.random() * clothes.bottoms.length)];
    const randomShoes = clothes.shoes[Math.floor(Math.random() * clothes.shoes.length)];

    res.json({
        top: randomTop,
        bottom: randomBottom,
        shoes: randomShoes
    });

});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});