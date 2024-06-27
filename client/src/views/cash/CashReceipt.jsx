import React, { useEffect, useRef, useState } from "react";
import "./CashReceipt.css";
import { Button, Card, Checkbox, DatePicker, Form, Input, Table } from "antd";
import { useForm } from "antd/es/form/Form";
import dayjs from "dayjs";
import api from "../../utils/api";
import numberToWords from "number-to-words";
import numeral from "numeral";
import CashRecieptTemplate from "../../components/doctemplates/CashRecieptTemplate";
import { Link } from "react-router-dom";

const CashReceipt = () => {
  const [form] = useForm();
  const [recieptData, setRecieptData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState(false);
  const [valueAddedTax, setValueAddedTax] = useState(0);
  const [subAmount, setSubAmount] = useState(0);
  const [totalAmount, setTotalAmount] = useState(null);
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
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
      title: "Item name",
      dataIndex: "name",
      key: "Names",
      render: (_, record) => record?.Item.name + " " + record?.Item.model,
    },
    {
      title: "Item Code",
      dataIndex: "make",
      key: "item code",
      render: (_, record) => record?.Item.make,
    },
    {
      title: "UOM",
      dataIndex: "uom",
      key: "uom",
      render: (_, record) => record?.Item.uom,
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
    },
    {
      title: "Unit price",
      dataIndex: "unitPrice",
      key: "unitPrice",
      render: (_, record) =>
        numeral(Number(record?.unitPrice )/1.15).format("0,0.00"),
    },
    {
      title: "Total",
      dataIndex: "total",
      key: "total",
      render: (_, record) =>
        numeral(
          Number(record?.quantity) * Number(record?.unitPrice)/1.15
        ).format("0,0.00"),
    },
  ];
  const recieptHandler = async (values) => {
    console.log(values);
    setLoading(true);
    const fromDate = dayjs(values.fromDate).format("YYYY-MM-DD");
    const toDate = dayjs(values.toDate).format("YYYY-MM-DD");

    const response = await api.get(
      `/cash?report=${true}&fromDate=${fromDate}&toDate=${toDate}&referenceNumber=${
        values?.referenceNumber
      }`
    );
    setRecieptData(response?.data?.data);
    setLoading(false);

    console.log(response, "response dalkwjdlkawlkd");
  };
  useEffect(() => {
    console.log(recieptData, "reciept data");
  }, [recieptData]);
  console.log(totalAmount, "toatl maounkjfaeiufjauiwfuijawjio");
  let subTotal = recieptData
    .map((item) => Number(item.unitPrice/1.15) * Number(item.quantity))
    .reduce((total, num) => num + total, 0);
  let vat = subTotal * 0.15;
  let grandTotal = subTotal + vat;
  // let grandTotal = subTotal * 1.15;
  // let vat =  grandTotal - subTotal;
  useEffect(() => {
    console.log(subTotal, "sub total");
    setSubAmount(subTotal);
    setValueAddedTax(vat);
    setTotalAmount(grandTotal);
    console.log(vat, "vat");
    console.log(grandTotal, "grand total");
  }, [subTotal, grandTotal, vat]);
  const handlePaginationChange = (page, pageSize) => {
    setPagination({ ...pagination, current: page, pageSize });
  };
  const handlePrint = () => {
    CashRecieptTemplate(recieptData, checked);
  };
    useEffect(() => {
    inputRef.current.focus();
  }, []);
  return (
    <div>
      <div>
        <Form
          className="pl-80 pr-40 flex justify- items-end "
          name="Login form"
          labelCol={{ span: 24 }}
          wrapperCol={{ span: 24 }}
          onFinish={recieptHandler}
          form={form}>
          {/* <div className="flex"> */}
          <Form.Item
            className="w-1/3"
            rules={[
              { required: true, message: "Please enter cash reference number" },
            ]}
            name="referenceNumber"
            label="Cash Reference Number">
            <Input
                ref={inputRef}
                autoFocus={isInputFocused}
                onFocus={() => setIsInputFocused(false)}
                placeholder="Enter cash reference number" />
          </Form.Item>
          <Form.Item>
            <Button className="w-full" htmlType="submit">
              Submit
            </Button>
          </Form.Item>
          <Link to="/cash/cashSales">
          <Form.Item>
            <Button className=" ml-2">
              Cash Sale
            </Button>
            </Form.Item>
          </Link>  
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

            <div className=" pr-5 borde border-red-900 flex  flex-col place-items-end ">
              <div>
                Date :{" "}
                {recieptData !== null && recieptData.length !== 0
                  ? recieptData[0].date
                      .slice(0, 10)
                      .split("-")
                      .reverse()
                      .join("/")
                  : ""}
              </div>
              <div>
                R.F.No :{" "}
                {recieptData !== null && recieptData.length !== 0
                  ? recieptData[0].referenceNumber
                  : ""}
              </div>
            </div>

            <div
              className="pl-10 w-full flex flex-wrap items-center justify-between borde
           border-red-900 pr-10 ">
              <div className="t borde border-blue-900">
                <h1>
                  F.S No :{" "}
                  {recieptData !== null && recieptData.length !== 0
                    ? recieptData[0].fsNumber
                    : ""}
                </h1>
                <h1>From : Tesfaye Tilahun</h1>
                <h1>Adress :Kirkos</h1>
                <h1>House No :432/0/5</h1>
                <h1>Supplier TIN No :0054701596</h1>
                <h1></h1>
                <h1></h1>
              </div>
              <div className="borde border-green-900">
                <h1>
                  To :{" "}
                  {recieptData !== null && recieptData.length !== 0
                    ? recieptData[0].Customer?.fullName
                    : ""}
                </h1>
                <h1>
                  Phone Number :{" "}
                  {recieptData !== null && recieptData.length !== 0
                    ? recieptData[0].Customer?.phoneNumber
                    : ""}
                </h1>
                <h1>
                  TIN No :{" "}
                  {recieptData !== null && recieptData.length !== 0
                    ? recieptData[0].Customer?.tinNumber
                    : ""}
                </h1>
                <h1></h1>
              </div>
            </div>
            <h1 className=" flex justify-center pl-5 text-base underline m-4">
               CASH SALES ATTACHMENT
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
            <div className="flex justify-between ">
              <div>
                <div className="">
                  <p className=" inline">Amount in word:</p>{" "}
                  <p className="italic inline">
                    {totalAmount !== 0 && totalAmount !== null
                      ? numberToWords
                          .toWords(totalAmount)
                          .slice(0, 1)
                          .toUpperCase() +
                        numberToWords.toWords(totalAmount).slice(1)
                      : ""}{" "}
                    birr and{" "}
                    {totalAmount !== 0 && totalAmount !== null
                      ? numberToWords.toWords(
                          Number(
                            totalAmount.toFixed(2).toString().split(".")[1]
                            // .slice(0, 2)
                          )
                        )
                      : ""}{" "}
                    cent(s)
                  </p>
                </div>
                <div className="flex mt-2">
                  <p className="mr-2">Mode of payment: </p>
                  <div className="mr-4">
                    Cash:{" "}
                    <Checkbox
                      value={checked}
                      onChange={() => setChecked((prevChecked) => !prevChecked)}
                    />
                  </div>
                  <div>
                    <p>Check No _______________________</p>
                  </div>
                </div>
                <div className="flex mt-2">
                  <div className="mr-4 ">
                    <p>Recieved by _______________________</p>
                  </div>
                  <div className="">
                    <p>Cashier's Signature _______________________</p>
                  </div>
                </div>
              </div>
              <div>
                <Card title="" className="w-">
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between">
                      <span className="font-bold text-xs">Sub Total:</span>
                      <span className="text-xs">
                        {numeral(Number(subAmount)).format(
                          "0,0.00"
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold text-xs">VAT (15%):</span>
                      <span className="text-xs">
                        {numeral(Number(valueAddedTax)).format(
                          "0,0.00"
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold text-xs mr-2">
                        Total Amount:
                      </span>
                      <span className="text-xs">
                        {numeral(Number(totalAmount)).format(
                          "0,0.00"
                        )}
                      </span>
                    </div>
                    {/* <div className="flex justify-between">
                  <span className="font-bold">Grand Total:</span>
                  <span>{Number().truncateNum().formatNum()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold">Due Amount:</span>
                  <span>{Number(dueAmount).truncateNum().formatNum()}</span>
                </div> */}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CashReceipt;
