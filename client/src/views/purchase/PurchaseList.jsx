import React from "react";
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
// import ItemEdit from './ItemEdit';
import api from "../../utils/api";
import Purchase from "./Purchase";
import PurchaseEdit from "./PurchaseEdit";
import Card from "../../components/common/Card";
import PurchaseTemplates from "../../components/doctemplates/PurchaseTemplates";
import numeral from "numeral";
const items = [
  {
    key: "edit",
    label: "Edit",
    icon: <EditOutlined className="text-blue-500" />,
  },
  // {
  //   key: "print",
  //   label: "Print",
  //   icon: <PrinterOutlined />,
  // },
  {
    key: "delete",
    label: "Delete",
    icon: <DeleteOutlined className="text-red-400" />,
  },
];
const PurchaseList = () => {
  const [purchaseAddView, setPurchaseAddView] = useState(false);
  const [purchaseEditView, setPurchaseEditView] = useState(false);
  const [purchaseDeleteView, setPurchaseDeleteView] = useState(false);
  const [purchaseID, setPurchaseID] = useState();
  const [purchaseDeleteID, setPurchaseDeleteID] = useState();
  const [storePurchase, setStorePurchase] = useState([]);
  const [totalCost, setTotalCost] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const searchData = () => {
    api.get("purchase").then((response) => {
      // console.log(response.data.data)
      setStorePurchase(
        response.data.data.map((item) => ({
          id: item.id,
          ItemId: item.ItemId,
          Item: item.Item,
          name: item.Item.name + "/" + item.Item.model,
          date: item.date,
          updatedAt: item.updatedAt,
          quantity: item.quantity,
          referenceNumber: item.referenceNumber,
          unitPrice: item.unitPrice,
          firstName: item.Supplier?.firstName + " " + item.Supplier?.lastName,
        }))
      );
    });
  };
  useEffect(() => {
    searchData();
  }, []);
  const onClick = ({ key }, record) => {
    if (key == "edit") {
      console.log(key);
      setPurchaseID(record.id);
      console.log(record.id);
      setPurchaseEditView(true);
    } else if (key === "delete") {
      console.log(key);

      console.log("inside delete key");
      setPurchaseDeleteView(true);
      setPurchaseDeleteID(record.id);
    }
  };
  const columns = [
    {
      title: "#",
      dataIndex: "#",
      key: "#",
      render: (text, record, index) => index + 1,
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "PurchaSeDate",
      render: (_, record) =>
        record.date.slice(0, 10).split("-").reverse().join("/"),
    },
    {
      title: "Reference Number",
      dataIndex: "referenceNumber",
      key: "ReferenceNumt",
    },
    {
      title: "Supplier Name",
      dataIndex: "firstName",
      key: "SuplierName",
    },
    {
      title: "Purchased Item",
      dataIndex: "name",
      key: "itempurchase",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantities",
      render: (_, record) => (<p>{numeral(Number(record.quantity)).format('0,')}</p>)
    },
    {
      title: "Unit Price",
      dataIndex: "unitPrice",
      key: "UNitPrice",
      render: (_, record) => (<p>{numeral(Number(record.unitPrice)).format('0,0.00')}</p>)
    },
     {
      title: "Total Cost",
      render: (_, record) =>(<p>{numeral(record.unitPrice*record.quantity).format('0,0.00')}</p>),
    },
    {
      render: (_, record) => (
        <Dropdown
          menu={{
            items,
            onClick: (value) => onClick(value, record),
          }}>
          <button className="bg-[#f0f0f0] py-2 px-4 flex items-center justify-center border border-gray-200 rounded ">
            Action <DownOutlined width={10} className="ml-1 text-[0.65rem]" />
          </button>
        </Dropdown>
      ),
    },
  ];
  const handleDelete = async (id) => {
    try {
      console.log(id, "delete record id");
      api.delete(`purchase/${id}`).then(() => {
        setPurchaseDeleteView(false);
        const newPurchase = storePurchase
          .filter((purchase) => purchase.id !== id)
          .map((purchase) => purchase);
        setStorePurchase(newPurchase);
        message.success("Purchase deleted successfully");
        searchData();
      });
    } catch (err) {
      console.log(err);
    }
  };
  
  const handleExport = (data) => {
    message.success("Data exported successfully");
    console.log(data, "print data");
    PurchaseTemplates(data);
  };
  return (
    <div className="">
      <h1 className="text-[1.3rem] flex justify-center">This is purchase table list </h1>
      <Divider className="p-1 m-1"/>
      {purchaseAddView && (
        <Modal
          title="Add Purchase"
          footer={null}
          open={purchaseAddView}
          onCancel={() => setPurchaseAddView(false)}>
          <Purchase
            storePurchase={storePurchase}
            setStorePurchase={setStorePurchase}
            setPurchaseAddView={setPurchaseAddView}
            searchData={searchData}
          />
        </Modal>
      )}
      {purchaseEditView && (
        <Modal
          title="Edit Purchase"
          footer={null}
          open={purchaseEditView}
          onCancel={() => setPurchaseEditView(false)}>
          <PurchaseEdit
            storePurchase={storePurchase}
            setStorePurchase={setStorePurchase}
            purchaseID={purchaseID}
            setPurchaseEditView={setPurchaseEditView}
          />
        </Modal>
      )}
      {purchaseDeleteView && (
        <Modal
          open={purchaseDeleteView}
          title="Delete Purchase"
          onCancel={() => {
            setPurchaseDeleteView(false);
          }}
          footer={null}>
          <Result
            status="warning"
            title="Are you sure you want to delete this Purchase?"
            extra={
              <div className="w-full  bordr bordr-red-900">
                <button
                  className="px-4 mr-8  py-2 border border-[#DC3545] 
            text-white bg-[#DC3545] rounded"
                  onClick={() => handleDelete(purchaseDeleteID)}
                  type="primary">
                  Delete
                </button>
                <button
                  className="border px-4  py-2 rounded border-[#1D9BF0] bg-white text-[#1D9BF0]"
                  onClick={() => {
                    setPurchaseDeleteView(false);
                  }}
                  type="primary">
                  Close
                </button>
              </div>
            }
          />
        </Modal>
      )}
      <Button onClick={() => setPurchaseAddView(true)} className="mb-4">
        Add Purchase
      </Button>
      <Button
        // classNames=""
        onClick={() => handleExport(storePurchase)}
        className="mb-4 ml-2">
        Export To Excel
      </Button>

      <Table
        rowKey={(record) => record.id}
        columns={columns}
        dataSource={storePurchase}
        pagination={false}
      />
    </div>
  );
};
export default PurchaseList;
