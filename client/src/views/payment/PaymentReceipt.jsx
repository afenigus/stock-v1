import React, { useEffect, useRef, useState } from "react";
import {
  Button,
  DatePicker,
  Empty,
  Form,
  Input,
  Select,
  Table,
  message,
} from "antd";
import { useForm } from "antd/es/form/Form";
import dayjs from "dayjs";
import api from "../../utils/api";
import numeral from "numeral";

const PaymentReceipt = ({ storePayment, setStorePayment, searchData }) => {
  const [credits, setCredits] = useState([]);
  const [recieptData, setRecieptData] = useState([]);

  const [focusedSelectCredit, setFocusedSelectCredit] = useState(false);
  const [paymentID, setPaymentID] = useState();
  const [searchText, setSearchText] = useState("");
  const [selectedCredit, setSelectedCredit] = useState("");
  const [form] = useForm();
  const [loading, setLoading] = useState(false);
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 5,
    showSizeChanger: true,
    pageSizeOptions: ["5", "10", "20", "50"],
  });
  const dateFormat = "DD/MM/YYYY";
  const handlePaginationChange = (page, pageSize) => {
    setPagination({ ...pagination, current: page, pageSize });
  };
  const recieptHandler = async (values) => {
    console.log(values);
    const data = JSON.parse(values.referenceNumber);
    const itemName = data.Item.name;
    const referenceNumber = data?.referenceNumber;
    console.log(data, "parsed data");
    setLoading(true);
    const fromDate = dayjs(values.fromDate).format("YYYY-MM-DD");
    const toDate = dayjs(values.toDate).format("YYYY-MM-DD");

    const response = await api.get(
      `/payment?report=${true}&fromDate=${fromDate}&toDate=${toDate}&referenceNumber=${referenceNumber}&itemName=${itemName}`
    );
    setRecieptData(response?.data?.data);
    setLoading(false);

    console.log(response, "response dalkwjdlkawlkd");
  };

  async function searchcredits() {
    try {
      const credits = await api.get(
        `credit?page=${1}&limit=${10}&searchText=${searchText}`
      );
console.log( credits.data.data,"insied searhc credits dropdown fetch)))))))")
      const credit2payed = credits.data.data
        .filter(
          (item) =>
            Number(item.credit2pay) !==
            Number(item.quantity) * Number(item.unitPrice)
        )
        .map((data) => data);
      const fullyPaid = credits.data.data
        .filter(
          (item) =>
            Number(item.quantity) * Number(item.unitPrice) !== 0 &&
            Number(item.credit2pay) === 0
        )
        .map((data) => data);

      console.log(credit2payed, "search result for credits");
      console.log(fullyPaid, "search result for fullyPaid");
      // setCredits([...credit2payed, ...fullyPaid]);
      setCredits(credit2payed);
    } catch (error) {}
  }
  const handleFinish = (values) => {
    console.log(values, "values");
    const { crediterreference, paymentDate, ...filteredValues } = values;
    const creditInfo = JSON.parse(crediterreference);
    console.log(crediterreference, "crediterreference");
    console.log(creditInfo, "creditInfo");

    const Payments = {
      ...filteredValues,
      date: dayjs(paymentDate).format("YYYY-MM-DD"),
      CreditId: selectedCredit.id,
    };
    console.log(Payments, "Payments======");

    api
      .post("payment", Payments)
      .then((response) => {
        if (response.status === 201) {
          message.success("Payment Added Successfully!");
          // setPaymentAddView(false);
          form.resetFields();
          setSelectedCredit("");
          console.log(
            "reponse _______________________________________________-------------------------",
            response.data.data.referenceNumber
          );
          const formattedValues = {
            referenceNumber: creditInfo.referenceNumber,
            paymentAmount: filteredValues.paymentAmount,
            rfNumber: filteredValues.rfNumber,
            date: dayjs(values.date).format("YYYY-MM-DD"),
          };
          setStorePayment([...storePayment, formattedValues]);
          searchData();
          setIsInputFocused(true);
        } else {
          message.error("An error occurred");
        }
        console.log(response, "response from Payment view");
      })
      .finally((response) => {});
  };
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  useEffect(() => {
    if (focusedSelectCredit) {
      const delayTimer = setTimeout(() => {
        searchcredits();
      }, 300);

      return () => {
        clearTimeout(delayTimer);
      };
    } else {
      setCredits([]);
    }
  }, [focusedSelectCredit]);
  const NoContentFoundcredit = () => (
    <div className="p-5">
      {" "}
      <Empty
        className=" boder-red-900 flex flex-col credits-center"
        image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
        imageStyle={{}}
        description={
          <span className="text-gray-400">
            <h3>No results found</h3>
            <h3>Check your search keyword</h3>
          </span>
        }></Empty>
    </div>
  );

  useEffect(() => {
    if (selectedCredit) {
      console.log(selectedCredit, "item");
      form.setFieldValue("ItemId", selectedCredit.id);
      console.log(paymentID);
    }
  }, [selectedCredit]);

  const onChange = (value, option) => {
    console.log(value, "value***********************");
  };

  const onSearch = (value) => {
    console.log("search:", value);
    setSearchText(value);
  };
  // const handleSearch = async (values) => {
  //   console.log(values);
  //   setLoading(true);
  //   const fromDate = dayjs(values.fromDate).format("YYYY-MM-DD");
  //   const toDate = dayjs(values.toDate).format("YYYY-MM-DD");

  //   const response = await api.get(
  //     `/payment?report=${true}&fromDate=${fromDate}&toDate=${toDate}&referenceNumber=${
  //       values?.referenceNumber
  //     }`
  //   );
  // };
  console.log("selectedCredit____________________");
  const handleSelect = (value, label) => {
    // console.log(, "<-value");
    const parsedValue = JSON.parse(value);
    setSelectedCredit(parsedValue);
    // console.log(parsedValue, "parsed value");
    // handleSearch(parsedValue?.referenceNumber);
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
      render: (_, record) => record.Credit.referenceNumber,
    },
    {
      title: "Total Credit",
      render: (_, record) => {
        console.log("recod", record);
        return (
          <p>{numeral(Number(record?.remainingPayment)).format("0,0.00")}</p>
        );
      },
    },
    {
      title: "Payment Amount",
      dataIndex: "paymentAmount",
      key: "Amount",
      render: (_, record) => (
        <p>{numeral(Number(record.paymentAmount)).format("0,0.00")}</p>
      ),
    },
    {
      title: "Remaining Amount",
      render: (_, record) => (
        <p>
          {numeral(
            Number(record?.remainingPayment) - record.paymentAmount
          ).format("0,0.00")}
        </p>
      ),
    },
  ];

  return (
    <div>
      <Form
        className="flex justify- items-end "
        name="Login form"
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        onFinish={recieptHandler}
        form={form}>
        <Form.Item
          className="w-1/3"
          name="referenceNumber"
          label="Creditor References"
          rules={[
            {
              required: true,
              message: "Please Enter crediter references",
            },
          ]}>
          <Select
            // mode="multiple"
            showSearch
            onSelect={handleSelect}
            optionFilterProp="children"
            onSearch={onSearch}
            // filterOption={filterOption}
            ref={inputRef}
            autoFocus={isInputFocused}
            onFocus={() => setIsInputFocused(false)}
            placeholder="Dropdown references"
            onClick={() => {
              setFocusedSelectCredit(true);
            }}
            notFoundContent={<NoContentFoundcredit />}
            onChange={onChange}>
            {credits?.map((credit) => {
              return (
                <Option key={credit.id} value={JSON.stringify(credit)}>
                  {credit.referenceNumber +
                    " - " +
                    // credit.Customer.fullName +"-" +
                    credit.Item.name +
                    "/" +
                    credit.Item.model}
                </Option>
              );
            })}
          </Select>
        </Form.Item>
        {/* <Form.Item
          className="w-1/3"
          rules={[{ required: true, message: "Please enter date" }]}
          name="fromDate"
          label="From">
          <DatePicker
            className="w-full"
            format={dateFormat}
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
        </Form.Item> */}
        <Form.Item>
          <Button className="w-full" htmlType="submit">
            Submit
          </Button>
        </Form.Item>
        {/* </div> */}
      </Form>
      <Table
        pagination={{
          ...pagination,
          onChange: handlePaginationChange,
        }}
        // title={(record) => handleCalculation(record)}
        rowKey={(record) => record.id}
        columns={columns}
        loading={loading}
        dataSource={recieptData}
        // pagination={false}
      />
    </div>
  )
}

export default PaymentReceipt;
