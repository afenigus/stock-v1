import React from "react";
import Export from "../common/Export";

const ItemTemplates = (data, fileName) => {
  //to show what is being sent to the export excel function yehen data ayteh mefelegewn
  //.slice(0, 10).split("-").reverse().join("-")
  console.log(data);

  const formattedData = data.map((data) => ({
    id: data.id,
    "name": data.name,
    uom: data.uom,
    model: data.model,
    make: data.make,
    quantity: data.quantity,
    // "createdAt": data.createdAt.slice(0, 10).split("-").reverse().join("/"),
    // "updatedAt": data.updatedAt.slice(0, 10).split("-").reverse().join("/"),
  }));

  return Export(formattedData, "Items.xlsx");
};

export default ItemTemplates;
