import React, { useEffect, useRef, useState } from "react";
import { Button, DatePicker, Empty, Form, Input, Select, message } from "antd";
import api from "../../utils/api";
import { useForm } from "antd/es/form/Form";
import dayjs from "dayjs";
import moment from "moment";
import numeral from "numeral";
const { Option } = Select;
const Payment = ({
  setPaymentAddView,
  storePayment,
  setStorePayment,
  searchData,
}) => {
  const [credits, setCredits] = useState([]);
  const [focusedSelectCredit, setFocusedSelectCredit] = useState(false);
  // const
  const [paymentID, setPaymentID] = useState();
  const [searchText, setSearchText] = useState("");
  const [selectedCredit, setSelectedCredit] = useState("");
  const [form] = useForm();
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const dateFormat = "DD/MM/YYYY";
  async function searchcredits() {
    try {
      const credits = await api.get(
        `credit?page=${1}&limit=${10}&searchText=${searchText}&filter=true`
      );
      
      const credit2payed = credits.data.data
      .filter((data) => data.credit2pay > 0)
        .map((data) => data);
      console.log(credit2payed, "search result for credits");
      setCredits(credit2payed);
    } catch (error) {}
  }
  const handleFinish = (values) => {
    console.log(values, "values");
    const { crediterreference, paymentDate, ...filteredValues } = values;
    const creditInfo = JSON.parse(crediterreference);
    console.log(crediterreference, "crediterreference");
    console.log(creditInfo, "creditInfo");
    // console.log(creditInfo,"creadit info")
    const Payments = {
      ...filteredValues,
      date: dayjs(paymentDate).format("YYYY-MM-DD"),
      CreditId: selectedCredit.id,
    };
    console.log(Payments, "Payments======");

    // console.log(
    //   formattedValues,
    //   "formatte values&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&$$$$$$$$$$$$$$$$$$$$$$$$$$$$"
    // );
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
            // referenceNumber: response.data.data.referenceNumber,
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
        // dispatch(updatecreditListState({ page: 1, limit: 50, searchText: "" }));
        searchcredits();
        // setFocusedSelectCredit(false);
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
      // form.setFieldsValue({
      //   ...selectedCredit,
      //   paymentdDate: ,
      //   // ItemId: selectedCredit.id,
      // });
      console.log(selectedCredit, "item");
      form.setFieldValue("ItemId", selectedCredit.id);
      // ItemId: selectedCredit.id,
      // setItemID(selectedCredit.id);
      // form.setFieldsValue({
      //   paymentdDate: selectedCredit.createdAt,
      // });
      console.log(paymentID);
    }
  }, [selectedCredit]);
  const onChange = (value, option) => {
    console.log(value, "value***********************");
    const credit = JSON.parse(value);
    // setSelectedCredit(credit);
  };
  const onSearch = (value) => {
    console.log("search:", value);
    setSearchText(value);
  };
  // const handleSelect = (value, option) => {
  //   console.log("select:", value, option);
  // };
  // form.setFieldsValue({ paymentDate: dayjs(Date.now()).format() });
  console.log("selectedCredit____________________");
  const handleSelect = (value, label) => {
    // console.log(, "<-value");
    setSelectedCredit(JSON.parse(value));
  };
  return (
    <div className=" w-full flex credits-center justify-center">
      <Form
        onFinish={handleFinish}
        labelCol={{ span: 24 }}
        form={form}
        wrapperCol={{ span: 24 }}>
        <Form.Item
          name="ItemId"
          required={[
            {
              required: true,
              message: "Please enter credit",
            },
          ]}
          label="ItemId"
          className="mr-8 hidden">
          <Input />
        </Form.Item>
        <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item
              name="paymentDate"
              label="Payment Date"
                // value={}
              initialValue={moment()}
              rules={[
                {
                  required: true,
                  message: "please enter Payment Date",
                },
              ]}>
              <DatePicker
                className="w-full"
                  // ={}
                format={dateFormat}
                  // defaultValue={dayjs().format()}
                placeholder="Payment Date"
              />
            </Form.Item>
          </div>
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item
              name="referenceNumber"
              label="Reference Number"
              rules={[
                {
                  required: true,
                  message: "please enter reference number",
                },
              ]}>
              <Input type="text"
                ref={inputRef}
                autoFocus={isInputFocused}
                onFocus={() => setIsInputFocused(false)}
                placeholder="reference number" />
            </Form.Item>         
          </div>
        </div>
        <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item
              name="crediterreference"
              label="Crediter References"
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
              placeholder="Dropdown references"
              onClick={() => {
              setFocusedSelectCredit(true);
              }}
              notFoundContent={<NoContentFoundcredit />}
              onChange={onChange}>
              {credits?.map((credit) => {
                return (
                  <Option key={credit.id} value={JSON.stringify(credit)}>
                     {
                      credit.referenceNumber + " - " +
                      // credit.Customer.fullName +"-" +
                      credit.Item.name + "/" +
                      credit.Item.model
                    }
                      
                  </Option>
                 );
              })}
             </Select>
            </Form.Item> 
          </div>
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item
              name="fsNumber"
              label="F.S. Number"
             >
              <Input type="text" placeholder="f.s. number" />
            </Form.Item>         
          </div>
        </div>
          <p className="pl-4">
           remaining Amount:
           {/* {numeral(selectedCredit?.Customer?.remainingAmount).format("0,0.00")} */}
           {numeral(selectedCredit?.credit2pay).format("0,0.00")}
         </p>
        <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item
              name="paymentAmount"
              label="Payment Amount"
              rules={[
                {
                  required: true,
                  message: "Please Enter payment amount",
                },
              ]}>
              <Input type="text" placeholder="Amount" />
            </Form.Item>
          </div>
          <div className="w-full md:w-1/2  borer borer-purple-900">
                      
          </div>
        </div> 
        
        <Form.Item className="flex items-center justify-center">
          <Button htmlType="submit" className="mr-5 mt-3">
            Submit
          </Button>
          <Button onClick={() => setPaymentAddView(false)}>Close</Button>
        </Form.Item>
      </Form>
    </div>
  );
};
export default Payment;
