import React from "react";
import Export from "../common/Export";
import numeral from "numeral";

const CashTemplates = (data, fileName) => {
  //to show what is being sent to the export excel function yehen data ayteh mefelegewn
  //data keser declare argew
  console.log(data);
  const formattedData = data.map((data) => ({
    Date: data.date.slice(0, 10).split("-").reverse().join("/"),
    "Reference Number": data.referenceNumber,
    "F.S. Number": data.fsNumber,
    "Seller Name": data.sellerName,
    "Customer Name": data.firstName,
    "Item Name": data.name,
    "Quantity": data.quantity,
    "Unit Price": numeral(data.unitPrice).format('0,0.00'),
    "Total Cost": numeral(data.quantity*data.unitPrice).format('0,0.00'),
  }));

  return Export(formattedData, "Cash.xlsx");
};

export default CashTemplates;
