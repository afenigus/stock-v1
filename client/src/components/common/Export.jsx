import React from "react";
import * as XLSX from "xlsx";
import { Tooltip } from "antd";
import Button from "./Button";
const Export = (excelData, fileName) => {
  // console.log(excelData, fileName);

  const exportToExcel = (data, fileName) => {
    try {
      const wb = XLSX.utils.book_new(),
        ws = XLSX.utils.json_to_sheet(data);
      XLSX.utils.book_append_sheet(wb, ws, "Employee Data");
      XLSX.writeFile(wb, fileName);
    } catch (error) {
      console.error("Error exporting to Excel:", error);
    }
  };
  return exportToExcel(excelData, fileName);
};

export default Export;
