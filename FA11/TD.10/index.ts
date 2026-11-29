// TD.10 Game Platform

function calculateFinalSpeed(initialSpeed: number, inclinations: number[]): number {
    let speed = initialSpeed;

    for (const inclination of inclinations) {
        speed -= inclination;
        if (speed <= 0) {
            return 0;
        }
    }

    return speed;
}

console.log(calculateFinalSpeed(60, [0, 30, 0, -45, 0]));
