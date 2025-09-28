import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";
function Profile() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    userId: "",
    role: "",
    name: "",
    email: "",
    phone: "",
    idCardUrl: "",
    hostelInfo: {
      roomNumber: "",
      hostelName: "",
    },
    dayScholarInfo: {
      location: "",
      availableTime: "",
    },
  });
  const [profilePresent, setProfilePresent] = useState();
  useEffect(() => {
    if (user._id && user.email && user.name) {
      setFormData((prev) => ({
        ...prev,
        email: user.email,
        userId: user._id,
        name: user.name,
      }));
    }

    const fetchProfileData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/getProfileData",
          { params: { email: user.email } }
        );
        if (response.data) {
          setFormData((prev) => ({
            ...prev,
            ...response.data,
          }));
        }
        setProfilePresent(true);
        console.log(response.data);
      } catch (error) {
        console.log("Problem in fetching your data :" + error);
        setProfilePresent(false);
      }
    };
    fetchProfileData();
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Check if the name contains a dot, indicating a nested property
    if (name.includes(".")) {
      const [parent, child] = name.split("."); // e.g., ['hostelInfo', 'roomNumber']

      setFormData((prev) => ({
        ...prev,
        [parent]: {
          // Update the parent object (e.g., hostelInfo)
          ...prev[parent], // Keep its existing properties
          [child]: value, // Update the specific child property
        },
      }));
    } else {
      // For top-level properties (name, email, phone, role)
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (formData.role === "hosteller") {
      setFormData((prev) => ({
        ...prev,
        dayScholarInfo: { location: "", availableTime: "" }, 
      }));
    }else{
      setFormData((prev) => ({
        ...prev,
        hostelInfo: { roomNumber: "", hostelName: "" }, 
      }));
    }
   
  };

  const uploadToCloud = async (file, upload_preset) => {
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", upload_preset);

    try {
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/dww5caj7u/upload`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error(
        "Error uploading to Cloudinary:",
        error.response?.data || error.message
      );
      throw new Error("Cloudinary upload failed");
    }
  };

  const uploadIdCard = async (e) => {
    try {
      const file = e.target.files[0];

      if (!file) {
        if (formData.idCardUrl) {
          return setFormData((prev) => ({
            ...prev,
            idCardUrl: prev.idCardUrl,
          }));
        } else {
          return alert("Please upload the pic");
        }
      }
      const uploadData = await uploadToCloud(file, "iDcard");

      setFormData((prev) => ({ ...prev, idCardUrl: uploadData.secure_url }));
    } catch (error) {
      console.error("Failed to upload ID card:", error);
      alert("Error uploading ID card. Please try again.");
    }
  };
  const handleSubmit = async (e) => {
    alert(JSON.stringify(formData));
     
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/createprofile",
        formData
      );
      console.log("Profile created successfully:", response.data);
      alert("Post successfully");
    } catch (error) {
      console.error(
        "Error creating profile:",
        error.response?.data || error.message
      );
      alert("Error creating profile. Please try again.");
    }
  };

  const updateProfile = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        "http://localhost:5000/api/updateProfile",
        formData
      );

      if (response.status === 200) {
        alert("Profile updated successfully!");
      } else {
        alert("Failed to update profile. Please try again.");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Something went wrong while updating profile.");
    }
  };

  return (
    <>
      <div className="max-w-3xl mx-auto p-4 my-5 bg-white rounded-3xl hover:shadow-2xl hover:shadow-black">
        <h1 className="text-2xl font-bold mb-2 text-center">Profile</h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="flex flex-col sm:flex-row sm:space-x-4 px-1">
            <div className="flex-1">
              <label className="block text-md font-medium">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 mt-1"
                required
                readOnly
              />
            </div>

            <div className="flex-1 ">
              <label className="block text-md font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 mt-1"
                required
                readOnly
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:space-x-4 px-1">
            <div className="flex-1">
              <label className="block text-md font-medium">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                minLength={10}
                maxLength={10}
                className="w-full border rounded px-3 py-2 mt-1"
                required
              />
            </div>
            <div className="flex-1 ">
              <label className="block text-md font-medium">Role</label>
              <div className="flex items-center space-x-4 mt-3">
                <label className="flex items-center space-x-1">
                  <input
                    type="radio"
                    name="role"
                    value="hosteller"
                    checked={formData.role === "hosteller"}
                    onChange={handleChange}
                  />
                  <span>Hosteller</span>
                </label>
                <label className="flex items-center space-x-1">
                  <input
                    type="radio"
                    name="role"
                    value="day_scholar"
                    checked={formData.role === "day_scholar"}
                    onChange={handleChange}
                  />
                  <span>Day Scholar</span>
                </label>
              </div>
            </div>
          </div>

          {formData.role === "hosteller" ? (
            <div className="p-1">
              <h2 className="font-semibold mb-2">Hostel Info</h2>
              <div className="flex flex-col sm:flex-row sm:space-x-4">
                <div className="flex-1">
                  <label className="block text-md font-medium">
                    Hostel Name
                  </label>
                  <input
                    type="text"
                    name="hostelInfo.hostelName"
                    value={formData.hostelInfo.hostelName}
                    onChange={handleChange}
                    className="w-full border rounded px-3 py-2 mt-1"
                    required
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-md font-medium">
                    Room Number
                  </label>
                  <input
                    type="text"
                    name="hostelInfo.roomNumber"
                    value={formData.hostelInfo.roomNumber}
                    onChange={handleChange}
                    className="w-full border rounded px-3 py-2 mt-1"
                    required
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="p-1">
              <h2 className="font-semibold mb-2">Day Scholar Info</h2>
              <div className="flex flex-col sm:flex-row sm:space-x-4">
                <div className="flex-1">
                  <label className="block text-md font-medium">Location</label>
                  <input
                    type="text"
                    name="dayScholarInfo.location"
                    value={formData.dayScholarInfo.location}
                    onChange={handleChange}
                    className="w-full border rounded px-3 py-2 mt-1"
                    required
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-md font-medium">
                    Available Time
                  </label>
                  <input
                    type="text"
                    name="dayScholarInfo.availableTime"
                    placeholder="5pm - 8pm"
                    value={formData.dayScholarInfo.availableTime}
                    onChange={handleChange}
                    className="w-full border rounded px-3 py-2 mt-1"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-md font-medium mb-1">ID Card</label>
            <input
              type="file"
              accept="image/*"
              // value={formData.idCardUrl}
              className="w-full border rounded px-3 py-2 mt-1"
              onChange={uploadIdCard}
              required
            />
            {formData.idCardUrl && (
              <img
                src={formData.idCardUrl}
                alt="Preview"
                className="mt-2 max-h-40 w-auto border rounded"
              />
            )}
          </div>
          <div>
            {!profilePresent ? (
              <button
                type="submit"
                className="w-full bg-[#24aeb1] text-white font-semibold py-2 rounded hover:bg-[#1f8e91] transition"
              >
                Save Profile
              </button>
            ) : (
              <button
                type="button"
                onClick={updateProfile}
                className="w-full bg-[#24aeb1] text-white font-semibold py-2 rounded hover:bg-[#1f8e91] transition"
              >
                Update Profile
              </button>
            )}
          </div>
        </form>
      </div>
    </>
  );
}

export default Profile;
