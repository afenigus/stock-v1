import React, { useEffect, useRef, useState } from "react";
// import Form from 'react-bootstrap/Form';
// import Button from 'react-bootstrap/Button';
import { Button, Form, Input, message } from "antd";
import api from "../../utils/api";
import { useForm } from "antd/es/form/Form";
import PhoneInput from "react-phone-number-input";
import OtpInput from "react-otp-input";
const Customer = ({
  setCustomerAddView,
  storeCustomer,
  setStoreCustomer,
  searchData,
}) => {
  const [form] = useForm();
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [phoneOne, setPhoneOne] = useState("");
  const [phoneTwo, setPhoneTwo] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState();
  const [errorPhone, setErrorPhone] = useState();
  const [style, setStyle] = useState("otpinput");

  useEffect(() => {
    if (error !== undefined && otp.length === 10) {
      //console.log(error, "error");

      setStyle("otpinputerror");
    } else {
      setStyle("otpinput");
    }
  }, [error, otp]);
  const handleFinish = (values) => {
    console.log(values, "values");
    const { companyNameFirstName, lastName, ...filteredData } = values;
    const fullName = companyNameFirstName + " " + lastName;
    const formattedData = {
      ...filteredData,
      fullName: fullName,
    };
    console.log(formattedData, "formatted data");
    api
      .post("customer", formattedData)
      .then((response) => {
        if (response.status === 201) {
          message.success("Customer Added Successfully!");
          setStoreCustomer([...storeCustomer, formattedData]);
          // setCustomerAddView(false);

          form.resetFields();
          searchData();

          setIsInputFocused(true);
        } else {
          message.error("An error occurred");
          setCustomerAddView(false);
        }
        console.log(response, "response from Customer view");
      })
      .catch((err) => {
        //setCustomerAddView(false);
      })
      .finally(() => {});
  };
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  return (
    <div className=" w-full flex items-center justify-center bordr bordr-red-900">
      <Form
        onFinish={handleFinish}
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        form={form}>
        <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item
              name="companyNameFirstName"
              label="Company Name/First Name"
              rules={[
                {
                  required: true,
                  message: "please enter Company Name/First Name",
                },
              ]}>
              <Input
                ref={inputRef}
                autoFocus={isInputFocused}
                onFocus={() => setIsInputFocused(false)}
                placeholder="Enter item name"
              />
            </Form.Item>
          </div>

          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item
              name="lastName"
              label=" Last Name"
              rules={[
                {
                  required: true,
                  message: "please enter Customer last name",
                },
              ]}>
              <Input type="text" placeholder="last name" />
            </Form.Item>
          </div>
        </div>

        <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item
              name="phoneNumber"
              label="Phone Number"
              rules={[
                {
                  required: true,
                  message: "please enter phone number",
                },
                {
                  min: 13,
                  message: "please enter a valid phone number",
                },
                {
                  max: 13,
                  message: "please enter a valid phone number",
                },
              ]}>
              <PhoneInput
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
              />
            </Form.Item>
          </div>

          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item name="phoneNumbertwo" label="Phone Number Two">
              <PhoneInput
                className="newp"
                placeholder="Enter phone number"
                value={phoneTwo}
                addInternationalOption={false}
                countries={["ET"]}
                defaultCountry="ET"
                // country="ET"
                // international
                initialValueFormat="national"
                limitMaxLength
                focusInputOnCountrySelection
                // initialValueFormat="national"
                onChange={(value) => setPhoneTwo(value)}
              />
            </Form.Item>
          </div>
        </div>

        <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item name="email" label="Email">
              <Input type="email" placeholder="email" />
            </Form.Item>
          </div>
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item name="tinNumber" label="Tin Number">
              <OtpInput
                value={otp}
                onChange={setOtp}
                numInputs={10}
                inputStyle={style}
                inputType="text"
                // shouldAutoFocus={true}
                renderSeparator={<span></span>}
                renderInput={(props) => <input {...props} />}
              />
            </Form.Item>
          </div>
        </div>

        <Form.Item className="flex items-center justify-center">
          <Button htmlType="submit" className="mr-5 mt-3">
            Submit
          </Button>
          <Button onClick={() => setCustomerAddView(false)}>Close</Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Customer;
