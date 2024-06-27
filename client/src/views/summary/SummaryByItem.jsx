import React, { useEffect, useRef, useState } from "react";
import { Button, Card, DatePicker, Divider, Form, Table, message } from "antd";
import { useForm } from "antd/es/form/Form";
import dayjs from "dayjs";
import api from "../../utils/api";
import numeral from "numeral";
import SummaryByItemTemplete from "../../components/doctemplates/SummaryByItemTemplete";

const SummaryByItem = () => {
  const [form] = useForm();
  const [recieptData, setRecieptData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [subTotal, setSubTotal] = useState(0);
  const [creditWithOutfs, setCreditWithOutfs] = useState();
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
    // {
    //   title: "Credit Date",
    //   dataIndex: "date",
    //   key: "CReditedDatewq",
    //   render: (_, record) =>
    //     record.date.slice(0, 10).split("-").reverse().join("/"),
    // },
    {
      title: "R.F. Number",
      dataIndex: "referenceNumber",
      key: "CrediterReferencesss",
    },
    // {
    //   title: "F.S. Number",
    //   dataIndex: "fsNumber",
    //   key: "crfsNumber",
    // },
    // {
    //   title: "Seller Name",
    //   dataIndex: "sellerName",
    //   key: "sellersName",
    // },
    {
      title: "Customer Name",
      dataIndex: "fullName",
      key: "scustomerssName",
    },
    {
      title: "Item Name",
      dataIndex: "names",
      key: "sCreItemss",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "sQuantitiesss",
      render: (_, record) => (<p>{numeral(Number(record.quantity)).format('0,')}</p>)
    },
    {
      title: "Unit Price",
      dataIndex: "unitPrice",
      key: "sUnitiPricess",
      render: (_, record) => (<p>{numeral(Number(record.unitPrice)).format('0,0.00')}</p>)
    },
    {
      title: "Total Price",
      render: (_, record) =>(<p>{numeral(record.unitPrice*record.quantity).format('0,0.00')}</p>),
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
    const subTotal = response?.data?.data
      ?.map((data) => Number(data.sum))
      .reduce((total, accum) => Number(total) + Number(accum), 0);
    const creditWithOutfs = response?.data?.data
      .filter((data) => data.fsNumber !== null && data.fsNumber !== "")
      .map((data) => Number(data.sum))
      .reduce((total, accum) => Number(total) + Number(accum), 0);

      console.log(subTotal, "subTotal ..............");
      console.log(creditWithOutfs, "creditWithOutfs ..............");
    
    setCreditWithOutfs(creditWithOutfs);
    setSubTotal(subTotal);
    console.log(response, "response credit summery");
    setLoading(false);
  };
  const handlePaginationChange = (page, pageSize) => {
    setPagination({ ...pagination, current: page, pageSize });
  };
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  const handleExport = (data) => {
    message.success("Data exported successfully");
    console.log(data, "print data");
    SummaryByItemTemplete(data);
  };
  return (
      <div>
          <h1 className="text-[1.3rem] flex justify-center">
           This is Sales Summary By Item 
          </h1>
          <Divider className="m-1 mb-0" />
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

        <div className="bg-white flex flex-col rounde shadow-lg p-6 pt-0 max-w-[60rem] mx-auto mt-1">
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
          {/* <div>
            <Card title="" className="w-">
              <div className="flex flex-col gap-2">
                <div className="flex flex-row gap-2 justify-between">
                  <div className=" ">
                    <span className="font-bold text-xs mr-2">Total Credit Sales:</span>
                    <span className="text-xs">
                      {numeral(Number(subTotal) * 1.15).format("0,0.00")}
                    </span>
                  </div>
                  <div className=" ">
                    <span className="font-bold text-xs mr-2">Credit With Out F.S.Number:</span>
                    <span className="text-xs">
                      {numeral(Number(creditWithOutfs) * 1.15).format("0,0.00")}
                    </span>
                  </div>
                  <div className=" ">
                    <span className="font-bold text-xs mr-2">Credit With F.S.Number:</span>
                    <span className="text-xs">
                      {numeral((Number(subTotal) - Number(creditWithOutfs))*1.15).format("0,0.00")}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div> */}
        </div>
      </div>
  )
}
export default SummaryByItem;
