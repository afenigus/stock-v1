import React from "react";
import Export from "../common/Export";

const CustomerTemplates = (data, fileName) => {
  //to show what is being sent to the export excel function yehen data ayteh mefelegewn
  //data keser declare argew
  console.log(data);
  const formattedData = data.map((data) => ({
    "Date Added": data.createdAt.slice(0, 10).split("-").reverse().join("/"),
    "Company Name/Full Name": data.fullName,
    "Phone Number": data.phoneNumber,
    "Phone Number Two": data.phoneNumbertwo,
    "Tin Number": data.tinNumber,
    "Email": data.email,
    "Credit Amount": data.remainingAmount,
  }));

  return Export(formattedData, "Customers.xlsx");
};

export default CustomerTemplates;
