import { Button, Form, Input, message } from "antd";
import api from "../../utils/api";
import { useForm } from "antd/es/form/Form";
import { useEffect, useRef, useState } from "react";
import PhoneInput from "react-phone-number-input";

const Supplier = ({
  setSupplierAddView,
  storeSupplier,
  setStoreSupplier,
  searchData,
}) => {
  const [form] = useForm();
  const inputRef = useRef();
  const [phoneOne, setPhoneOne] = useState("");

  const [isInputFocused, setIsInputFocused] = useState(false);
  const handleFinish = (values) => {
    console.log(values, "values");
    api
      .post("supplier", values)
      .then((response) => {
        if (response.status === 201) {
          message.success("Supplier added successfully!");
          setStoreSupplier([...storeSupplier, values]);
          // setSupplierAddView(false);
          form.resetFields();

          searchData();
          setIsInputFocused(true);
        } else {
          message.error("An error occurred");
        }

        console.log(response, "response from supplier view");
      })
      .catch((err) => {
        // setSupplierAddView(false);
      })
      .finally(() => {});
  };
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  return (
    <div className=" w-full flex items-center justify-center">
      <Form
        onFinish={handleFinish}
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        form={form}>
        <Form.Item
          name="firstName"
          label="Supplier Name"
          rules={[
            {
              required: true,
              message: "please enter supplier name",
            },
          ]}>
          <Input
            ref={inputRef}
            autoFocus={isInputFocused}
            onFocus={() => setIsInputFocused(false)}
            placeholder="Enter supplier name"
          />
        </Form.Item>
        <Form.Item
          name="lastName"
          label="Last Name"
          rules={[
            {
              required: true,
              message: "please enter supplier name",
            },
          ]}>
          <Input type="text" placeholder="name" />
        </Form.Item>

        <Form.Item
          name="phoneNumber"
          label="Phone Number"
          rules={[
            {
              required: true,
              message: "please enter phone number",
            },
            {
              min: 10,
              message: "please enter a valid phone number",
            },
            {
              max: 13,
              message: "please enter a valid phone number",
            },
          ]}>
          <Input placeholder="Enter phone number"/>
          {/* <PhoneInput
            placeholder="Enter phone number"
            value={phoneOne}
            countries={["ET"]}
            addInternationalOption={false}
            defaultCountry="ET"
            className="newp"
            // style={{ backgroundColor: "red" }}
            // country="ET"
            // international
            initialValueFormat="national"
            limitMaxLength
            focusInputOnCountrySelection
            // initialValueFormat="national"
            onChange={(value) => setPhoneOne(value)}
          /> */}
        </Form.Item>
        <Form.Item name="email" label="Email">
          <Input type="email" placeholder="email" />
        </Form.Item>
        <Form.Item className="flex items-center justify-center">
          <Button htmlType="submit" className="mr-5 mt-3">
            Submit
          </Button>
          <Button onClick={() => setSupplierAddView(false)}>Close</Button>
        </Form.Item>
      </Form>
    </div>
  );
};
export default Supplier;
