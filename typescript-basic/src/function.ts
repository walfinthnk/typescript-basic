type CalcTotal = (price: number, shppingFee?: number) => number;

const calcTotal: CalcTotal = (price, shippingFee?) => {
  if (typeof shippingFee === 'undefined') {
    return price;
  }
  return price + shippingFee;
};

console.log(calcTotal(1000));
console.log(calcTotal(1000, 200));