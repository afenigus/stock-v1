import React, { useEffect, useRef, useState } from "react";
import { Button, DatePicker, Empty, Form, Input, Select, message } from "antd";
import api from "../../utils/api";
import { useForm } from "antd/es/form/Form";
import dayjs from "dayjs";
import moment from "moment";
import numeral from "numeral";

const { Option } = Select;
const Credit = ({
  setCreditAddView,
  storeCredit,
  setStoreCredit,
  searchData,
}) => {
  const [items, setItems] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [focusedSelect, setFocusedSelect] = useState(false);
  const [focusedSelectCustomer, setFocusedSelectCustomer] = useState(false);
  const [creditID, setCreditID] = useState();
  const [searchText, setSearchText] = useState("");
  const [searchTextCustomer, setSearchTextCustomer] = useState("");
  const [selectedItem, setSelectedItem] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [form] = useForm();
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const dateFormat = "DD/MM/YYYY";
  async function searchitems() {
    try {
      const items = await api.get(
        `items?page=${1}&limit=${10}&searchText=${searchText}`
      );
      // console.log(items.data.data, "search result for items");
      const purchasedItems = items.data.data
        .filter((data) => data.quantity > 0)
        .map((data) => data);
      console.log(purchasedItems, "search");
      setItems(purchasedItems);
    } catch (error) {}
  }
  async function searchcustomers() {
    try {
      const customers = await api.get(
        `customer?page=${1}&limit=${10}&searchText=${searchTextCustomer}`
      );
      console.log(customers, "search result for customers");
      setCustomers(customers.data.data);
    } catch (error) {}
  }
  const handleFinish = (values) => {
    console.log(values, "values");
    const { name, firstName, creaditDate, ...filteredValues } = values;
    const itemInfo = JSON.parse(name);
    const customerInfo = JSON.parse(firstName);
    const Credits = {
      ...filteredValues,
      date: dayjs(creaditDate).format("YYYY-MM-DD"),
      ItemId: itemInfo.id,
      CustomerId: customerInfo.id,
      referenceNumber: "CR-" + values.referenceNumber,
    };
    console.log(Credits, "Credits======");

    // formatting the data for teh purchase list live update
    const formattedValues = {
      firstName: customerInfo.firstName,
      Item: itemInfo,
      quantity: filteredValues.quantity,
      unitPrice: filteredValues.unitPrice,
       sellerName:filteredValues.sellerName,
      fsNumber: filteredValues.fsNumber,
      referenceNumber: filteredValues.referenceNumber,
      date: dayjs(values.date).format("YYYY-MM-DD"),
    };
    console.log(formattedValues, "formatte values");
    api
      .post("Credit", Credits)
      .then((response) => {
        if (response.status === 201) {
          message.success("Crediter Added Successfully!");
          setStoreCredit([...storeCredit, formattedValues]);
          // setCreditAddView(false);
          form.resetFields();
          setSelectedItem("");

          searchData();
          setIsInputFocused(true);
        } else {
          message.error("An error occurred");
        }
        console.log(response, "response from Credit view");
      })
      .finally(() => {});
  };
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  useEffect(() => {
    if (focusedSelect) {
      const delayTimer = setTimeout(() => {
        // dispatch(updateitemListState({ page: 1, limit: 50, searchText: "" }));
        searchitems();
        // setFocusedSelect(false);
      }, 300);

      return () => {
        clearTimeout(delayTimer);
      };
    } else {
      setItems([]);
    }
  }, [focusedSelect]);
  useEffect(() => {
    if (focusedSelectCustomer) {
      const delayTimer = setTimeout(() => {
        // dispatch(updateitemListState({ page: 1, limit: 50, searchText: "" }));
        searchcustomers();
        // setFocusedSelect(false);
      }, 300);

      return () => {
        clearTimeout(delayTimer);
      };
    } else {
      setCustomers([]);
    }
  }, [focusedSelectCustomer]);
  const NoContentFounditem = () => (
    <div className="p-5">
      {" "}
      <Empty
        className=" boder-red-900 flex flex-col items-center"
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
    if (selectedItem) {
      console.log(selectedItem, "item");
      form.setFieldValue("ItemId", selectedItem.id);
      console.log(creditID);
    }
  }, [selectedItem]);
  useEffect(() => {
    if (selectedCustomer) {
      console.log(selectedCustomer, "customer");
      form.setFieldValue("ItemId", selectedCustomer.id);
      console.log(creditID);
    }
  }, [selectedCustomer]);
  const onChange = (value, option) => {
    console.log(value, "value***********************");
    const item = JSON.parse(value);
    setSelectedItem(item);
  };
  const onChangeCustomer = (value, option) => {
    console.log(value, "value***********************");
    const customer = JSON.parse(value);
    setSelectedItem(customer);
  };
  const onSearch = (value) => {
    console.log("search:", value);
    setSearchText(value);
  };
  const onSearchCustomer = (value) => {
    console.log("search:", value);
    setSearchTextCustomer(value);
  }
  return (
    <div className=" w-full flex flex-wrap items-center justify-center">
      <Form
        onFinish={handleFinish}
        form={form}
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        className="w-full">
        <Form.Item
          name="ItemId"
          required={[
            {
              required: true,
              message: "Please enter item",
            },
          ]}
          label="ItemId"
          className="mr-8 hidden">
          <Input />
        </Form.Item>
        <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
          <div className="w-full md:w-1/3  borer borer-purple-900">
            <Form.Item
              name="cashDate"
              label="Date"
              initialValue={moment()}
              rules={[
                {
                  required: true,
                  message: "please enter Date",
                },
              ]}>
              <DatePicker
                className="w-full"
                // ={}
                format={dateFormat}
                // defaultValue={dayjs().format()}
                placeholder="Cash Date"
              />
            </Form.Item>
          </div>
          <div className="w-full md:w-1/3 borer borer-green-900">
            <Form.Item
              name="referenceNumber"
              label="Reference Number"
              rules={[
                {
                  required: true,
                  message: "please enter Reference Number",
                },
              ]}>
              <div className="flex items-center">
                <Input
                  ref={inputRef}
                  autoFocus={isInputFocused}
                  onFocus={() => setIsInputFocused(false)}
                  placeholder="Reference Number"
                />
              </div>
            </Form.Item>
          </div>
          {/* <div className="w-full md:w-1/3 borer borer-green-900"> */}
          <div className="w-full md:w-1/3  borer borer-purple-900">
            <Form.Item name="fsNumber" label="F.S. Number">
              <Input type="text" placeholder="f.s. number" />
            </Form.Item>
          </div>
          {/* </div> */}
        </div>
        <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item
              name="firstName"
              label="Customer Name"
              rules={[
                {
                  required: true,
                  message: "Please select one Customer Name",
                },
              ]}>
              <Select
                // mode="multiple"
                showSearch
                // onSelect={handleSelect}
                optionFilterProp="children"
                onSearch={onSearchCustomer}
                // filterOption={filterOption}
                placeholder="Dropdown customer"
                onClick={() => {
                  setFocusedSelectCustomer(true);
                }}
                notFoundContent={<NoContentFounditem />}
                onChange={onChangeCustomer}>
                {customers?.map((customer) => (
                  <Option key={customer.id} value={JSON.stringify(customer)}>
                    {customer.fullName}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </div>
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item
              name="name"
              label="Item Name "
              // className="mr-8"
              rules={[
                {
                  required: true,
                  message: "Please select one item",
                },
              ]}>
              <Select
                // mode="multiple"
                showSearch
                // onSelect={handleSelect}
                optionFilterProp="children"
                onSearch={onSearch}
                // filterOption={filterOption}
                placeholder="Dropdown item name"
                onClick={() => {
                  setFocusedSelect(true);
                }}
                notFoundContent={<NoContentFounditem />}
                onChange={onChange}>
                {items?.map((item) => (
                  <Option key={item.id} value={JSON.stringify(item)}>
                    {item.name + "/" + item.model}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </div>
        </div>

        <div className="flex flex-row justify-between items-center">
          <p className="pl-4">
            Remaining qunatity:{numeral(selectedItem?.quantity).format("0,")}
          </p>
          <p className="pr-4">
            avg price:{" "}
            {numeral(
              Number(selectedItem?.totalPrice) /
                Number(selectedItem?.totalQuantity)
            ).format("0,0.00")}
          </p>
        </div>

        <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900">
          <div className="w-full md:w-1/3  borer borer-purple-900">
            <Form.Item
              name="quantity"
              label="Quantity"
              rules={[
                {
                  required: true,
                  message: "please enter Quantity",
                },
              ]}>
              <Input type="text" placeholder="Quantity" />
            </Form.Item>
          </div>
          <div className="w-full md:w-1/3  borer borer-purple-900">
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
          <div className="w-full md:w-1/3  borer borer-purple-900">
            <Form.Item
              name="sellerName"
              label="Seller Name"
              rules={[
                {
                  required: true,
                  message: "please enter seller Name",
                },
              ]}>
              <Select
                showSearch
                optionFilterProp="children"
                placeholder="Dropdown name">
                <Option key={"Diakon Mamaru"} value={"Diakon Mamaru"}>
                  {"Diakon Mamaru"}
                </Option>

                <Option key={"Fitsum Kebede"} value={"Fitsum Kebede"}>
                  {"Fitsum Kebede"}
                </Option>
                <Option key={"Betelhem Derissa"} value={"Betelhem Derissa"}>
                  {"Betelhem Derissa"}
                </Option>
              </Select>
            </Form.Item>
          </div>
        </div>
        {/* <div className="flex flex-wrap w-full boder-2 boder-red-700 justify-center borer borer-red-900"></div> */}
        <Form.Item className="flex items-center justify-center">
          <Button htmlType="submit" className="mr-5">
            Submit
          </Button>
          <Button onClick={() => setCreditAddView(false)}>Close</Button>
        </Form.Item>
      </Form>
    </div>
  )
}
export default Credit;
