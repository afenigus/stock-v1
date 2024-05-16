import { Button, Divider, Dropdown, Modal, Result, Table, message } from "antd";
import React, { useEffect, useState } from "react";
// import User from "./User";
import {
  CaretDownFilled,
  CaretUpFilled,
  DownOutlined,
  EditOutlined,
  PrinterOutlined,
  DeleteOutlined,
  PlusOutlined,
  ReloadOutlined,
  FilterOutlined,
} from "@ant-design/icons";
import UserEdit from "./UserEdit";
import api from "../../utils/api";
// import UserTemplates from "../../components/doctemplates/UserTemplates";

const users = [
  {
    key: "edit",
    label: "Edit",
    icon: <EditOutlined className="text-blue-500" />,
  },
  
  {
    key: "delete",
    label: "Delete",
    icon: <DeleteOutlined className="text-red-400" />,
  },
];

const UserList = () => {
  const [userAddView, setUserAddView] = useState(false);
  const [userEditView, setUserEditView] = useState(false);
  const [userDeleteView, setUserDeleteView] = useState(false);
  const [userID, setUserID] = useState();
  const [userDeleteID, setUserDeleteID] = useState();
  const [storeUsers, setStoreUsers] = useState([]);
  // const role = localStorage.getUser("role");
  const searchData = () => {
    api.get("users").then((response) => {
      console.log(response.data.data)
      setStoreUsers(response.data.data);
    });
  };

  useEffect(() => {
    searchData();
  }, []);
  const onClick = ({ key }, record) => {
    if (key == "edit") {
      console.log(key);
      setUserID(record.id);
      console.log(record.id);
      setUserEditView(true);
    } else if (key === "delete") {
      console.log(key);

      console.log("inside delete key");
      setUserDeleteView(true);
      setUserDeleteID(record.id);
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
      title: "User name",
      dataIndex: "userName",
      key: "Names",
    },
    {
      title: "Phone Number",
      dataIndex: "phoneNumber",
      key: "Makes",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "Models",
    },
    {
      title: "role",
      dataIndex: "role",
      key: "uom",
    },
    {
      title: "action",
      dataIndex: "action",
      render: (_, record) =>
        {
         return  <button onClick={()=>{
            setUserID(record.id);
            console.log("idididid",record.id);
            setUserEditView(true);
         }

         }  className="bg-[#f0f0f0] py-0 px-4 flex items-center justify-center border border-gray-200 rounded ">
              Edit 
            </button>
         
        },
    },
   
  ];
  const handleDelete = async (id) => {
    try {
      console.log(id, "delete record id");
      api
        .delete(`users/${id}`)
        .then((response) => {
          setUserDeleteView(false);
          const newUser = storeUsers
            .filter((user) => user.id !== id)
            .map((user) => user);
          setStoreUsers(newUser);
          message.success("User deleted successfully");
          searchData();
        })
        .catch((err) => {
          message.error("You can't delete this User!");
          setUserDeleteView(false);
        });
    } catch (err) {
      console.log(err);
    }
  };
  const handleExport = (data) => {
    message.success("Data exported successfully");
    console.log(data, "print data");
    // UserTemplates(data);
  };
  return (
    <div className="">
      <h1 className="text-[1.3rem] flex justify-center">This is user table list</h1>
      <Divider className="p-1 m-1"/>
      {/* {userAddView && (
        <Modal
          title="Add user"
          footer={null}
          open={userAddView}
          onCancel={() => setUserAddView(false)}>
          <User
            storeUsers={storeUsers}
            setStoreUsers={setStoreUsers}
            setUserAddView={setUserAddView}
            searchData={searchData}
          />
        </Modal>
      )} */}
      {userEditView && (
        <Modal
          title="Edit User"
          footer={null}
          open={userEditView}
          onCancel={() => setUserEditView(false)}>
          <UserEdit
            storeUsers={storeUsers}
            setStoreUsers={setStoreUsers}
            userID={userID}
            setUserEditView={setUserEditView}
          />
        </Modal>
      )}
      {userDeleteView && (
        <Modal
          open={userDeleteView}
          title="Delete purchase"
          onCancel={() => {
            setUserDeleteView(false);
          }}
          footer={null}>
          <Result
            status="warning"
            title="Are you sure you want to delete this user?"
            extra={
              <div className="w-full  bordr bordr-red-900">
                <button
                  className="px-4 mr-8  py-2 border border-[#DC3545] 
            text-white bg-[#DC3545] rounded"
                  onClick={() => handleDelete(userDeleteID)}
                  type="primary">
                  Delete
                </button>
                <button
                  className="border px-4  py-2 rounded border-[#1D9BF0] bg-white text-[#1D9BF0]"
                  onClick={() => {
                    setUserDeleteView(false);
                  }}
                  type="primary">
                  Close
                </button>
              </div>
            }
          />
        </Modal>
      )}
      {/* <Button onClick={() => setUserAddView(true)} className="mb-4">
        Add user
      </Button>
     */}
      <Table
        rowKey={(record) => record.id}
        columns={columns}
        pagination={false}
        dataSource={storeUsers}
        // pagination={{
        //   total: storeUsers.length,
        //   defaultPageSize: 10,
        //   showSizeChanger: true,
        //   pageSizeOptions: ["10", "20", "30", "40", "50"],
        //   // onChange: (page, pageSize) => {
        //   //   fetchRecords(page, pageSize);
        //   // },
        // }}
      />
    </div>
  );
};

export default UserList;
