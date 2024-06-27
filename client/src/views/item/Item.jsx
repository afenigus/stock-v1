import React, { useEffect, useRef, useState } from "react";
import { Button, Form, Input, message } from "antd";
import api from "../../utils/api";
import { useForm } from "antd/es/form/Form";
const Item = ({ setItemAddView, storeItems, setStoreItems, searchData }) => {
  const [form] = useForm();
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const handleFinish = (values) => {
    console.log(values, "values");
    api
      .post("items", values)
      .then((response) => {
        if (response.status === 201) {
          message.success("Item added successfully!");
          setStoreItems([...storeItems, values]);
          // setItemAddView(false);

          form.resetFields();
          searchData();

          setIsInputFocused(true);
        } else {
          message.error("An error occurred");
        }
        console.log(response, "response from item view");
      })
      .catch((err) => {
        // setItemAddView(false);
      })
      .finally(() => {});
  };
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  return (
    <div className=" w-full flex items-center justify-center">
      <Form
        form={form}
        onFinish={handleFinish}
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}>
        <Form.Item
          name="name"
          label="Item Name"
          rules={[
            {
              required: true,
              message: "Please enter Item name",
            },
          ]}>
          <Input
            ref={inputRef}
            autoFocus={isInputFocused}
            onFocus={() => setIsInputFocused(false)}
            placeholder="Enter item name"
          />
        </Form.Item>
        <Form.Item name="make" label="Item Code">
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
          <Button onClick={() => setItemAddView(false)}>Close</Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Item;
