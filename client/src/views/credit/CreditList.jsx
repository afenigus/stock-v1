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
import Credit from "./Credit";
import CreditEdit from "./CreditEdit";
import Card from "../../components/common/Card";
import CreditTemplates from "../../components/doctemplates/CreditTemplates";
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
const CreditList = () => {
  const [creditAddView, setCreditAddView] = useState(false);
  const [creditEditView, setCreditEditView] = useState(false);
  const [creditDeleteView, setCreditDeleteView] = useState(false);
  const [creditID, setCreditID] = useState();
  const [creditDeleteID, setCreditDeleteID] = useState();
  const [storeCredit, setStoreCredit] = useState([]);
  const [totalCost, setTotalCost] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const role = localStorage.getItem("role");

  const searchData = () => {
    api.get("credit").then((response) => {
      // console.log(response.data.data)
      setStoreCredit(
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
      setCreditID(record.id);
      console.log(record.id);
      setCreditEditView(true);
    } else if (key === "delete") {
      console.log(key);

      console.log("inside delete key");
      setCreditDeleteView(true);
      setCreditDeleteID(record.id);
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
      title: "Credit Date",
      dataIndex: "date",
      key: "CReditedDate",
      render: (_, record) =>
        record.date.slice(0, 10).split("-").reverse().join("/"),
    },
    {
      title: "Reference Number",
      dataIndex: "referenceNumber",
      key: "CrediterReference",
    },
    {
      title: "F.S. Number",
      dataIndex: "fsNumber",
      key: "crfsNumber",
    },
    {
      title: "Seller Name",
      dataIndex: "sellerName",
      key: "sellersName",
    },
    {
      title: "Crediter Name",
      dataIndex: "firstName",
      key: "crediterName",
    },
    {
      title: "Item Name",
      dataIndex: "name",
      key: "CreditedItem",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "Quantities",
      render: (_, record) => (<p>{numeral(Number(record.quantity)).format('0,')}</p>)
    },
    {
      title: "Unit Price",
      dataIndex: "unitPrice",
      key: "UnitiPrices",
      render: (_, record) => (<p>{numeral(Number(record.unitPrice)).format('0,0.00')}</p>)
    },
    {
      title: "Total Price",
      render: (_, record) =>(<p>{numeral(record.unitPrice*record.quantity).format('0,0.00')}</p>),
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
        .delete(`Credit/${id}`)
        .then(() => {
          setCreditDeleteView(false);
          const newCredit = storeCredit
            .filter((credit) => credit.id !== id)
            .map((credit) => credit);
          setStoreCredit(newCredit);
          message.success("Credit deleted successfully");
          searchData();
        })
        .catch((err) => {
          setCreditDeleteView(false);
        });
    } catch (err) {
      console.log(err);
    }
  };

  const handleExport = (data) => {
    message.success("Data exported successfully");
    console.log(data, "print data");
    CreditTemplates(data);
  };
  return (
    <div className="">
      <h1 className="text-[1.3rem] flex justify-center">This is credit table list</h1>
      <Divider className="p-1 m-1"/>
      {creditAddView && (
        <Modal
          title="Add Credit"
           width={650}
          footer={null}
          open={creditAddView}
          onCancel={() => setCreditAddView(false)}>
          <Credit
            storeCredit={storeCredit}
            setStoreCredit={setStoreCredit}
            setCreditAddView={setCreditAddView}
            searchData={searchData}
          />
        </Modal>
      )}
      {creditEditView && (
        <Modal
          title="Edit Credit"
          footer={null}
          open={creditEditView}
          onCancel={() => setCreditEditView(false)}>
          <CreditEdit
            storeCredit={storeCredit}
            setStoreCredit={setStoreCredit}
            creditID={creditID}
            setCreditEditView={setCreditEditView}
          />
        </Modal>
      )}
      {creditDeleteView && (
        <Modal
          open={creditDeleteView}
          title="Delete Credit"
          onCancel={() => {
            setCreditDeleteView(false);
          }}
          footer={null}>
          <Result
            status="warning"
            title="Are you sure you want to delete this Credit?"
            extra={
              <div className="w-full  bordr bordr-red-900">
                <button
                  className="px-4 mr-8  py-2 border border-[#DC3545] 
            text-white bg-[#DC3545] rounded"
                  onClick={() => handleDelete(creditDeleteID)}
                  type="primary">
                  Delete
                </button>
                <button
                  className="border px-4  py-2 rounded border-[#1D9BF0] bg-white text-[#1D9BF0]"
                  onClick={() => {
                    setCreditDeleteView(false);
                  }}
                  type="primary">
                  Close
                </button>
              </div>
            }
          />
        </Modal>
      )}
      <Button onClick={() => setCreditAddView(true)} className="mb-4">
        Add Credit Sales
      </Button>
      <Link to="/credit/creditReceipt">
      <Button className="mb-4 ml-2">
        Print Credit Receipt
      </Button>
      </Link>
      {role==="admin"&&<Button
        onClick={() => handleExport(storeCredit)}
        className="mb-4 ml-2">
        Export To Excel
      </Button>}

      <Table
        rowKey={(record) => record.id}
        columns={columns}
        dataSource={storeCredit}
        pagination={false}
      />
    </div>
  );
};
export default CreditList;
