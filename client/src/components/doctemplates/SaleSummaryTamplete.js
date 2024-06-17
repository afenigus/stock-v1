import React from "react";
import Export from "../common/Export";
import numeral from "numeral";

const SaleSummaryTemplates = (data, fileName) => {
  console.log(data[0].sum, "summary template");
  const formattedData = data.map((data) => ({
    Date: data.date.slice(0, 10).split("-").reverse().join("/"),
    "R.F. Number": data.referenceNumber,
    "F.S. Number": data.fsNumber,
    "Customer Name": data.fullName,
    "Credit Payment": Number(data.sum2),
    "Sub Total": Number(data.sum),
    "VAT(15%)": Number(data.sum * 0.15),
    "Total Amount": Number(data.sum * 1.15),
  }));

  return Export(formattedData, "Sale.xlsx");
}

export default SaleSummaryTemplates;
