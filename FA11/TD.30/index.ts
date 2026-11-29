// TD.30 Boat Movements

function canTravelTo(gameMatrix: boolean[][], fromRow: number, fromColumn: number, toRow: number, toColumn: number): boolean {
    if (gameMatrix[fromRow]?.[fromColumn] !== true || gameMatrix[toRow]?.[toColumn] !== true) {
        return false;
    }

    const rowChange = toRow - fromRow;
    const columnChange = toColumn - fromColumn;
    const horizontalMove = rowChange === 0 && (columnChange === -1 || columnChange === 1 || columnChange === 2);
    const verticalMove = columnChange === 0 && Math.abs(rowChange) === 1;

    if (!horizontalMove && !verticalMove) {
        return false;
    }

    return columnChange !== 2 || gameMatrix[fromRow][fromColumn + 1] === true;
}

const gameMatrix = [
    [false, true, true, false, false, false],
    [true, true, true, false, false, false],
    [true, true, true, true, true, true],
    [false, true, true, false, true, true],
    [false, true, true, true, false, true],
    [false, false, false, false, false, false]
];

console.log(canTravelTo(gameMatrix, 3, 2, 2, 2));
console.log(canTravelTo(gameMatrix, 3, 2, 3, 4));
console.log(canTravelTo(gameMatrix, 3, 2, 6, 2));
