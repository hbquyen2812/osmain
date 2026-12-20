// TD.90 Malware Analysis

function simulate(entries: number[]): number[] {
    return entries.map((value, index) => {
        const leftMatch = index >= 3 && entries[index - 3] >= value;
        const rightMatch = index + 4 < entries.length && entries[index + 4] >= value;

        return leftMatch || rightMatch ? 0 : value;
    });
}

console.log(simulate([1, 2, 0, 5, 0, 2, 4, 3, 3, 3]));
