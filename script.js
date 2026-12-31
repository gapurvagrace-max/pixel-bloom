
const canvas = document.getElementById("bouquet");
const ctx = canvas.getContext("2d");

const W = 320;
const H = 400;
const P = 4;

canvas.width = W;
canvas.height = H;

ctx.imageSmoothingEnabled = false;

// Pixel drawing
function pixel(x, y, color, size = P) {
    ctx.fillStyle = color;
    ctx.fillRect(
        Math.round(x),
        Math.round(y),
        size,
        size
    );
}

// Pixel line
function line(x1, y1, x2, y2, color) {
    const steps = Math.max(
        Math.abs(x2 - x1),
        Math.abs(y2 - y1)
    );

    for (let i = 0; i <= steps; i++) {
        const t = i / steps;

        pixel(
            x1 + (x2 - x1) * t,
            y1 + (y2 - y1) * t,
            color
        );
    }
}

// Flower colours
const palette = {
    pink: {
        light: "#ffd0df",
        main: "#ed8eaf",
        dark: "#b95782"
    },

    purple: {
        light: "#e5c9ff",
        main: "#ad80d4",
        dark: "#76529e"
    },

    yellow: {
        light: "#fff0a6",
        main: "#efc65e",
        dark: "#bd8741"
    },

    coral: {
        light: "#ffc4b9",
        main: "#ed927f",
        dark: "#b75e5c"
    }
};

// Draw a flower with layered petals
function flower(x, y, type, size = 1) {

    const c = palette[type];
    const petals = 8;
    const radius = 12 * size;

    for (let i = 0; i < petals; i++) {

        const angle =
            (Math.PI * 2 * i) / petals;

        const px =
            x + Math.cos(angle) * radius;

        const py =
            y + Math.sin(angle) * radius;

        pixel(px, py, c.dark, P * 3);

        pixel(
            px - P,
            py - P,
            c.main,
            P * 2
        );

        pixel(
            px - P,
            py - P * 2,
            c.light,
            P
        );
    }

    // Flower centre
    pixel(
        x - P,
        y - P,
        c.light,
        P * 3
    );

    pixel(
        x,
        y,
        "#f7d77c",
        P
    );
}

// Draw green stems
function stem(x1, y1, x2, y2) {

    line(x1, y1, x2, y2, "#426c4c");

    pixel(x1 + 3, y1, "#82a36a", P);
}

// Draw leaves
function leaf(x, y, direction = 1) {

    const shades = [
        "#477c52",
        "#669565",
        "#86a875"
    ];

    for (let i = 0; i < 5; i++) {

        pixel(
            x + i * P * direction,
            y - i * P,
            shades[i % 3],
            P * 2
        );

        pixel(
            x + i * P * direction,
            y + P,
            shades[(i + 1) % 3]
        );
    }
}

// Bouquet positions
const flowers = [
    {x:105,y:150,type:"pink",size:1.1},
    {x:145,y:105,type:"purple",size:1.2},
    {x:190,y:135,type:"yellow",size:1.1},
    {x:220,y:175,type:"pink",size:1},
    {x:75,y:185,type:"yellow",size:1},
    {x:130,y:195,type:"coral",size:1.1},
    {x:180,y:210,type:"purple",size:1},
    {x:225,y:220,type:"yellow",size:1},
    {x:155,y:160,type:"pink",size:1.2}
];

// Draw the complete bouquet
function drawBouquet() {

    ctx.clearRect(0, 0, W, H);

    // Stems
    flowers.forEach(f => {
        stem(f.x, f.y, 160, 360);
    });

    // Leaves
    leaf(120, 280, -1);
    leaf(170, 300, 1);
    leaf(135, 325, -1);
    leaf(180, 335, 1);
    leaf(155, 250, -1);

    // Flowers
    flowers.forEach(f => {
        flower(
            f.x,
            f.y,
            f.type,
            f.size
        );
    });
}

// Draw bouquet
drawBouquet();

