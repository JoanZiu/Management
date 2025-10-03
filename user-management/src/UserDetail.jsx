import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import './css/user-detail.css';

const UserDetail = () => {
  const { id } = useParams();
  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    const fetchUserDetails = async () => {
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
      const data = await response.json();
      setUserDetails(data);
    };
    fetchUserDetails();
  }, [id]);

  if (!userDetails) return <p className="loading">Loading...</p>;

  return (
    <div className="user-detail-container">
      <div className="user-detail">
        <h2>User #{id}</h2>
        <div className="detail-item"><span>📍 Address:</span> {userDetails?.address?.street}, {userDetails?.address?.city}</div>
        <div className="detail-item"><span>📞 Phone:</span> {userDetails?.phone}</div>
        <div className="detail-item"><span>🌐 Website:</span> <a href={`http://${userDetails?.website}`} target="_blank" rel="noreferrer">{userDetails?.website}</a></div>
      </div>
    </div>
  );
};

export default UserDetail;
