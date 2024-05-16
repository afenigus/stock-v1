import React, { useEffect, useRef, useState } from "react";
import { Button, DatePicker, Form, Input, message } from "antd";
import api from "../../utils/api";
import { useForm } from "antd/es/form/Form";
import dayjs from "dayjs";

const CreditEdit = ({
  creditID,
  setCreditEditView,
  storeCredit,
  setStoreCredit,
}) => {
  const [form] = useForm();
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const fetchItem = async () => {
    const response = await api.get(`credit/${creditID}`);
    // const itemInfo = await api.get(`items/${response.data.data.ItemId}`);
    // const customerInfo = await api.get(`customer/${response.data.data.CustomerId}`);
    // console.log(customerInfo.data.data, "customer info");
    // console.log(itemInfo.data.data, "item info");
    console.log(response.data);
    form.setFieldsValue({
      firstName:response.data.data.Customer.fullName,
      name: response.data.data.Item.name + " " + response.data.data.Item.model,
      sellerName: response.data.data.sellerName,
      quantity: response.data.data.quantity, 
      unitPrice: response.data.data.unitPrice,
      fsNumber: response.data.data.fsNumber,
      referenceNumber: response.data.data.referenceNumber,
       date: dayjs(response.data.data.date),
    });
  }
   const dateFormat = "DD/MM/YYYY";
  useEffect(() => {
    fetchItem();
  }, [creditID]);
  const handleEdit = (values) => {
    const updatedItem = { ...values, id: creditID, date: dayjs(values.date).format("YYYY-MM-DD")};
    const formattedItem = {
      id: updatedItem.id,
      firstName:updatedItem.firstName,
      name: updatedItem.name,
      sellerName: updatedItem.sellerName,
      quantity: updatedItem.quantity,
      unitPrice: updatedItem.unitPrice,
      fsNumber: updatedItem.fsNumber,
      referenceNumber: updatedItem.referenceNumber,
       date: dayjs(updatedItem.date).format("YYYY-MM-DD"),
    };
    console.log(formattedItem, "formatted^^^^^^^^^^^^^^^^ item");
    const updatedItems = storeCredit.map((credit) =>
      credit.id === formattedItem.id ? formattedItem : credit
    );
    console.log(updatedItems, "updatesitems");
    api.patch(`credit/${creditID}`, formattedItem).then((response) => {
      console.log(response);
      setStoreCredit(updatedItems);
      setCreditEditView(false);
      message.success("Credit updated successfully");
    }).catch(err=>{
      setCreditEditView(false);

  })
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
            form={form}
            className="w-full">
            <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
              <div className="w-full md:w-1/2  borer borer-purple-900">
                 <Form.Item
                    name="date"
                    label="Date"
                    rules={[
                      {
                        required: true,
                        message: "please enter Credit Date",
                      },
                    ]}>
                  <DatePicker format={dateFormat}
                    className="w-full"
                    placeholder="Date"/>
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
                      placeholder="Reference Number" /> 
                    </Form.Item>
              </div>
            </div>
            <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
              <div className="w-full md:w-1/2  borer borer-purple-900">
                   <Form.Item
                      name="firstName"
                      label="Crediter Name"
                      >
                      <Input disabled placeholder="Dropdown Crediter name" />
                      </Form.Item>
              </div>
              <div className="w-full md:w-1/2  borer borer-purple-900">
                  <Form.Item
                      name="name"
                      label="Item Name"
                      >
                      <Input disabled placeholder="Select item name" />
                    </Form.Item>
              </div>
            </div>
            
            <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
              <div className="w-full md:w-1/2  borer borer-purple-900">
                    <Form.Item
                      name="quantity"
                      label="Quantity"
                      rules={[
                        {
                          required: true,
                          message: "please enter Quantity",
                        },
                      ]}>
                      <Input type="number" placeholder="Enter Quantity" />
                    </Form.Item>
              </div>
              <div className="w-full md:w-1/2  borer borer-purple-900">
                     <Form.Item
                        name="unitPrice"
                        label="Unit Price"
                        rules={[
                          {
                            required: true,
                            message: "please enter Unit Price",
                          },
                        ]}>
                        <Input type="text" placeholder="Unit Price" />
                      </Form.Item>
              </div>
            </div>
            <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
              <div className="w-full md:w-1/2  borer borer-purple-900">
                      <Form.Item
                        name="sellerName"
                        label="Seller Name"
                        rules={[
                          {
                            required: true,
                            message: "please enter seller Name",
                          },
                        ]}>
                        <Input type="text" placeholder="seller Name" />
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
            <Form.Item className="flex items-center justify-center">
              <Button htmlType="submit" className="mr-5">
                Submit
              </Button>
              <Button onClick={() => setCreditEditView(false)}>Close</Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  )
}

export default CreditEdit
