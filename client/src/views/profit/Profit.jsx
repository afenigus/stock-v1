import React from 'react'
import { Button, Divider, Dropdown, Modal, Result, Table, message } from "antd";
import { useEffect, useState } from "react";
import {
  DownOutlined,
  EditOutlined,
  PrinterOutlined,
  DeleteOutlined,
  DollarOutlined,
  UserOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";
import api from "../../utils/api";
import Report from "./Report";
import ReportEdit from "./ReportEdit";
import Card from "../../components/common/Card";
import numeral from 'numeral';
const Profit = () => {
  const [ReportAddView, setReportAddView] = useState(false);
  const [ReportEditView, setReportEditView] = useState(false);
  const [ReportDeleteView, setReportDeleteView] = useState(false);
  const [ReportID, setReportID] = useState();
  const [ReportDeleteID, setReportDeleteID] = useState();
  const [storeItems, setStoreItems] = useState([]);
  const [totalCost, setTotalCost] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  async function searchitems() {
    try {
      const items = await api.get(
        `items?page=${1}&limit=${10}&searchText=${searchText}`
      );
      console.log(items, "search result for items");
      setItems(items.data.data);
    } catch (error) {}
  }
   const searchData = () => {
    api.get("items").then((response) => {
      console.log(response.data.data)
      setStoreItems(response.data.data);
    });
  };

  useEffect(() => {
    searchData();
  }, []);
  // const searchData = () => {
  //   api.get("Report").then((response) => {
  //     // console.log(response.data.data)
  //     setStoreReport(
  //       response.data.data.map((item) => ({
  //         id: item.id,
  //         // ItemId: item.ItemId,
  //         Item: item.Item,
  //         name: item.Item.name + " " + item.Item.model,
  //         purchasedCost: item.purchasedCost,
  //         soledPrice: item.soledPrice,
  //         remainingQuantity: item.remainingQuantity,
  //       }))
  //     );
  //   });
  // };

  const columns = [
    {
      title: "#",
      dataIndex: "#",
      key: "#",
      render: (text, record, index) => index + 1,
    },
    //  {
    //   title: "Profit",
    //   dataIndex: "profit",
    //   key: "Profit",
    // },
    // {
    //   title: "Reference No",
    //   dataIndex: "referenceNumber",
    //   key: "ReportReference",
    // },
   {
      title: "Item Name",
      dataIndex: "name",
      key: "ReportItem",
   },
   {
      title: "Total Purchase",
      dataIndex: "totalPrice",
     key: "totalPurchase",
     render: (_, record) => (<p>{numeral(Number(record.totalPrice)).format('0,0.00')}</p>)
    },
    {
      title: "Total Sales",
      dataIndex: "totalSales",
      key: "totalSales",
      render: (_, record) => (<p>{numeral(Number(record.totalSales)).format('0,0.00')}</p>)
    },
    {
      title: "Profit/Balance",
      dataIndex: "profitBalance",
      key: "profitBalance",
      render: (_, record) => (<p>{numeral(Number(record.profitBalance)).format('0,0.00')}</p>)
    },
    // {
    //   render: (_, record) => (
    //     <Dropdown
    //       menu={{
    //         items,
    //         onClick: (value) => onClick(value, record),
    //       }}>
    //       <button className="bg-[#f0f0f0] py-2 px-4 flex items-center justify-center border border-gray-200 rounded ">
    //         Action <DownOutlined width={10} className="text-[0.65rem]" />
    //       </button>
    //     </Dropdown>
    //   ),
    // },
  ];
 
  // const handleCalculation = (record) => {
  //   console.log(record, "record((((((((((((((((((((((((((((((((((");
  //   const totalCost =
  //     record
  //       ?.map((item) => Number(item.unitPrice) * Number(item.quantity))
  //       .reduce((total, num) => num + total, 0)
  //       .toFixed(2) || 0;
  //   const totalItems =
  //     record
  //       ?.map((item) => Number(item.quantity))
  //       .reduce((total, num) => num + total, 0)
  //       .toFixed(2) || 0;

  //   console.log(totalCost, "total");
  //   console.log(totalItems, "total");
  //   setTotalCost(totalCost);
  //   setTotalItems(totalItems);
  // };
  // useEffect(() => {
  //   handleCalculation(storeItems);
  // }, [totalCost, totalItems, storeItems]);
  return (
    <div className="mx-1 mt-1">
      <h1 className="text-[1.3rem] flex justify-center">This is Report list </h1>
      <Divider className="p-1 m-1"/>
      <div className="w-full flex mb-4">
        {/* <div className="mr-6">
         <Card
          logo={
            <div className="mr-4 bg-[#DCFAF8] p-4 rounded-full">
              <DollarOutlined className="text-[#16DBCC] " />
            </div>
          }
          statusname="Total Costs"
          statusamount={totalCost}
          />
          </div>
         <div className="mr-6">
        <Card
          logo={
            <div className="mr-4 bg-[#DCFAF8] p-4 rounded-full">
              <DollarOutlined className="text-[#16DBCC] " />
            </div>
          }
          statusname="Total Prices"
          statusamount={totalCost}
          />
        </div>
       <div className="mr-6">
          <Card
            logo={
              <div className="mr-4 bg-[#E7EDFF] p-4 rounded-full">
                <ShoppingOutlined className="text-[#396AFF] " />
              </div>
            }
            statusname="Profit/Balance"
            statusamount={totalItems}
          />
        </div> */}
      </div>

      <Table
        rowKey={(record) => record.id}
        columns={columns}
        dataSource={storeItems}
         pagination={false}
      />
    </div>
  )
}

export default Profit
