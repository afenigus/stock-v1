import { Button, Divider, Dropdown, Modal, Result, Table, message } from "antd";
import { useEffect, useState } from "react";
import {
  DownOutlined,
  EditOutlined,
  PrinterOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
// import ItemEdit from './ItemEdit';
import api from "../../utils/api";
import Customer from "./Customer";
import CustomerEdit from "./CustomerEdit";
import CustomerTemplates from "../../components/doctemplates/CustomerTemplate";
import numeral from "numeral";
const items = [
  {
    key: "edit",
    label: "Edit",
    icon: <EditOutlined className="text-blue-500" />,
  },
  // {
  //   key: "print",
  //   label: "Print",
  //   icon: <PrinterOutlined />,
  // },
  {
    key: "delete",
    label: "Delete",
    icon: <DeleteOutlined className="text-red-400" />,
  },
];
const CustomerList = () => {
  const [customerAddView, setCustomerAddView] = useState(false);
  const [customerEditView, setCustomerEditView] = useState(false);
  const [customerDeleteView, setCustomerDeleteView] = useState(false);
  const [customerID, setCustomerID] = useState();
  const [customerDeleteID, setCustomerDeleteID] = useState();
  const [storeCustomer, setStoreCustomer] = useState([]);
  const role = localStorage.getItem("role");

  const searchData = () => {
    api.get("Customer").then((response) => {
      // console.log(response.data.data)
      setStoreCustomer(response.data.data);
    });
  };
  useEffect(() => {
    searchData();
  }, []);
  const onClick = ({ key }, record) => {
    if (key == "edit") {
      console.log(key);
      setCustomerID(record.id);
      console.log(record.id);
      setCustomerEditView(true);
    } else if (key === "delete") {
      console.log(key);

      console.log("inside delete key");
      setCustomerDeleteView(true);
      setCustomerDeleteID(record.id);
    }
  };
  const columns = [
    {
      title: "#",
      dataIndex: "#",
      key: "#",
      render: (text, record, index) => index + 1,
    },
    {
      title: "Customer Name",
      dataIndex: "fullName",
      key: "CustomerName",
      // render: (_, record) => record.fullName.split(" ")[0],
    },
    // {
    //   title: "Last Name",
    //   dataIndex: "lastName",
    //   key: "LastNamesa",
    //   render: (_, record) => record.fullName.split(" ")[1],
    // },
    {
      title: "Phn_No",
      dataIndex: "phoneNumber",
      key: "PhoneNumb",
    },
    {
      title: "Phn_No_Two",
      dataIndex: "phoneNumbertwo",
      key: "PhoneNumbtwo",
    },
    {
      title: "Tin_No",
      dataIndex: "tinNumber",
      key: "Tin Numbers",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email1",
    },
    {
      title: "Credit Amount",
      dataIndex: "remainingAmount",
      key: "remainingAmount",
      render: (_, record) => {
        return (
          <p>
            {numeral(
              record.remainingAmount != "NaN" ? record.remainingAmount : 0
            ).format("0,0.00")}
          </p>
        );
      },
    },
    {
      render: (_, record) =>
        role === "admin" && (
          <Dropdown
            menu={{
              items,
              onClick: (value) => onClick(value, record),
            }}>
            <button className="bg-[#f0f0f0] py-2 px-4 flex items-center justify-center border border-gray-200 rounded ">
              Action <DownOutlined width={10} className="ml-1 text-[0.65rem]" />
            </button>
          </Dropdown>
        ),
    },
  ];
  const handleDelete = async (id) => {
    try {
      console.log(id, "delete record id");
      api
        .delete(`Customer/${id}`)
        .then(() => {
          setCustomerDeleteView(false);
          const newCustomer = storeCustomer
            .filter((customer) => customer.id !== id)
            .map((customer) => customer);
          setStoreCustomer(newCustomer);
          message.success("Customer deleted successfully");
          searchData();
        })
        .catch((err) => {
          message.error("You can't delete this Item!");
          setCustomerDeleteView(false);
          console.log(err);
        });
    } catch (err) {}
  };
  const handleExport = (data) => {
    message.success("Data exported successfully");
    console.log(data, "print data");
    CustomerTemplates(data);
  };
  return (
    <div className="">
      <h1 className="text-[1.3rem] flex justify-center">
        This is customer table list
      </h1>
      <Divider className="p-1 m-1" />
      {customerAddView && (
        <Modal
          title="Add Customer"
          footer={null}
          open={customerAddView}
          width={800}
          onCancel={() => setCustomerAddView(false)}>
          <Customer
            storeCustomer={storeCustomer}
            setStoreCustomer={setStoreCustomer}
            setCustomerAddView={setCustomerAddView}
            searchData={searchData}
          />
        </Modal>
      )}
      {customerEditView && (
        <Modal
          title="Edit Customer"
          footer={null}
          open={customerEditView}
          onCancel={() => setCustomerEditView(false)}>
          <CustomerEdit
            storeCustomer={storeCustomer}
            setStoreCustomer={setStoreCustomer}
            customerID={customerID}
            setCustomerEditView={setCustomerEditView}
          />
        </Modal>
      )}
      {customerDeleteView && (
        <Modal
          open={customerDeleteView}
          title="Delete Customer"
          onCancel={() => {
            setCustomerDeleteView(false);
          }}
          footer={null}>
          <Result
            status="warning"
            title="Are you sure you want to delete this customer?"
            extra={
              <div className="w-full  bordr bordr-red-900">
                <button
                  className="px-4 mr-8  py-2 border border-[#DC3545] 
            text-white bg-[#DC3545] rounded"
                  onClick={() => handleDelete(customerDeleteID)}
                  type="primary">
                  Delete
                </button>
                <button
                  className="border px-4  py-2 rounded border-[#1D9BF0] bg-white text-[#1D9BF0]"
                  onClick={() => {
                    setCustomerDeleteView(false);
                  }}
                  type="primary">
                  Close
                </button>
              </div>
            }
          />
        </Modal>
      )}
      <Button onClick={() => setCustomerAddView(true)} className="mb-4">
        Add Customer
      </Button>
      {role === "admin" && (
        <Button
          // classNames=""
          onClick={() => handleExport(storeCustomer)}
          className="mb-4 ml-2">
          Export To Excel
        </Button>
      )}
      <Table
        rowKey={(record) => record.id}
        columns={columns}
        dataSource={storeCustomer}
        pagination={false}
      />
    </div>
  );
};

export default CustomerList;
