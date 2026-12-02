const r = require("raylib");

function running() {
    return !r.WindowShouldClose();
}

function setup() {
    const WIDTH = 800;
    const HEIGHT = 800;
    let score = 0;
    const snake = setupSnake();
    const isGameOver = false;
    const food = initFood(WIDTH, HEIGHT);

    r.SetTraceLogLevel(r.LOG_NONE)
    r.InitWindow(WIDTH, HEIGHT, "Magic");
    r.SetTargetFPS(8);

    return {
        WIDTH,
        HEIGHT,
        score,
        snake,
        food,
        isGameOver,
    }
}

function initFood(WIDTH, HEIGHT) {
    const rx = (Math.random() * 1000) % (WIDTH - 100) + 50;
    const ry = (Math.random() * 1000) % (HEIGHT - 100) + 50;
    const x = rx - (rx % 20);
    const y = ry - (ry % 20);

    return {
        x: x,
        y: y,
    };
}

function setupSnake() {
    const snakeCell0 = {
        x: 100,
        y: 650,
        width: 20,
        height: 20,
        velocity: {
            x: 20,
            y: 0,
        }
    };

    const snakeCell1 = {
        x: snakeCell0.x + snakeCell0.width,
        y: 650,
        width: 20,
        height: 20,
    };

    const snakeCell2 = {
        x: snakeCell1.x + snakeCell1.width,
        y: 650,
        width: 20,
        height: 20,
    };

    const snake = [snakeCell0, snakeCell1, snakeCell2];
    return snake;
}

function isGameOver(w) {
    if (w.snake[0].x <= 50 || w.snake[0].x + 20 >= 740 || w.snake[0].y <= 50 || w.snake[0].y + 20 >= 750) {
        w.isGameOver = true;
    }
}

function update(world) {
    if (world.isGameOver) return;
    isGameOver(world);
    changeDirection(world);
    moveSnake(world);

    generateFood(world);
}

function hasEaten(s, f) {
    if (s[0].x === f.x && s[0].y === f.y) {
        return true;
    }

    return false;
}

function generateFood(world) {
    if (hasEaten(world.snake, world.food)) {
        world.score++;
        createCell(world.snake);
        const ranX = (Math.random() * 1000) % (world.WIDTH - 100) + 50;
        const ranY = (Math.random() * 1000) % (world.HEIGHT - 100) + 50;
        world.food.x = ranX - (ranX % 20);
        world.food.y = ranY - (ranY % 20);
    }
}

function createCell(s) {
    const length = s.length;
    const isMovingAlongX = s[length - 1].y === s[length - 2].y;
    const isMovingAlongY = s[length - 1].x === s[length - 2].x;
    const isGoingLeft = s[length - 1].x > s[length - 2].x;
    const isGoingUp = s[length - 1].y > s[length - 2].y;

    if (isMovingAlongX) {
        if (isGoingLeft) {
            s.push({
                x: s[length - 1].x + 20,
                y: s[length - 1].y,
                width: 20,
                height: 20,
            })
            return;
        }
        s.push({
            x: s[length - 1].x - 20,
            y: s[length - 1].y,
            width: 20,
            height: 20,
        })
        return;

    }

    if (isMovingAlongY) {
        if (isGoingUp) {
            s.push({
                x: s[length - 1].x,
                y: s[length - 1].y + 20,
                width: 20,
                height: 20,
            })
            return;
        }
        s.push({
            x: s[length - 1].x,
            y: s[length - 1].y - 20,
            width: 20,
            height: 20,
        })
        return;

    }
}

function moveSnake(world) {
    let oldX = world.snake[0].x;
    let oldY = world.snake[0].y;
    let old1X;
    let old1Y;

    world.snake[0].x += world.snake[0].velocity.x;
    world.snake[0].y += world.snake[0].velocity.y;

    for (let i = 1; i < world.snake.length; i++) {
        if (i % 2 === 1) {
            old1X = world.snake[i].x;
            old1Y = world.snake[i].y;

            world.snake[i].x = oldX;
            world.snake[i].y = oldY;
        } else {

            oldX = world.snake[i].x;
            oldY = world.snake[i].y;

            world.snake[i].x = old1X;
            world.snake[i].y = old1Y;
        }

    }
}

function changeDirection(world) {
    if ((r.IsKeyDown(r.KEY_W) || r.IsKeyDown(r.KEY_UP)) && world.snake[0].velocity.y === 0) {
        world.snake[0].velocity.x = 0;
        world.snake[0].velocity.y = -20;
    }
    if ((r.IsKeyDown(r.KEY_A) || r.IsKeyDown(r.KEY_LEFT)) && world.snake[0].velocity.x === 0) {
        world.snake[0].velocity.x = -20;
        world.snake[0].velocity.y = 0;
    }
    if (r.IsKeyDown(r.KEY_S) || r.IsKeyDown(r.KEY_DOWN) && world.snake[0].velocity.y === 0) {
        world.snake[0].velocity.x = 0;
        world.snake[0].velocity.y = 20;
    }
    if ((r.IsKeyDown(r.KEY_D) || r.IsKeyDown(r.KEY_RIGHT)) && world.snake[0].velocity.x === 0) {
        world.snake[0].velocity.x = 20;
        world.snake[0].velocity.y = 0;
    }
}

function chooseColor(i) {

    const color = {
        0: r.BLUE,
        1: r.YELLOW,
        2: r.GREEN,
    }

    return color[i % 3];
}

function draw(world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    drawFrame(world);
    writeScore(world);
    drawSnake(world);
    drawFood(world);
    if (world.isGameOver) {
        r.DrawText("Game Over!", 200, 400, 20, r.RED)
    }
    r.EndDrawing();
}

function drawFrame(w) {
    for (let i = 0; i < w.HEIGHT; i++) {
        for (let j = 0; j < w.HEIGHT; j++) {
            r.DrawRectangle(j, i, 1, 1, i % 2 === 0 && j % 2 === 0 ? r.MAGENTA : r.BROWN);
        }
    }
    r.DrawRectangle(50, 50, w.WIDTH - 100, w.HEIGHT - 100, r.BEIGE);
    r.DrawRectangleLines(50, 50, w.WIDTH - 100, w.HEIGHT - 100, r.BLACK);
}

function writeScore(world) {
    r.DrawText(`SCORE: ${world.score}`, 0, 0, 20, r.WHITE);
}

function drawFood(world) {
    r.DrawRectangle(world.food.x, world.food.y, 20, 20, r.RED);
}

function drawSnake(world) {
    for (let i = 0; i < world.snake.length; i++) {
        const cell = world.snake[i];
        // r.DrawRectangle(cell.x, cell.y, cell.width, cell.height, chooseColor(i));
        r.DrawRectangleRounded(cell, 10, 10, chooseColor(i));
    }
}

function teardown() {
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};