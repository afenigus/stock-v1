Number.prototype.truncateNum = function () {
  return Math.floor(this * 100) / 100;
};
Number.prototype.formatNum = function () {
  let num = this.toString().split(".");
  let integerPart = num[0];
  let decimalPart = num[1] || "";
  let formattedIntegerPart = "";
  for (let i = 0; i < integerPart.length; i++) {
    formattedIntegerPart += integerPart[i];
    if (
      (integerPart.length - i - 1) % 3 === 0 &&
      i !== integerPart.length - 1
    ) {
      formattedIntegerPart += ",";
    }
  }
  return formattedIntegerPart + (decimalPart ? "." + decimalPart : "");
};
Number.prototype.toFixedWithoutRounding = function (precision) {
  const factor = Math.pow(10, precision);
  if (this === 0) {
    return this.toFixed(2);
  }
  const truncated = Math.trunc(this * factor) / factor;
  return truncated.toString();
};
