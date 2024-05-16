import React, { useEffect, useRef, useState } from "react";
import { Button, DatePicker, Form, Input, message } from "antd";
import api from "../../utils/api";
import { useForm } from "antd/es/form/Form";
import dayjs from "dayjs";

const PaymentEdit = ({
  PaymentID,
  setPaymentEditView,
  storePayment,
  setStorePayment,
}) => {
  const [form] = useForm();
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [creditId, setCreditId] = useState();
  const fetchItem = async () => {
    const response = await api.get(`payment/${PaymentID}`);
    console.log(response, "repsonse***************");
    const response2 = await api.get(
      `/customer/${response?.data?.data?.Credit?.CustomerId}`
    );
    console.log("response***************222222", response2);
    console.log(response2.data.data, "inside apayment edit");
    setCreditId(response?.data?.data?.Credit?.id);
    form.setFieldsValue({
      crediterreference:
        response.data.data.Credit.referenceNumber +
        "-" +
        response2.data.data.fullName,
      paymentAmount: response.data.data.paymentAmount,
      fsNumber: response.data.data.fsNumber,
      referenceNumber: response.data.data.referenceNumber,
      date: dayjs(response.data.data.date),
    });
  };
  const dateFormat = "DD/MM/YYYY";

  useEffect(() => {
    fetchItem();
  }, [PaymentID]);
  const handleEdit = (values) => {
    console.log(values, "before formatting");
    // console.log(dayjs(values.date).format("YYYY-MM-DD"),"after formatting")
    const updatedItem = {
      ...values,
      id: PaymentID,
      date: dayjs(values.date).format("YYYY-MM-DD"),
    };
    const formattedCredit = {
      id: updatedItem.id,
      paymentAmount: updatedItem.paymentAmount,
      rfNumber: updatedItem.rfNumber,
      referenceNumber: updatedItem.referenceNumber,
      crediterreference: updatedItem.crediterreference,
      date: dayjs(values.date).format("YYYY-MM-DD"),
      CreditId: creditId,
    };
    // console.log(formattedCredit,"formatted credit(******")
    // console.log(formattedCredit, "formatted^^^^^^^^^^^^^^^^ credit");
    console.log(updatedItem, "updated^^^^^^^^^^^^^^^^ credit");
    // console.log(storePayment,"store payment************8")
    const updatedItems = storePayment.map((payment) =>
      payment.id === updatedItem.id ? {...payment,paymentAmount: updatedItem.paymentAmount} : payment
    );
    // console.log
    console.log(updatedItems, "updates credits#######################");
    console.log(formattedCredit, "formatted credit");
    api.patch(`payment/${PaymentID}`, formattedCredit).then((response) => {
      console.log(response);
      console.log("updaajksndasnkd-----", updatedItems);

      setStorePayment(updatedItems);
      setPaymentEditView(false);
      message.success("Payment updated successfully");
    });
  };
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  return (
    <div>
      <div className="">
        <div className=" w-full flex crediters-center justify-center">
          <Form
            onFinish={handleEdit}
            labelCol={{ span: 24 }}
            wrapperCol={{ span: 24 }}
            form={form}>
            <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
              <div className="w-full md:w-1/2  borer borer-purple-900">
                <Form.Item
                  name="date"
                  label="Payment Date"
                  rules={[
                    {
                      required: true,
                      message: "please enter Payment Date",
                    },
                  ]}>
                  <DatePicker
                    format={dateFormat}
                    className="w-full"
                    placeholder="Date"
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
                  label="crediter References"
                  >
                  <Input disabled placeholder="Dropdown crediter references" />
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
              <Button onClick={() => setPaymentEditView(false)}>Close</Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default PaymentEdit;
