import React, { useEffect, useRef, useState } from "react";
import api from "../../utils/api";
import { useForm } from "antd/es/form/Form";
import { Button, Form, Input, message } from "antd";

const ItemEdit = ({ itemID, setItemEditView, storeItems, setStoreItems }) => {
  const [item, setItem] = useState();
  const [form] = useForm();
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const fetchItem = async () => {
    const response = await api.get(`/items/${itemID}`);
    form.setFieldsValue(response.data.data);
  };
  useEffect(() => {
    fetchItem();
  }, [itemID]);
  const handleEdit = (values) => {
    const updatedItem = { id: itemID, ...values };
    //   console.log(updatedItem);
    const updatedItems = storeItems.map((item) =>
      item.id === updatedItem.id ? updatedItem : item
    );

    api.patch(`items/${itemID}`, updatedItem).then((response) => {
      console.log(response);

      setStoreItems(updatedItems);
      setItemEditView(false);
      message.success("Item updated successfully");
    });
  };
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
              name="name"
              label="Item Name"
              rules={[
                {
                  required: true,
                  message: "Please enter a item name",
                },
              ]}>
            <Input   
              ref={inputRef}
              autoFocus={isInputFocused}
              onFocus={() => setIsInputFocused(false)}
              placeholder="Enter item name"
            />
            </Form.Item>
            <Form.Item
              name="make"
              label="Item Code"
             >
              <Input type="text" placeholder="item code" />
            </Form.Item>

            <Form.Item
              name="model"
              label="Model"
              rules={[
                {
                  required: true,
                  message: "please enter model",
                },
              ]}>
              <Input type="text" placeholder="model" />
            </Form.Item>
            <Form.Item
              name="uom"
              label="UOM"
              rules={[
                {
                  required: true,
                  message: "please enter UOM",
                },
              ]}>
              <Input type="text" placeholder="UOM" />
            </Form.Item>
            <Form.Item className="flex items-center justify-center">
              <Button htmlType="submit" className="mr-5 mt-3">
                Submit
              </Button>
              <Button onClick={() => setItemEditView(false)}>Close</Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default ItemEdit;
