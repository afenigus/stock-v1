import React, { useEffect, useRef, useState } from "react";
import { Button, Card, Checkbox, DatePicker, Form, Input, Table } from "antd";
import { useForm } from "antd/es/form/Form";
import dayjs from "dayjs";
import api from "../../utils/api";
import { Link } from "react-router-dom";
import numeral from "numeral";
import PaymentReceiptTemplete from "../../components/doctemplates/PaymentReceiptTemplete";
const PaymentReceipt = () => {
  const [form] = useForm();
  const [recieptData, setRecieptData] = useState([]);
  const [fullData, setFullData] = useState();
  const [loading, setLoading] = useState(false);
  const dateFormat = "DD/MM/YYYY";
  const [paymentWithfs, setPaymentWithfs] = useState();
  const [paymentWithOutfs, setPaymentWithOutfs] = useState();
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [checked, setChecked] = useState(false);
  const role = localStorage.getItem("role");
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 5,
    showSizeChanger: true,
    pageSizeOptions: ["5", "10", "20", "50"],
  });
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
      key: "salesdater",
      render: (_, record) =>
        record.date.slice(0, 10).split("-").reverse().join("/"),
    },
    {
      title: "R.F. Number",
      dataIndex: "referenceNumber",
      key: "rfsNumberr",
    },
    {
      title: "F.S. Number",
      dataIndex: "fsNumber",
      key: "fsNumberrsms",
    },
    {
      title: "Crediter References",
      dataIndex: "credit_reference",
      key: "crediterreferencess",
    },
    {
      title: "Total Credit",
      render: (_, record) => {
        console.log("recod",record)
       return <p>
        { numeral(Number(record?.sump) + Number( record.sumr)).format("0,0.00") }
        </p>
      },
    },
    {
      title: "Payment Amount",
      dataIndex: "paymentAmount",
      key: "Amountss",
      render: (_, record) => (
        <p>
          {numeral(Number(record.sump)).format("0,0.00")}
        </p>
      ),
    },
    {
      title: "Remaining Amount",
      render: (_, record) => (
        <p>
          {numeral(Number(record?.sumr)).format("0,0.00")}
        </p>
      ),     
    },
  ];
  const recieptHandler = async (values) => {
    console.log(values);
    setLoading(true);
    const fromDate = dayjs(values.fromDate).format("YYYY-MM-DD");
    const toDate = dayjs(values.toDate).format("YYYY-MM-DD");

    const response = await api.get(
      `/payment/summaryp/?from=${fromDate}&to=${toDate}`
    );
    const response2 = await api.get(
      `/cash/sale-summary?from=${fromDate}&to=${toDate}`
    );
    setRecieptData(response?.data?.data);
    setFullData(response2?.data);
    setPaymentWithfs(response2?.data?.data2[0].sum);
    setPaymentWithOutfs(response2?.data?.data3[0].sum);
    console.log(paymentWithfs , "paymentWithfs ..............");
    console.log(paymentWithOutfs , "paymentWithOutfs ..............");
    console.log(response, "response dalkwjdlkawlkd");
    setLoading(false);
  };
  useEffect(() => {
    console.log(recieptData, "reciept data");
  }, [recieptData]);
 
  const handlePaginationChange = (page, pageSize) => {
    setPagination({ ...pagination, current: page, pageSize });
  };
  const handlePrint = () => {
    PaymentReceiptTemplete(recieptData, checked,fullData);
  }
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  // const handleExport = (data) => {
  //   message.success("Data exported successfully");
  //   console.log(data, "print data");
  //   CreditSummaryTemplates(data);
  // };
  return (
    <div>
      <div>
        <Form
          className="pl-40 pr-40 flex justify- items-end "
          name="Login form"
          labelCol={{ span: 24 }}
          wrapperCol={{ span: 24 }}
          onFinish={recieptHandler}
          form={form}>
          <Form.Item
            className="w-1/3"
            rules={[{ required: true, message: "Please enter date" }]}
            name="fromDate"
            label="From">
            <DatePicker
              className="w-full"
              format={dateFormat}
              ref={inputRef}
              autoFocus={isInputFocused}
              onFocus={() => setIsInputFocused(false)}
              placeholder="Enter from date"
            />
          </Form.Item>
          <Form.Item
            className="w-1/3"
            rules={[{ required: true, message: "Please enter date" }]}
            name="toDate"
            label="To">
            <DatePicker
              className="w-full"
              format={dateFormat}
              placeholder="Enter to date"
            />
          </Form.Item>
          <Form.Item>
            <Button className="w-full" htmlType="submit">
              Submit
            </Button>
          </Form.Item>
          <Link to="/payment/CreditPayment">
          <Form.Item>
            <Button className=" ml-2">
              Credit Payment
            </Button>
            </Form.Item>
          </Link> 
          {/* <Form.Item>
            {role === "admin" && (
              <Button
                onClick={() => {
                  handleExport(recieptData);
                }}
                className="ml-2">
                Export To Excel
              </Button>
            )}
          </Form.Item> */}
        </Form>
        <div className="bg-white flex flex-col rounde shadow-lg p-6 pt-0 max-w-[50rem] mx-auto mt-1">
          <div>
            <button
              onClick={handlePrint}
              className="bg-[#1677FF] inline-block text-white float-right rounded py-1 px-5 bordr border-rose-400">
              Print
            </button>
          </div>
         <div>
            <div className="tag">
              <h1 className="text-[1rem] flex items-center justify-center">
                TESFAYE TILAHUN IMPORTER OF PAPER & PAPER PRODUCTS
              </h1>
              <h1 className=" mt-2 w-full flex flex-wrap items-center justify-center">
                0911 48 27 04/0975 55 11 37/0975 55 11 26
              </h1>
              <h1 className=" mt-2 w-full flex flex-wrap items-center justify-center">
                Addis Ababa Ethiopia
              </h1>
          </div>
            <h1 className=" flex justify-center pl-5 text-base underline m-4">
               CREDIT PAYMENT SUMMARY
            </h1>
            <Table
              pagination={{
                ...pagination,
                onChange: handlePaginationChange,
              }}
              loading={loading}
              rowKey={(record) => record.id}
              dataSource={recieptData}
              columns={columns}
          />
           <div>
            <Card title="" className="w-">
              <div className="flex flex-col gap-2">
                <div className="flex flex-row gap-2 justify-between">
                  <div className=" ">
                    <span className="font-bold text-xs mr-2">Total Payment:</span>
                    <span className="text-xs">
                      {numeral(Number(paymentWithfs) + Number(paymentWithOutfs)).format("0,0.00")}
                    </span>
                  </div>
                  <div className=" ">
                    <span className="font-bold text-xs mr-2">Payment With fs.Number:</span>
                    <span className="text-xs">
                      {numeral(Number(paymentWithfs)).format("0,0.00")}
                    </span>
                  </div>
                  <div className=" ">
                    <span className="font-bold text-xs mr-2">Payment With Out fs.Number :</span>
                    <span className="text-xs">
                      {numeral(Number(paymentWithOutfs)).format("0,0.00")}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default PaymentReceipt;
