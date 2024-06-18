import React from 'react'
import handlePrint from "../common/Print";
import numeral from "numeral";

const PaymentReceiptTemplete = (cashData, checked,fullData) => {
  console.log(cashData, "recieved ////////============////////==========//////");
  console.log(fullData, "recieved fulldata  ////////============////////==========//////");
  const paymentWithfs = fullData?.data2
    ?.map((data2) => Number(data2?.sum))
    .reduce((total2, accum) => Number(total2) + Number(accum), 0);
  let paymentWithOutfs = fullData?.data3
    ?.map((data3) => Number(data3?.sum))
    .reduce((total3, accum) => Number(total3) + Number(accum), 0);
  console.log(paymentWithfs, "recieved paymentWithfs   ////////============////////==========//////");
  console.log(paymentWithOutfs, "recieved paymentWithOutfs   ////////============////////==========//////");
  const cashSoldItemList =
    cashData.length !== 0
      ? cashData
          .map(
            (item, index) =>
              `

            <tr class="data">
                <td>${index + 1}</td>
                <td>${item?.date
                  .slice(0, 10)
                  .split("-")
                  .reverse()
                  .join("/")}</td>
                <td>${item?.referenceNumber || ""}</td>
                <td>${item?.fsNumber || ""}</td>
                <td>${item?.credit_reference}</td>
                <td>${numeral(Number(item?.sump)+Number(item?.sumr)).format("0,0.00")}</td>
                <td>${numeral(Number(item?.sump)).format("0,0.00")}</td>
                <td>${numeral(Number(item?.sumr)).format("0,0.00")}</td>
            </tr>

            `
          )
          .join("")
      : "";
  const printContent = `
      <html>
        <head>
          <title>Payment Summary Reciept</title>
          <style>
  @media print {
  body {
    min-height: 100vh;
    position: relative;
    margin: 0;
  }

  // body::before {
  //   content: "";
  //   position: absolute;
  //   z-index: 9999;
  //   inset: 0;
  //   background: url('data:image/svg+xml;utf8,<svg style="transform:rotate(-25deg);font-size:5.2px; font-weight:800;font-family: Arial, Helvetica, sans-serif;" xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 50 60"><text x="10" y="25"  fill="rgba(0, 0, 0, 0.25)">ATTACHMENT </text></svg>') 0 0/100% 100vh;
  //   -webkit-print-color-adjust: exact !important;
  // }
 }
      .custom-border {
        border: 1px solid black;
      }
      .custom-padding {
        padding: 0px 20px 0px 20px;
      }
      .custom-text {
        font-size: 16px;
        font-weight: bold;
      }
      .print-header {
        font-weight: normal;
      }
      body {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        align-content: start;
      }
      .voucher {
        font-family: Arial, Helvetica, sans-serif;
        text-align: center;
        margin-bottom: 20px;
        margin-top: 20px;
        font-weight: bolder;
      }
      hr {
        margin: 0px 40px 20px 40px;
      }
      .container {
        width: 100%;
      }
      .signature {
        border: 1px solid black;

        height: max-content;
      }
      .preparedby {
        border-left: 1px solid black;
        border-right: 1px solid black;
        border-top: 1px solid rgb(255, 255, 255);
        border-bottom: 1px solid rgb(255, 255, 255);
      }
     
      table {
        width: 100%;
      
      }
     
      .data td {
        text-align: left;
        padding-left: 10px;
        padding-right: 10px;
      }
      .empty td {
        padding: 10px;
      }
      #text {
        height: max-content;
      }
      .borderstyle {
        border: 0px solid black;
        text-align: left;
      }

      #calcu {
        font-weight: bold;
      }
      .firstrow {
        display: flex;
        flex-direction: row;
        align-items: center;
      }
      #heading {
    text-align: center;
    font-weight: bold;
}



.left-align {
    text-align: left;
}
 table.upper_table, .upper_table td {
    border: none;
    border-collapse: collapse;
  }

  /* Apply borders to all td elements except the one containing the amount in words */
.upper_table td:not(#amount-in-words-container) {
    border: 1px solid black;
    border-collapse: collapse;
  }
.upper_table th {
    border: 1px solid black;
    border-collapse: collapse;
  }
          </style>
        </head>
        <body>
            <div class="container">
                <div style="width:100%;">
                <p style="text-align:center;font-size:18px; font-weight:bolder;">TESFAYE TILAHUN IMPORTER OF PAPER & PAPER PRODUCTS</p>
                <p style="font-weight:800; text-align:center;">0911 48 27 04/0975 55 11 37/0975 55 11 26</p>
                <p style="font-weight:800; text-align:center;">Addis Ababa Ethiopia</p>
             
                </div>

    
    <p style="text-align:center; text-decoration:underline;">CREDIT PAYMENT SUMMARY </p> 
        <table class="upper_table">
            
        <tr>
          <th>No</th>
       
            <th>Date</th>
            <th>R.F. Number</th>
            <th>F.S. Number</th>
            <th>Crediter References</th>
            <th>Total Credit</th>
            <th>Payment Amount</th>
            <th>Remaining Amount</th>

        </tr>
       ${cashSoldItemList}
     
      </tr>  
    
       </table>

      <div style="margin-top:20;">  
       <table class="upper_table">
            
        <tr>
            <th>Total Payment</th>
            <th>Payment With fs.Number</th>
            <th>Payment With Out fs.Number</th>
        </tr>
        <tr>
        <td style="text-align: right; font-weight:700;">${numeral(Number(paymentWithfs) + Number(paymentWithOutfs)).format("0,0.00")}</td>
          <td style="text-align: right; font-weight:700;">${numeral(Number(paymentWithfs)).format("0,0.00")}</td>
          <td style="text-align: right; font-weight:700;">${numeral(Number(paymentWithOutfs)).format("0,0.00")}</td>
        </tr>
          
       </table>  
     </div>      
<div style="display: flex; margin-top: 2px;">
  <div style="margin-right: 4px;">
    <p>Recieved by _______________________</p>
  </div>
  <div>
    <p>Cashier's Signature _______________________</p>
  </div>
</div>
      </div>
     
    </div>
      <script>
  // Your JavaScript code here
  const isChecked = ${checked}; // or false based on your logic
  
  const cashCheckbox = document.getElementById("cashCheckbox");

  if (isChecked) {
    cashCheckbox.checked = true;
  } else {
    cashCheckbox.checked = false;
  }
</script>
        </body>
      </html>
    `;
  //   return cashData;
  return handlePrint(printContent)
}

export default PaymentReceiptTemplete

