import React, { useState } from "react";
import { useDispatch } from "react-redux";
// import api from "../../api/api";
import { Form, Input, Tooltip, Typography, message } from "antd";
// import { login } from "../../redux/auth/authSlice";
import { ClipLoader } from "react-spinners";
import { Link, useNavigate } from "react-router-dom";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
// import GMCLogo from "../../assets/GMCLogo.svg";
import Button from "../../components/common/Button";
import { registerAsync } from "../../redux/reducers/authReducer";

const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // console.log("ppppppppppp");
  const loginHandler = async (values) => {
    setIsLoading(true);
    console.log(values, "dawd");
    // Dispatch registerAsync action with values
    dispatch(registerAsync(values))
      .then((action) => {
        if (registerAsync.fulfilled.match(action)) {
          message.success("Registration successful!", 2);
          navigate("/login");
          // setUserLogin({ email: "", password: "" });
          setIsLoading(false);

          form.resetFields();
        } else if (registerAsync.rejected.match(action)) {
          const errorPayload = action.payload;
          if (
            errorPayload === "A custom error message that indicates conflict"
          ) {
            // message.error("Invalid credentials.");
            setIsLoading(false);
          } else {
            // message.error("Invalid credentials.");
            setIsLoading(false);
          }
        }
      })
      .catch((error) => {
        message.error("Login failed.");
      });
  };
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  return (
    <div className="flex flex-col h-screen justify-center items-center relative">
      <Form
        className="p-8"
        name="Login form"
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        onFinish={loginHandler}
        form={form}>
        <h1 className="text-3xl font-bold text-center pb-10">Sign up</h1>
        {/* <div className="flex justify-center">
          <p> Already have an account ?</p>
          <Link
            to="/login"
            className="text-right underline text-blue-600 pb-4 hover:cursor-pointer">
            Click here
          </Link>
        </div> */}
        <Form.Item
          name="userName"
          label="Name"
          rules={[{ required: true, message: "Please enter your name!" }]}>
          <Input placeholder="Enter Name" />
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Please enter your email!" },
            { type: "email", message: "Please enter a valid email address!" },
          ]}>
          <Input type="email" placeholder="Enter Email" />
        </Form.Item>
        <Form.Item
          name="phoneNumber"
          label="Phone"
          rules={[
            { required: true, message: "Please enter your phone number!" },
          ]}>
          <Input placeholder="Enter Phone" />
        </Form.Item>
        <Form.Item
          name="password"
          label="Password"
          rules={[{ required: true, message: "Please enter your password!" }]}>
          <Input.Password placeholder="Enter Password" />
        </Form.Item>

        <Form.Item className="">
          <Button
            style="bg-[#6495ED] rounded w-full px-4 py-2 text-white mt-4"
            text={
              <>
                {isLoading ? (
                  <ClipLoader
                    color="#FFFFF"
                    loading={isLoading}
                    //  cssOverride={override}
                    className=" rounded-full"
                    size={20}
                    aria-label="Loading Spinner"
                    data-testid="loader"
                  />
                ) : (
                  <p>Submit</p>
                )}
              </>
            }
            type="submit"
          />
        </Form.Item>
        <Typography.Paragraph>
          If you have an account,
          <Link
            to="/"
            className="btn btn-default border w-100 bg-secondary rounded-0 text-decoration-none">
            Login
          </Link>
        </Typography.Paragraph>
      </Form>
    </div>
  );
};

export default SignUp;
