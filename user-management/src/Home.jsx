import React, { useState, useEffect } from 'react'
import { Row, Col, Container, Form, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import './css/home.css'

const Home = ({ searchTerm }) => {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await response.json();
      setUsers(data);
    };
    fetchData();
  }, []);

  const handleAddUser = (e) => {
    e.preventDefault();
    const id = users.length + 1; 
    const userToAdd = { ...newUser, id, company: { name: "Local User" } };
    setUsers([...users, userToAdd]);
    setNewUser({ name: "", email: "", phone: "" }); 
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container>
      <Form onSubmit={handleAddUser} className="mt-5">
        <Row>
          <Col>
            <Form.Control
              type="text"
              placeholder="Name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              required
            />
          </Col>
          <Col>
            <Form.Control
              type="email"
              placeholder="Email"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              required
            />
          </Col>
          <Col>
            <Form.Control
              type="text"
              placeholder="Phone"
              value={newUser.phone}
              onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
              required
            />
          </Col>
          <Col>
            <Button type="submit">Add User</Button>
          </Col>
        </Row>
      </Form>

      {/* User List */}
      <Row className="g-4">
        {filteredUsers.map((user) => (
          <Col key={user.id} xs={12} md={6} lg={4}>
            <Link to={`/user/${user.id}`} style={{ textDecoration: "none", color: "inherit" }}>
              <div className="karta">
                <h3>{user.name}</h3>
                <p>Email: {user.email}</p>
                <p>Phone: {user.phone}</p>
                <p>Company: {user.company?.name}</p>
              </div>
            </Link>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Home;
