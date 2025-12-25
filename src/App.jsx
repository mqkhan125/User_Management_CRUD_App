import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [users, setUsers] = useState([]);
  const [formDetails, setFormDetails] = useState({
    name: "",
    email: "",
    age: "",
  });
  console.log(formDetails);

  const fetchData = async () => {
    const response = await axios({
      url: "https://694cd876da5ddabf00379fec.mockapi.io/user",
    });
    setUsers(response.data);
  };

  const postData = async () => {
    if (
      formDetails.className === "" ||
      formDetails.email === "" ||
      formDetails.age === ""
    ) {
      alert("please enter the value");
      return;
    }
    await axios({
      url: "https://694cd876da5ddabf00379fec.mockapi.io/user",
      method: "post",
      data: formDetails,
    });
    fetchData();
    setFormDetails({
      name: "",
      email: "",
      age: "",
    });
  };

  const handleOnchange = (e) => {
    const { name, value } = e.target;
    setFormDetails((prevData) => {
      return {
        ...prevData,
        [name]: value,
      };
    });
  };

  const editData = async () => {
    await axios({
      url: `https://694cd876da5ddabf00379fec.mockapi.io/user/${formDetails.id}`,
      method: "put",
      data: formDetails,
    });
    fetchData();
    setFormDetails({
      name: "",
      email: "",
      age: "",
    });
  };

  const deleteData = async (id) => {
    await axios({
      url: `https://694cd876da5ddabf00379fec.mockapi.io/user/${id}`,
      method: "delete",
      data: formDetails,
    });
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      {/* Form Card */}
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md mb-6">
        <h1 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
          User Management
        </h1>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            name="name"
            placeholder="Enter full name"
            value={formDetails.name}
            onChange={handleOnchange}
          />

          <input
            type="text"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            name="email"
            placeholder="Enter email address"
            value={formDetails.email}
            onChange={handleOnchange}
          />

          <input
            type="number"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            name="age"
            placeholder="Enter age"
            value={formDetails.age}
            onChange={handleOnchange}
          />

          {formDetails.editMode ? (
            <button
              className="w-full py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
              onClick={editData}
            >
              Update User
            </button>
          ) : (
            <button
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              onClick={postData}
            >
              Create User
            </button>
          )}
        </div>
      </div>

      {/* User Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {users.map((userDetails) => {
          return (
            <div
              className="bg-white shadow-md rounded-xl p-6 text-gray-800"
              key={userDetails.id}
            >
              <h2 className="text-lg font-semibold mb-1">{userDetails.name}</h2>
              <p className="text-sm text-gray-600">
                Email: {userDetails.email}
              </p>
              <p className="text-sm text-gray-600 mb-4">
                Age: {userDetails.age}
              </p>

              <div className="flex gap-3">
                <button
                  className="flex-1 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
                  onClick={() =>
                    setFormDetails({ ...userDetails, editMode: true })
                  }
                >
                  Edit
                </button>

                <button
                  className="flex-1 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                  onClick={() => deleteData(userDetails.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
