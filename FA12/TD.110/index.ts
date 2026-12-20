// TD.110 Check Digit

function createCheckDigit(membershipId: string): number {
    let digits = membershipId;

    while (digits.length > 1) {
        let sum = 0;
        for (const digit of digits) {
            sum += Number(digit);
        }
        digits = String(sum);
    }

    return Number(digits);
}

console.log(createCheckDigit("55555"));
