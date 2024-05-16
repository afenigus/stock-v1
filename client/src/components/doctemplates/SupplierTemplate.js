import React from "react";
import Export from "../common/Export";

const SupplierTemplates = (data, fileName) => {
  //to show what is being sent to the export excel function yehen data ayteh mefelegewn
  //data keser declare argew
  console.log(data);

  const formattedData = data.map((data) => ({
    "Date Added": data.createdAt.slice(0, 10).split("-").reverse().join("/"),
    "Supplier Name": data.firstName,
    "Last Name": data.lastName,
    "Phone Number": data.phoneNumber,
    Email: data.email,

  }));

  return Export(formattedData, "Suppliers.xlsx");
};

export default SupplierTemplates;
