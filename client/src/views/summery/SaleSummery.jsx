import React, { useEffect, useRef, useState } from "react";
import { Button, Card, DatePicker, Form, Table, message } from "antd";
import { useForm } from "antd/es/form/Form";
import dayjs from "dayjs";
import api from "../../utils/api";
import numeral from "numeral";
import SaleSummaryTemplates from "../../components/doctemplates/SaleSummeryTamplete";
const SaleSummery = () => {
  const [form] = useForm();
  const [recieptData, setRecieptData] = useState([]);
  const [loading, setLoading] = useState(false);
  const dateFormat = "DD/MM/YYYY";
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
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
      key: "salesdaters",
      render: (_, record) =>
        record.date.slice(0, 10).split("-").reverse().join("/"),
    },
    {
      title: "R.F. Number",
      dataIndex: "referenceNumber",
      key: "refNumberrs",
    },
    {
      title: "F.S. Number",
      dataIndex: "fsNumber",
      key: "fsNumberrs",
    },
    {
      title: "Customer Name",
      dataIndex: "fullName",
      key: "fullnamers",
    },
    {
      title: "Sub Total",
      dataIndex: "sum",
      key: "sums",
      render: (_, record) => numeral(record.sum).format("0,0.00"),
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
    setLoading(false);

    console.log(response, "response from sale summery");
  };
  useEffect(() => {
    console.log(recieptData, "reciept data from sale summery");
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

        <div className="bg-white flex flex-col rounde shadow-lg p-6 pt-0 max-w-[50rem] mx-auto mt-1">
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
          <div>
                <Card title="" className="w-">
                  <div className="flex flex-row gap-2">
                    <div className=" ">
                      <span className="font-bold text-xs mr-2">Total Cash:</span>
                      <span className="text-xs">
                        {numeral(Number("Total Cash")).format("0,0.00")}
                      </span>
                    </div>
                    <div className=" ">
                      <span className="font-bold text-xs mr-2">Credit:</span>
                      <span className="text-xs">
                         {numeral(Number("Credit")).format("0,0.00")}
                      </span>
                    </div>
                    <div className=" ">
                      <span className="font-bold text-xs mr-2">bank payed:</span>
                      <span className="text-xs">
                          {numeral(Number("bank payed")).format("0,0.00")}
                      </span>
                    </div>
                    <div className=" ">
                      <span className="font-bold text-xs mr-2">Cash on hand:</span>
                      <span className="text-xs">
                          {numeral(Number("Cash on hand")).format("0,0.00")}
                        </span>
                    </div>               
                  </div>
                </Card>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SaleSummery;
