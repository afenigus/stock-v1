import React from "react";
import Export from "../common/Export";
import numeral from "numeral";

const PurchaseTemplates = (data, fileName) => {
  //to show what is being sent to the export excel function yehen data ayteh mefelegewn
  //data keser declare argew
  console.log(data, "data");
  const formattedData = data.map((data) => ({
    // "Date": data.name,
    "Date Added": data.date.slice(0, 10).split("-").reverse().join("/"),
    "Reference Number": data.referenceNumber,
    "Supplier Name": data.firstName,
    "Purchased Item": data.Item.name + "/"+ data.Item.model,
    Quantity: data.quantity,
    "Unit Price": numeral(data.unitPrice).format('0,0.00'),
    "Total Cost": numeral(data.quantity*data.unitPrice).format('0,0.00'),
  }));

  return Export(formattedData, "Purchases.xlsx");
};

export default PurchaseTemplates;
