import "./App.css";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import ItemList from "./views/item/ItemList.jsx";
import SideBar from "./components/layouts/SideBar.jsx";
import SupplierList from "./views/supplier/SupplierList.jsx";
import CustomerList from "./views/customer/CustomerList.jsx";
import PurchaseList from "./views/purchase/PurchaseList.jsx";
import CashSale from "./views/cash/CashList.jsx";
import CashReceipt from "./views/cash/CashReceipt.jsx";
import CreditSale from "./views/credit/CreditList.jsx";
import CreditReceipt from "./views/credit/CreditReceipt.jsx";
import Payment from "./views/payment/PaymentList.jsx";
import PaymentReceipt from "./views/payment/PaymentReceipt.jsx";
import SaleSummary from "./views/summary/SaleSummary.jsx"
import SummaryByItem from "./views/summary/SummaryByItem.jsx"
import Contact from "./views/contact/Contact.jsx";
import LoginPage from "./views/auth/Login.jsx";

import SignUp from "./views/auth/Signup.jsx";
import PrivateRoutes from "./utils/PrivateRoutes.jsx";
import { useEffect } from "react";
import UserList from "./views/user/UserList.jsx";
function App() {
  const role = localStorage.getItem("role") || null;
  const navigate = useNavigate();
  console.log("Role: " + role);
  useEffect(() => {
    role === "admin" ? navigate("/items") : navigate("/customer");
  }, [role]);
  return (
    <Routes>
      <Route
        path="/"
        element={
          role === "admin" ? (
            <Navigate to="/items" />
          ) : (
            <Navigate to="/customer" />
          )
        }
      />

      <Route element={<PrivateRoutes />}>
        {" "}
        <Route
          path="/items"
          element={
            <SideBar>
              <ItemList />
              {/* {role ==="admin"&&<ItemList />} */}
            </SideBar>
          }
        />{" "}
        <Route
          path="/supplier"
          element={
            <SideBar>
              <SupplierList />
            </SideBar>
          }
        />
        <Route
          path="/customer"
          element={
            <SideBar>
              <CustomerList />
            </SideBar>
          }
        />
        <Route
          path="/purchase"
          element={
            <SideBar>
              <PurchaseList />
            </SideBar>
          }
        />
        <Route
          path="/cash/cashSales"
          element={
            <SideBar>
              <CashSale />
            </SideBar>
          }
        />
        <Route
          path="/cash/cashreceipt"
          element={
            <SideBar>
             <CashReceipt />
            </SideBar>
          }
        />
        <Route
          path="/credit/creditSales"
          element={
            <SideBar>
              <CreditSale />
            </SideBar>
          }
        />
        <Route
          path="/credit/creditreceipt"
          element={
            <SideBar>
              <CreditReceipt />
            </SideBar>
          }
        />
        <Route
          path="/payment/creditPayment"
          element={
            <SideBar>
              <Payment />
            </SideBar>
          }
        />
        <Route
          path="/payment/paymentReceipt"
          element={
            <SideBar>
              <PaymentReceipt />
            </SideBar>
          }
        />
        <Route
          path="/saleSummary"
          element={
            <SideBar>
              <SaleSummary/>
            </SideBar> 
          }
        />
        <Route
          path="/summaryByItem"
          element={
            <SideBar>
              <SummaryByItem/>
            </SideBar> 
          }
        />
        <Route
          path="/contact"
          element={
            <SideBar>
              <Contact />
            </SideBar>
          }
        />
        <Route
          path="/user"
          element={
            <SideBar>
              <UserList />
            </SideBar>
          }
        />
      </Route>

      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUp />} />
    </Routes>
  );
}

export default App;
