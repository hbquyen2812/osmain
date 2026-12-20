// TD.100 Circle Inheritance

class GameObject {
    constructor(public x: number, public y: number) {}
}

class Circle extends GameObject {
    constructor(x: number = 0, y: number = 0, public radius: number = 0) {
        super(x, y);
    }
}

const circle = new Circle(10, 50, 8);
console.log(circle.x, circle.y, circle.radius);
