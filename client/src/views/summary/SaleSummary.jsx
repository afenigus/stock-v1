import React, { useEffect, useRef, useState } from "react";
import { Button, Card, DatePicker, Form, Table, message } from "antd";
import { useForm } from "antd/es/form/Form";
import dayjs from "dayjs";
import api from "../../utils/api";
import numeral from "numeral";
import SaleSummaryTemplates from "../../components/doctemplates/SaleSummaryTamplete";
import SaleSummaryRecieptTemplate from "../../components/doctemplates/SaleSummaryRecieptTemplate";

const SaleSummary = () => {
  const [form] = useForm();
  const [recieptData, setRecieptData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fullData, setFullData] = useState();
  const [payment, setPayment] = useState();
  const [paymentWithfs, setPaymentWithfs] = useState();
  const [paymentWithOutfs, setPaymentWithOutfs] = useState();
  const [totalCash, setTotalCash] = useState();
  const [cashWithOutfs, setCashWithOutfs] = useState();
  const [creditWithOutfs, setCreditWithOutfs] = useState();
  const dateFormat = "DD/MM/YYYY";
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [subTotal, setSubTotal] = useState(0);
  const [bankDeposit, setBankDeposit] = useState(0);
  const role = localStorage.getItem("role");
  const [checked, setChecked] = useState(false);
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
      key: "refNumberr",
    },
    {
      title: "F.S. Number",
      dataIndex: "fsNumber",
      key: "fsNumberr",
    },
    {
      title: "Customer Name",
      dataIndex: "fullName",
      key: "fullnamer",
    },
    // {
    //   title: "Credit Payments",
    //   dataIndex: "paymentAmount",
    //   key: "payment",
    //   render: (_, record) => {
    //     // if (record.referenceNumber.startsWith("CS")) {
    //   //   return ''
    //   //   }
    //   //   return <p> {numeral(Number(record.sum2)).format("0,0.00")}</p>
    //   // }
    //     if (Number(record.sum2)==0) {
    //       return ''
    //     }
    //     return <p> {numeral(Number(record.sum2)).format("0,0.00")}</p>
    //   }
       
    // },
    {
      title: "Sub Total",
      dataIndex: "sum",
      key: "subtotal",
      render: (_, record) =>
        numeral(Number(record.sum)).format("0,0.00"),
    },
    {
      title: "VAT(15%)",
      dataIndex: "sum",
      key: "vat",
      render: (_, record) =>
      numeral(Number(record.sum)*0.15).format("0,0.00"),
    },
    {
      title: "Total Amount",
      dataIndex: "total",
      key: "totalAmount",
      render: (_, record) =>
        numeral(Number(record.sum) * 1.15).format("0,0.00"),
    },
  ];
  const recieptHandler = async (values) => {
    console.log(values);
    setLoading(true);
    const fromDate = dayjs(values.fromDate).format("YYYY-MM-DD");
    const toDate = dayjs(values.toDate).format("YYYY-MM-DD");

    const response = await api.get(
      `/cash/sale-summary?from=${fromDate}&to=${toDate}`
    );
    setRecieptData(response?.data?.data);
    setFullData(response?.data);
    setPaymentWithfs(response?.data?.data2[0].sum);
    setPaymentWithOutfs(response?.data?.data3[0].sum);
    setTotalCash(response?.data?.data4[0].sum);
    setCashWithOutfs(response?.data?.data5[0].sum);
    setCreditWithOutfs(response?.data?.data6[0].sum);
    const subTotal = response?.data?.data
      ?.map((data) => Number(data.sum))
      .reduce((total, accum) => Number(total) + Number(accum), 0);
    const subBankDeposit = response?.data?.data
      .filter((data) => data.fsNumber !== null && data.fsNumber !== "")
      .map((data) => Number(data.sum))
      .reduce((total, accum) => Number(total) + Number(accum), 0);

    setBankDeposit(subBankDeposit);
    console.log(subTotal.truncateNum(), "subTotal ..............");
    console.log(totalCash*1.15 , "totalCash ..............");
    console.log(cashWithOutfs*1.15 , "cashWithOutfs ..............");
    console.log(payment , "payment ..............");
    console.log(paymentWithfs , "paymentWithfs ..............");
    console.log(paymentWithOutfs , "paymentWithOutfs ..............");
    setSubTotal(subTotal.truncateNum());
    setLoading(false);

    console.log(response, "response dalkwjdlkawlkd");
  };
  useEffect(() => {
    console.log(recieptData, "reciept data");
  }, [recieptData]);
  const handlePaginationChange = (page, pageSize) => {
    setPagination({ ...pagination, current: page, pageSize });
  };
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  const handleExport = (data) => {
    message.success("Data exported successfully");
    console.log(data, "print data");
    SaleSummaryTemplates(data);
  };
  const handlePrint = () => {
    SaleSummaryRecieptTemplate(recieptData, checked,fullData);
  };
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
          <Form.Item>
            {role === "admin" && (
              <Button
                onClick={() => {
                  handleExport(recieptData);
                }}
                className="ml-2">
                Export To Excel
              </Button>
            )}
          </Form.Item>
        </Form>

        <div
          className="bg-white flex flex-col rounde shadow-lg p-6 pt-0 
        max-w-[50rem] mx-auto mt-1">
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
          </div>
          <h1 className=" flex justify-center pl-5 text-base underline m-4">
            SALES SUMMARY 
          </h1>
          <div className="bg-white flex flex-col rounde shadow- p-0 pt-0 max-w-[50rem] mx-auto mt-1">
            <div>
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
            </div>
          </div>
          <div>
            <Card title="" className="w-">
              <div className="flex flex-col gap-2">
                <div className="flex flex-row gap-2 justify-between">
                  <div className=" ">
                    <span className="font-bold text-xs mr-2">Total Sales:</span>
                    <span className="text-xs">
                      {numeral(Number(subTotal) * 1.15).format("0,0.00")}
                    </span>
                  </div>
                  <div className=" ">
                    <span className="font-bold text-xs mr-2">VAT Payable:</span>
                    <span className="text-xs">
                      {numeral(Number(bankDeposit) * 0.15).format("0,0.00")}
                    </span>
                  </div>
                  <div className=" ">
                    <span className="font-bold text-xs mr-2">Tot.Sale(b/r15%) :</span>
                    <span className="text-xs">
                      {numeral(Number(subTotal)).format("0,0.00")}
                    </span>
                  </div>
                  <div className=" ">
                    <span className="font-bold text-xs mr-2">Total Cash Sales: </span>
                    <span className="text-xs">
                      {numeral(Number(totalCash) * 1.15).format("0,0.00")}
                    </span>
                  </div>
                </div>
                <div className="flex flex-row gap-2 justify-between">
                  <div className=" ">
                    <span className="font-bold text-xs mr-2">Cash On Hand:</span>
                    <span className="text-xs">
                      {numeral(Number(cashWithOutfs * 1.15) + Number(paymentWithOutfs)).format("0,0.00")}
                    </span>
                  </div>
                  <div className=" ">
                    <span className="font-bold text-xs mr-2">Bank Deposit:</span>
                    <span className="text-xs">
                      {numeral(Number(totalCash * 1.15) - Number(cashWithOutfs * 1.15) + Number(paymentWithfs)).format("0,0.00")}
                    </span>
                  </div>
                  <div className=" ">
                    <span className="font-bold text-xs mr-2">Credit Recieved</span>
                    <span className="text-xs">
                      {numeral(Number(paymentWithfs) + Number(paymentWithOutfs)).format("0,0.00")}
                    </span>
                  </div>
                  <div className=" ">
                    <span className="font-bold text-xs mr-2">Total Credit Sales:</span>
                    <span className="text-xs">
                      {numeral((Number(subTotal) - Number(totalCash)) * 1.15).format("0,0.00")}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SaleSummary;
