import React from 'react'
import handlePrint from "../common/Print";
import numberToWords from "number-to-words";

const CreditReceiptTemplate = (creditData, checked) => {
  console.log(creditData, "recieved casaahajggfaysjgfjasgfjas");
  let subTotal = creditData
    .map((item) => Number(item.unitPrice) * Number(item.quantity)/1.15)
    .reduce((total, num) => num + total, 0);
  let vat = subTotal * 0.15;
  let grandTotal = subTotal + vat;
  const creditSoldItemList =
    creditData.length !== 0
      ? creditData
          .map(
            (item, index) =>
              `

            <tr class="data">
                <td>${index + 1}</td>
                <td>${item?.Item?.name + " "+ item?.Item?.model}</td>
                <td>${item?.Item?.uom}</td>
                <td>${Number(item?.quantity).formatNum()}</td>
                <td style="text-align: right;">${Number(item?.unitPrice/1.15)
                  .truncateNum()
                  .formatNum()}</td>
                <td style="text-align: right;">${(
                  Number(item?.unitPrice/1.15) * Number(item?.quantity)
                )
                  .truncateNum()
                  .formatNum()}</td>
            </tr>

            `
          )
          .join("")
      : "";
  const printContent = `
      <html>
        <head>
          <title>Credit Reciept</title>
          <style>
  @media print {
  body {
    min-height: 100vh;
    position: relative;
    margin: 0;
  }

  body::before {
    content: "";
    position: absolute;
    z-index: 9999;
    inset: 0;
    background: url('data:image/svg+xml;utf8,<svg style="transform:rotate(-25deg);font-size:5.2px; font-weight:800;font-family: Arial, Helvetica, sans-serif;" xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 50 60"><text x="10" y="25"  fill="rgba(0, 0, 0, 0.25)">ATTACHMENT </text></svg>') 0 0/100% 100vh;
    -webkit-print-color-adjust: exact !important;
  }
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
  // border: 1px solid black;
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
// table.lower_table, .lower_table td,th {
//   border-left: 1px solid black;
//   border-right: 1px solid black;
//   border-bottom: 1px solid black;
//   border-collapse: collapse;
//   margin-bottom: 20px;
// }


          </style>
        </head>
        <body>
            <div class="container">
                <div style="width:100%;">
                <p style="text-align:center;font-size:18px; font-weight:bolder;">TESFAYE TILAHUN IMPORTER OF PAPER & PAPER PRODUCTS</p>
                <p style="font-weight:800; text-align:center;">0911 48 27 04/0975 55 11 37/0975 55 11 26</p>
                <p style="font-weight:800; text-align:center;">Addis Ababa Ethiopia</p>
             
                </div>
                <table class="borderstyle">
                 <tr>
        <td class="borderstyle"></td>
        <td style="text-align: right;" class="borderstyle">Date: ${
          creditData !== null && creditData.length !== 0
            ? creditData[0].date.slice(0, 10).split("-").reverse().join("/")
            : ""
        }</td>
     </tr>
     <tr>
        <td class="borderstyle">F.S No: ${
          creditData !== null && creditData.length !== 0 ? creditData[0].fsNumber : ""
        }</td>
        <td style="text-align: right;" class="borderstyle">R.F.No: ${
          creditData !== null && creditData.length !== 0
            ? creditData[0].referenceNumber
            : ""
        }</td>

     </tr>
    <tr>
      <td class="borderstyle">From: Tesfaye Tilahun</td>  
      <td style="text-align: right;" class="borderstyle">To: ${
        creditData !== null && creditData.length !== 0
          ? creditData[0].Customer?.fullName
          : ""
      }</td>  
    </tr>
    <tr>
        <td class="borderstyle">Address: Kirkos</td>
        <td style="text-align: right;" class="borderstyle">Phone Number:    ${
          creditData !== null && creditData.length !== 0
            ? creditData[0].Customer?.phoneNumber
            : ""
        }</td>
    </tr>
    <tr>
       <td class="borderstyle">House No: 432/0/5</td>
       <td style="text-align: right;" class="borderstyle">TIN No: ${
         creditData !== null && creditData.length !== 0
           ? creditData[0].Customer?.tinNumber
           : ""
       } </td>
    </tr>
    <tr>
        <td class="borderstyle">Supplier TIN No: 0054701596</td>
    </tr>
    </table>
    
    <p style="text-align:center; text-decoration:underline;"> CREDIT SALES ATTACHMENT</p> 
        <table class="upper_table">
            
        <tr>
          <th>No</th>
       
            <th>Item name</th>
            <th>UOM</th>
            <th>Quantity</th>
            <th>Unit Price</th>
            <th>Total</th>
     

        </tr>
       ${creditSoldItemList}
     
     </tr>
     <tr>
          <td id="amount-in-words-container" class="custom-border-left-bottom" rowspan="3" colspan="4" style="text-align: left;padding-left:10px; border-left: none; border-bottom: none;">
  <div>
    Amount in Word:
    <p style="font-style: italic; margin-top: -1px;">
    ${
      grandTotal !== 0 && grandTotal !== null
        ? numberToWords.toWords(grandTotal).slice(0, 1).toUpperCase() +
          numberToWords.toWords(grandTotal).slice(1)
        : ""
    }${" "}
                    birr and${" "}
                    ${
                      grandTotal !== 0 && grandTotal !== null
                        ? numberToWords.toWords(
                            Number(
                              grandTotal.toFixed(2).toString().split(".")[1]
                              // .slice(0, 2)
                            )
                          )
                        : ""
                    }${" "}
                    cent(s)
    </p>   
  </div>
</td>

            
            <td colspan="1" style="text-align: right; font-weight:700;">Sub Amount</td>
            <td style="text-align: right; font-weight:700;">${subTotal
              .truncateNum()
              .formatNum()}</td>
          </tr>
        <tr>
            <td colspan="1" style="text-align: right; font-weight:700;">VAT(15%)</td>
            <td style="text-align: right; font-weight:700;">${vat
              .truncateNum()
              .formatNum()}</td>
          </tr>
          <tr>
            <td colspan="1" style="text-align: right; font-weight:700;">Total Amount</td>
            <td style="text-align: right; font-weight:700;">${grandTotal
              .truncateNum()
              .formatNum()}</td>
          </tr>
          <tr></tr>
        </table>
<div style="display: flex; align-items: center; margin-top: 2px;">
  <p style="margin-right: 2px;">Mode of payment: </p>
  <div style="margin-right: 4px; display: flex; align-items: center;">
  Cash: <input type="checkbox" id="cashCheckbox" />
  </div>
  <div>
    <p>Check No _______________________</p>
  </div>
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
  //   return creditData;
  return handlePrint(printContent);
}

export default CreditReceiptTemplate
