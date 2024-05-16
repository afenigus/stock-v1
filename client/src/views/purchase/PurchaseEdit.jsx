import React, { useEffect, useRef, useState } from "react";
import { Button, DatePicker, Form, Input, message } from "antd";
import api from "../../utils/api";
import { useForm } from "antd/es/form/Form";
import dayjs from "dayjs";

const PurchaseEdit = ({
  purchaseID,
  setPurchaseEditView,
  storePurchase,
  setStorePurchase,
}) => {
  const [form] = useForm();
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const fetchItem = async () => {
    const response = await api.get(`purchase/${purchaseID}`);
    // const itemInfo = await api.get(`items/${response.data.data.ItemId}`);
    // const supplierInfo = await api.get(`supplier/${response.data.data.SupplierId}`);
    // console.log(supplierInfo.data.data, "supplier info");
    // console.log(itemInfo.data.data, "item info");
    console.log(response.data);
    form.setFieldsValue({
      firstName:
        response.data.data.Supplier.firstName +
        " " +
        response.data.data.Supplier.lastName,
      name: response.data.data.Item.name + " " + response.data.data.Item.model,
      quantity: response.data.data.quantity,
      unitPrice: response.data.data.unitPrice,
      referenceNumber: response.data.data.referenceNumber,
      date: dayjs(response.data.data.date),
    });
  };
  const dateFormat = "DD/MM/YYYY";
  useEffect(() => {
    fetchItem();
  }, [purchaseID]);
  const handleEdit = (values) => {
    const updatedItem = {
      ...values,
      id: purchaseID,
      date: dayjs(values.date).format("YYYY-MM-DD"),
    };
    const formattedItem = {
      id: updatedItem.id,
      firstName: updatedItem.firstName,
      lastName: updatedItem.lastName,
      name: updatedItem.name,
      quantity: updatedItem.quantity,
      unitPrice: updatedItem.unitPrice,
      referenceNumber: updatedItem.referenceNumber,
      date: dayjs(updatedItem.date).format("YYYY-MM-DD"),
    };
    console.log(formattedItem, "formatted^^^^^^^^^^^^^^^^ item");
    const updatedItems = storePurchase.map((purchase) =>
      purchase.id === formattedItem.id ? formattedItem : purchase
    );
    console.log(updatedItems, "updatesitems");
    api.patch(`purchase/${purchaseID}`, formattedItem).then((response) => {
      console.log(response);

      setStorePurchase(updatedItems);
      setPurchaseEditView(false);
      message.success("Purchase updated successfully");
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
                        message: "please enter Purchase Date",
                      },
                    ]}>
                  <DatePicker format={dateFormat}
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
                        placeholder="Reference-Number" 
                        ref={inputRef}
                        autoFocus={isInputFocused}
                        onFocus={() => setIsInputFocused(false)}/>
                    </Form.Item>
              </div>
            </div>
            <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
              <div className="w-full md:w-1/2  borer borer-purple-900">
                   <Form.Item
                      name="firstName"
                      label="Supplier Name"
                      >
                      <Input disabled placeholder="Dropdown Supplier name" />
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
            <Form.Item className="flex items-center justify-center">
              <Button htmlType="submit" className="mr-5">
                Submit
              </Button>
              <Button onClick={() => setPurchaseEditView(false)}>Close</Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default PurchaseEdit;
