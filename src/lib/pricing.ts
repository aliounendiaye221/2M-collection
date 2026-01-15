export type CartLine = { priceFcfa: number; qty: number; discountPct?: number };

export function computeTotals(lines: CartLine[], shippingFee: number, discountFixed = 0) {
  const subtotal = lines.reduce((sum, line) => {
    const discounted = line.discountPct ? line.priceFcfa * (1 - line.discountPct / 100) : line.priceFcfa;
    return sum + discounted * line.qty;
  }, 0);
  const total = subtotal + shippingFee - discountFixed;
  return { subtotal, shippingFee, discountFixed, total };
}

export const totalFormula = '$total = \text{subtotal} + \text{shipping} - \text{discount}$';
