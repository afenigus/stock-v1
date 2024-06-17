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
import Cash from "./Cash";
import CashEdit from "./CashEdit";
import Card from "../../components/common/Card";
import CashTemplates from "../../components/doctemplates/CashTemplates";
import numeral from "numeral";
import { Link } from "react-router-dom";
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
const CashList = () => {
  const [cashAddView, setCashAddView] = useState(false);
  const [cashEditView, setCashEditView] = useState(false);
  const [cashDeleteView, setCashDeleteView] = useState(false);
  const [cashID, setCashID] = useState();
  const [cashDeleteID, setCashDeleteID] = useState();
  const [storeCash, setStoreCash] = useState([]);
  const role = localStorage.getItem("role");

  const searchData = () => {
    api.get("Cash").then((response) => {
      // console.log(response.data.data)
      setStoreCash(
        response.data.data.map((item) => ({
          id: item.id,
          // ItemId: item.ItemId,
          Item: item.Item,
          name: item.Item.name + "/" + item.Item.model,
          date: item.date,
          updatedAt: item.updatedAt,
          quantity: item.quantity, 
          sellerName: item.sellerName,
          referenceNumber: item.referenceNumber,
          fsNumber:item.fsNumber,
          unitPrice: item.unitPrice,
          firstName: item.Customer?.fullName,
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
      setCashID(record.id);
      console.log(record.id);
      setCashEditView(true);
    } else if (key === "delete") {
      console.log(key);

      console.log("inside delete key");
      setCashDeleteView(true);
      setCashDeleteID(record.id);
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
      key: "CashDate",
      render: (_, record) =>
        record.date.slice(0, 10).split("-").reverse().join("/"),
    },
    {
      title: "Reference Number",
      dataIndex: "referenceNumber",
      key: "CashReference",
    },
     {
      title: "F.S. Number",
      dataIndex: "fsNumber",
      key: "cafsNumber",
    },
    {
      title: "Seller Name",
      dataIndex: "sellerName",
      key: "sellerName",
    },
    {
      title: "Customer Name" ,
      dataIndex: "firstName",
      key: "CashName",
    },
    {
      title: "Item Name",
      dataIndex: "name",
      key: "CashItem",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "Quantitties",
      render: (_, record) => (<p>{numeral(Number(record.quantity)).format('0,')}</p>)
    },
    {
      title: "Unit Price",
      dataIndex: "unitPrice",
      key: "UnitttPrices",
      render: (_, record) => (<p>{numeral(Number(record.unitPrice)).format('0,0.00')}</p>)
    },
    {
      title: "Total Price",
      // (record.quantity * record.item_price),
      render: (_, record) => (<p>{numeral(Number(record.quantity * record.unitPrice)).format('0,0.00')}</p>),
    },
    {
      render: (_, record) => (
        role === "admin" &&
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
      api
        .delete(`Cash/${id}`)
        .then(() => {
          setCashDeleteView(false);
          const newCash = storeCash
            .filter((cash) => cash.id !== id)
            .map((cash) => cash);
          setStoreCash(newCash);
          message.success("Cash deleted successfully");
          searchData();
        })
        .catch((err) => {
          setCashDeleteView(false);
        });
    } catch (err) {
      console.log(err);
    }
  };
  
  const handleExport = (data) => {
    message.success("Data exported successfully");
    console.log(data, "print data");
    CashTemplates(data);
  };
  return (
    <div className="">
      <h1 className="text-[1.3rem] flex justify-center">This is cash table list</h1>
      <Divider className="p-1 m-1"/>
      {cashAddView && (
        <Modal
          title="Add Cash"
          width={650}
          footer={null}
          open={cashAddView}
          onCancel={() => setCashAddView(false)}>
          <Cash
            storeCash={storeCash}
            setStoreCash={setStoreCash}
            setCashAddView={setCashAddView}
            searchData={searchData}
          />
        </Modal>
      )}
      {cashEditView && (
        <Modal
          title="Edit Cash"
          footer={null}
          open={cashEditView}
          onCancel={() => setCashEditView(false)}>
          <CashEdit
            storeCash={storeCash}
            setStoreCash={setStoreCash}
            cashID={cashID}
            setCashEditView={setCashEditView}
          />
        </Modal>
      )}
      {cashDeleteView && (
        <Modal
          open={cashDeleteView}
          title="Delete Cash"
          onCancel={() => {
            setCashDeleteView(false);
          }}
          footer={null}>
          <Result
            status="warning"
            title="Are you sure you want to delete this Cash?"
            extra={
              <div className="w-full  bordr bordr-red-900">
                <button
                  className="px-4 mr-8  py-2 border border-[#DC3545] 
            text-white bg-[#DC3545] rounded"
                  onClick={() => handleDelete(cashDeleteID)}
                  type="primary">
                  Delete
                </button>
                <button
                  className="border px-4  py-2 rounded border-[#1D9BF0] bg-white text-[#1D9BF0]"
                  onClick={() => {
                    setCashDeleteView(false);
                  }}
                  type="primary">
                  Close
                </button>
              </div>
            }
          />
        </Modal>
      )}
      <Button onClick={() => setCashAddView(true)} className="mb-4">
        Add Cash Sales
      </Button>
      <Link to="/cash/cashReceipt">
        <Button className="mb-4 ml-2">
        Print Cash Receipt
        </Button>
      </Link>
     {role === "admin" && <Button
        onClick={() => handleExport(storeCash)}
        className="mb-4 ml-2">
        Export To Excel
      </Button>
     }

      <Table
        rowKey={(record) => record.id}
        columns={columns}
        dataSource={storeCash}
        pagination={false}
      />
    </div>
  );
};
export default CashList;
