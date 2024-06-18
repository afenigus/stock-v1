import React from "react";
import Export from "../common/Export";
import numeral from "numeral";

const PaymentTemplates = (data, fileName) => {
  //to show what is being sent to the export excel function yehen data ayteh mefelegewn
  //data keser declare argew
  console.log(data);
  const formattedData = data.map((data) => ({
    "Payment Date": data.date.slice(0, 10).split("-").reverse().join("/"),
    "Reference Number": data.referenceNumber,
    "F.S. Number": data.fsNumber,
    "Creditor Reference": data.crediterreference,
    "Total Credit": numeral(Number( data.remainingPayment) + Number(data.paymentAmount)).format("0,0.00"),
    "Payment Amount": numeral(Number(data.paymentAmount)).format("0,0.00"),
    "Remaining Amount": numeral(Number(data?.remainingPayment)).format("0,0.00")
  }));

  return Export(formattedData, "Payment.xlsx");
};

export default PaymentTemplates;
