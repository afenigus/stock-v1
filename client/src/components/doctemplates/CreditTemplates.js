import React from "react";
import Export from "../common/Export";
import numeral from "numeral";

const CreditTemplates = (data, fileName) => {
  //to show what is being sent to the export excel function yehen data ayteh mefelegewn
  //data keser declare argew
  console.log(data);
  const formattedData = data.map((data) => ({
    "Credit Date": data.date.slice(0, 10).split("-").reverse().join("/"),
    "Reference Number": data.referenceNumber,
    "F.S. Number": data.fsNumber,
    "Seller Name": data.sellerName,
    "Crediter Name": data.firstName,
    "Item Name": data.name,
    "Quantity": data.quantity,
    "Unit Price": Number(data.unitPrice),
    "Total Cost": Number(data.quantity*data.unitPrice),
  }));

  return Export(formattedData, "Credit.xlsx");
};

export default CreditTemplates;
