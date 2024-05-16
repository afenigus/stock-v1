import React, { useEffect, useRef, useState } from "react";
import { Button, DatePicker, Empty, Form, Input, Select, message } from "antd";
import api from "../../utils/api";
import { useForm } from "antd/es/form/Form";
import dayjs from "dayjs";
import moment from "moment";
import numeral from "numeral";
const { Option } = Select;
const Purchase = ({
  setPurchaseAddView,
  storePurchase,
  setStorePurchase,
  searchData,
}) => {
  const [items, setItems] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [focusedSelect, setFocusedSelect] = useState(false);
  const [focusedSelectSupplier, setFocusedSelectSupplier] = useState(false);
  const [purchaseID, setPurchaseID] = useState();
  const [searchText, setSearchText] = useState("");
  const [searchTextSupplier, setSearchTextSupplier] = useState("");
  const [selectedItem, setSelectedItem] = useState("");
  const [selectedSupplier, setSelectedSupplier] = useState("");
  const [form] = useForm();
  const inputRef = useRef();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [price, setPrice] = useState(0);
  const dateFormat = "DD/MM/YYYY";
  const priceInput = Number(Form.useWatch("unitPrice", form)) || 0;
  useEffect(() => {
    setPrice(priceInput);
  }, [priceInput]);
  async function searchitems() {
    try {
      const items = await api.get(
        `items?page=${1}&limit=${10}&searchText=${searchText}`
      );
      console.log(items, "search result for items");
      setItems(items.data.data);
    } catch (error) {}
  }
  async function searchsuppliers() {
    try {
      const suppliers = await api.get(
        `supplier?page=${1}&limit=${10}&searchText=${searchTextSupplier}`
      );
      console.log(suppliers, "search result for suppliers");
      setSuppliers(suppliers.data.data);
    } catch (error) {}
  }
  const handleFinish = (values) => {
    console.log(values, "values");
    const { name, firstName, purchaseDate, ...filteredValues } = values;
    const itemInfo = JSON.parse(name);
    const supplierInfo = JSON.parse(firstName);
    const Purchases = {
      ...filteredValues,
      date: dayjs(purchaseDate).format("YYYY-MM-DD"),
      ItemId: itemInfo.id,
      SupplierId: supplierInfo.id,
    };
    console.log(Purchases, "Purchases======");

    // formatting the data for teh purchase list live update
    const formattedValues = {
      firstName: supplierInfo.firstName,
      Item: itemInfo,
      quantity: filteredValues.quantity,
      unitPrice: filteredValues.unitPrice,
      referenceNumber: filteredValues.referenceNumber,
      date: dayjs(values.date).format("YYYY-MM-DD"),
    };
    console.log(formattedValues, "formatte values");
    api
      .post("purchase", Purchases)
      .then((response) => {
        if (response.status === 201) {
          message.success("Purchase Added Successfully!");
          setStorePurchase([...storePurchase, formattedValues]);
          // setPurchaseAddView(false);
          setSelectedItem("");
          setSelectedSupplier("");
          form.resetFields();

          searchData();
          setIsInputFocused(true);
        } else {
          message.error("An error occurred");
        }
        console.log(response, "response from Purchase view");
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
    if (focusedSelectSupplier) {
      const delayTimer = setTimeout(() => {
        // dispatch(updateitemListState({ page: 1, limit: 50, searchText: "" }));
        searchsuppliers();
        // setFocusedSelect(false);
      }, 300);

      return () => {
        clearTimeout(delayTimer);
      };
    } else {
      setSuppliers([]);
    }
  }, [focusedSelectSupplier]);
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
      console.log(purchaseID);
    }
  }, [selectedItem]);
  useEffect(() => {
    if (selectedSupplier) {
      console.log(selectedSupplier, "supplier");
      form.setFieldValue("ItemId", selectedSupplier.id);
      console.log(purchaseID);
    }
  }, [selectedSupplier]);
  const onChange = (value, option) => {
    console.log(value, "value***********************");
    const item = JSON.parse(value);
    setSelectedItem(item);
  };
  const onChangeSupplier = (value, option) => {
    console.log(value, "value***********************");
    const supplier = JSON.parse(value);
    setSelectedItem(supplier);
  };
  const onSearch = (value) => {
    console.log("search:", value);
    setSearchText(value);
  };
  const onSearchSupplier = (value) => {
    console.log("search:", value);
    setSearchTextSupplier(value);
  }
  return (
   <div className=" w-full flex items-center justify-center">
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
          <div className="w-full md:w-1/2  borer borer-purple-900">
            <Form.Item
              name="date"
              label="Date"
              initialValue={moment()}
              rules={[
                {
                  required: true,
                  message: "please enter Purchase Date",
                },
              ]}>
              <DatePicker
                className="w-full"
                // ={}
                format={dateFormat}
                // defaultValue={dayjs().format()}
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
                  message: "please enter Reference Number",
                },
              ]}>
              <Input
                ref={inputRef}
                autoFocus={isInputFocused}
                onFocus={() => setIsInputFocused(false)}
                placeholder="Enter Reference Number"
              />
            </Form.Item>
          </div>
        </div>
       <Form.Item
              name="firstName"
              label="Supplier Name"
              rules={[
                {
                  required: true,
                  message: "Please select one Supplier name",
                },
              ]}>
              <Select
                // mode="multiple"
                showSearch
                // onSelect={handleSelect}
                optionFilterProp="children"
                onSearch={onSearchSupplier}
                // filterOption={filterOption}
                placeholder="Dropdown Supplier"
                onClick={() => {
                  setFocusedSelectSupplier(true);
                }}
                notFoundContent={<NoContentFounditem />}
                onChange={onChangeSupplier}>
                {suppliers?.map((supplier) => {
                  console.log("ppppp", supplier);
                  return (
                    <Option key={supplier.id} value={JSON.stringify(supplier)}>
                      {supplier.firstName + " " + supplier.lastName}
                    </Option>
                  );
                })}
              </Select>
            </Form.Item>
         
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
                placeholder="Dropdown item"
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
              {/* <Input placeholder="Dropdown item name" /> */}
            </Form.Item>
         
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
              <Input type="text" placeholder="Quantity" />
            </Form.Item>
          </div>
          <div className="w-full md:w-1/2 flex flex-col  borer borer-purple-900">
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
            {/* <p className="ml-2">
              Unit price: {numeral(price).format("0,0.00")}
            </p> */}
          </div>
        </div>

        <Form.Item className="flex items-center justify-center">
          <Button htmlType="submit" className="mr-5">
            Submit
          </Button>
          <Button onClick={() => setPurchaseAddView(false)}>Close</Button>
        </Form.Item>
      </Form>
    </div>
  )
}
export default Purchase;
