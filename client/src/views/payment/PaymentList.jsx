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
import Payment from "./Payment";
import PaymentEdit from "./PaymentEdit";
import PaymentTemplates from "../../components/doctemplates/PaymentTemplates";
import numeral from "numeral";
import { Link } from "react-router-dom";
const items = [
  {
    key: "edit",
    label: "Edit",
    icon: <EditOutlined className="text-blue-500" />,
  },
  {
    key: "delete",
    label: "Delete",
    icon: <DeleteOutlined className="text-red-400" />,
  },
];
const PaymentList = () => {
  const [paymentAddView, setPaymentAddView] = useState(false);
  const [paymentEditView, setPaymentEditView] = useState(false);
  const [paymentDeleteView, setPaymentDeleteView] = useState(false);
  const [paymentID, setPaymentID] = useState();
  const [paymentDeleteID, setPaymentDeleteID] = useState();
  const [storePayment, setStorePayment] = useState([]);
  const role = localStorage.getItem("role");

  const searchData = () => {
    api.get("payment").then((response) => {
      // console.log(response.data.data);
      // + " - " + item.Credit.Item.name + " - " + item.Credit.Item.model
      setStorePayment(
        response.data.data.map((item) => ({
          Credit: item.Credit,

          id: item.id,
          date: item.date,
          updatedAt: item.updatedAt,
          paymentAmount: item.paymentAmount,
          referenceNumber: item.referenceNumber,
          fsNumber: item.fsNumber,
          remainingPayment:item.remainingPayment,
          crediterreference:
            item.Credit.referenceNumber + " - " +
            // item.Credit.Customer?.fullName + " - " +
            item.Credit.Item.name + "/" +
            item.Credit.Item.model,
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
      setPaymentID(record.id);
      console.log(record.id);
      setPaymentEditView(true);
    } else if (key === "delete") {
      console.log(key);

      console.log("inside delete key");
      setPaymentDeleteView(true);
      setPaymentDeleteID(record.id);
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
      title: "Payment Date",
      dataIndex: "date",
      key: "Dates",
      render: (_, record) =>
        record.date.slice(0, 10).split("-").reverse().join("/"),
    },
    {
      title: "Reference Number",
      dataIndex: "referenceNumber",
      key: "ReferenceNumber",
    },
    {
      title: "F.S. Number",
      dataIndex: "fsNumber",
      key: "fsNumber",
    },
    {
      title: "Crediter References",
      dataIndex: "crediterreference",
      key: "crediterreference",
    },
    {
      title: "Total Credit",
      render: (_, record) => {
        console.log("recod",record)
       return <p>
        { numeral(Number(record?.remainingPayment) + Number(record.paymentAmount)).format("0,0.00") }
        </p>
      },
    },
    {
      title: "Payment Amount",
      dataIndex: "paymentAmount",
      key: "Amount",
      render: (_, record) => (
        <p>
          {numeral(Number(record.paymentAmount)).format("0,0.00")}
        </p>
      ),
    },
    {
      title: "Remaining Amount",
      render: (_, record) => (
        <p>
          {numeral(Number(record?.remainingPayment)).format("0,0.00")}
        </p>
      ),     
    },
    {
      render: (_, record) =>
        role === "admin" && (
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
      api.delete(`payment/${id}`).then(() => {
        setPaymentDeleteView(false);
        const newPayment = storePayment
          .filter((payment) => payment.id !== id)
          .map((payment) => payment);
        setStorePayment(newPayment);
        message.success("Payment deleted successfully");
        searchData();
      });
    } catch (err) {
      console.log(err);
    }
  };
  const handleExport = (data) => {
    message.success("Data exported successfully");
    console.log(data, "print data");
    PaymentTemplates(data);
  };
  return (
    <div className="">
      <h1 className="text-[1.3rem] flex justify-center">
        This is payment table list
      </h1>
      <Divider className="p-1 m-1" />
      {paymentAddView && (
        <Modal
          title="Add Payment"
          footer={null}
          width={560}
          open={paymentAddView}
          onCancel={() => setPaymentAddView(false)}>
          <Payment
            storePayment={storePayment}
            setStorePayment={setStorePayment}
            setPaymentAddView={setPaymentAddView}
            searchData={searchData}
          />
        </Modal>
      )}
      {paymentEditView && (
        <Modal
          title="Edit Payment"
          footer={null}
          open={paymentEditView}
          onCancel={() => setPaymentEditView(false)}>
          <PaymentEdit
            storePayment={storePayment}
            setStorePayment={setStorePayment}
            PaymentID={paymentID}
            setPaymentEditView={setPaymentEditView}
          />
        </Modal>
      )}
      {paymentDeleteView && (
        <Modal
          open={paymentDeleteView}
          title="Delete Payment"
          onCancel={() => {
            setPaymentDeleteView(false);
          }}
          footer={null}>
          <Result
            status="warning"
            title="Are you sure you want to delete this Payment?"
            extra={
              <div className="w-full  bordr bordr-red-900">
                <button
                  className="px-4 mr-8  py-2 border border-[#DC3545] 
            text-white bg-[#DC3545] rounded"
                  onClick={() => handleDelete(paymentDeleteID)}
                  type="primary">
                  Delete
                </button>
                <button
                  className="border px-4  py-2 rounded border-[#1D9BF0] bg-white text-[#1D9BF0]"
                  onClick={() => {
                    setPaymentDeleteView(false);
                  }}
                  type="primary">
                  Close
                </button>
              </div>
            }
          />
        </Modal>
      )}
      <Button onClick={() => setPaymentAddView(true)} className="mb-4">
        Add Payment
      </Button>
      <Link to="/payment/paymentReceipt">
        <Button className="mb-4 ml-2">
        Print Payment Receipt
        </Button>
      </Link>
      {role === "admin" && (
        <Button
          onClick={() => handleExport(storePayment)}
          className="mb-4 ml-2">
          Export To Excel
        </Button>
      )}

      <Table
        // title={(record) => handleCalculation(record)}
        rowKey={(record) => record.id}
        columns={columns}
        dataSource={storePayment}
        pagination={false}
      />
    </div>
  )
}

export default PaymentList;
