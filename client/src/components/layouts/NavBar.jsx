import  { useState } from "react";
import { Tabs } from "antd";
import ItemList from "../../views/item/ItemList";
import SupplierList from "../../views/supplier/SupplierList";
import CustomerList from "../../views/customer/CustomerList";
import PurchaseList from "../../views/purchase/PurchaseList";
import CashSale from "../../views/cash/CashList";
import CashReceipt from "../../views/cash/CashReceipt.jsx";
import CreditSale from "../../views/credit/CreditList";
import CreditReceipt from "../../views/credit/CreditReceipt.jsx";
import PaymentList from "../../views/payment/PaymentList";
import Contact from './views/contact/Contact.jsx'
const Navigator = () => {
    const [activeKey, setActiveKey]=useState("supplier")
  const stockTabs = [
    { key: "supplier", label: "Supplier", children: <SupplierList /> },
    { key: "items", label: "Items", children: <ItemList /> },
    { key: "purchase", label: "Purchase", children: <PurchaseList /> },
    { key: "customer", label: "Customer", children: <CustomerList />},
    { key: "cashSales", label: "Cash Sales", children: <CashSale />},
    { key: "cashreceipt", label: "Cash Receipt", children: <CashReceipt/>},
    { key: "creditSales", label: "Credit Sales", children: <CreditSale /> },
    { key: "creditreceipt", label: "Credit Receipt", children: <CreditReceipt /> },
    { key: "payment", label: "Payment", children: <PaymentList /> },
    {
      key: "contact", label: "Contact", children: <Contact />
    // disabled: true
    },
  ];

  const handleTabChange= (activeKey) => {
    // Handle tab change logic here
    setActiveKey(activeKey)
  };

//   const activeKeyC = "customer"; // Set the default active key

  return (
    <div className=" overflow-clip">
    <Tabs
      className="w-full mx-10"
      items={stockTabs}
      activeKey={activeKey}
      onChange={handleTabChange}>

      </Tabs></div>
  )
}

export default Navigator;
