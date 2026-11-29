// TD.20 Mega Store

enum DiscountType {
    Standard,
    Seasonal,
    Weight
}

function getDiscountedPrice(cartWeight: number, totalPrice: number, discountType: DiscountType): number {
    let discount: number;

    switch (discountType) {
        case DiscountType.Standard:
            discount = 0.06;
            break;
        case DiscountType.Seasonal:
            discount = 0.12;
            break;
        case DiscountType.Weight:
            discount = cartWeight > 10 ? 0.18 : 0.06;
            break;
        default:
            return totalPrice;
    }

    return totalPrice * (1 - discount);
}

console.log(getDiscountedPrice(12, 100, DiscountType.Weight));
