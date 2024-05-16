import React, { useEffect, useRef, useState } from "react";
import api from "../../utils/api";
import { useForm } from "antd/es/form/Form";
import { Button, Form, Input, message } from "antd";

const CustomerEdit = ({
  customerID,
  setCustomerEditView,
  storeCustomer,
  setStoreCustomer,
}) => {
  const [customer, setCustomer] = useState();
  const [form] = useForm();
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const fetchItem = async () => {
    const response = await api.get(`/customer/${customerID}`);
    form.setFieldsValue(response.data.data);
  };
  useEffect(() => {
    fetchItem();
  }, [customerID]);
  const handleEdit = (values) => {
    const updatedItem = { id: customerID, ...values };
    //   console.log(updatedItem);
    const updatedItems = storeCustomer.map((customer) =>
      customer.id === updatedItem.id ? updatedItem : customer
    );

    api
      .patch(`customer/${customerID}`, updatedItem)
      .then((response) => {
        console.log(response);
        setStoreCustomer(updatedItems);
        setCustomerEditView(false);
        message.success("Customer updated successfully");
      })
      .catch((err) => {
        setCustomerEditView(false);
      });
  }
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  return (
    <div>
      <div className="">
        <div className=" w-full flex items-center justify-center">
          <Form
            onFinish={handleEdit}
            labelCol={{ span: 24 }}
            wrapperCol={{ span: 24 }}
            form={form}>
            <Form.Item
              name="fullName"
              label="Company Name/Full Name"
              rules={[
                {
                  required: true,
                  message: "Please enter Compay name/First Name",
                },
              ]}>
            <Input
              ref={inputRef}
              autoFocus={isInputFocused}
              onFocus={() => setIsInputFocused(false)}
              placeholder="Enter Compay name/First Name"
            />
            </Form.Item>
            {/* <Form.Item
              name="lastName"
              label="Last Name"
              >
              <Input type="text" placeholder="last name" />
            </Form.Item> */}

          
           

           
        <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
          <div className="w-full md:w-1/2  borer borer-purple-900">
             <Form.Item
              name="phoneNumber"
              label="Phone Number"
              rules={[
                {
                  required: true,
                  message: "Please enter phone number",
                },
              ]}>
              <Input type="text" placeholder="phone number" />
            </Form.Item>
          </div>
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item
              name="phoneNumbertwo"
              label="Phone Number two"
            >
              <Input type="text" placeholder="phone number two" />
            </Form.Item>
          </div>
        </div>
            
        {/* <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
          <div className="w-full md:w-1/2  borer borer-purple-900">
           
          </div>
          <div className="w-full md:w-1/2  borer borer-purple-900">
           
          </div>
        </div>
         */}
            
        <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item name="email" label="Email">
             <Input type="email" placeholder="email" />
            </Form.Item>
          </div>
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item name="tinNumber" label="Tin Number">
             <Input type="text" placeholder="Tin Number" />
            </Form.Item>
          </div>
        </div>
            
            <Form.Item className="flex items-center justify-center">
              <Button htmlType="submit" className="mr-5 mt-3">
                Submit
              </Button>
              <Button onClick={() => setCustomerEditView(false)}>Close</Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};
export default CustomerEdit;
