import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import PropTypes from 'prop-types';
import { Link } from "react-router-dom";


function Header(props) {
  return (
    <Navbar expand="lg" className="bg-body-tertiary mb-4">
      <Container fluid>

        <Navbar.Brand to="#">{props.title}</Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" />

        <Navbar.Collapse id="navbarScroll">

          {/* Left Side Links */}
          <Nav className="me-auto">

            <Link to="/">Home</Link> |{" "}
            <Link to="/about">About</Link>

          </Nav>

          {/* Search Bar */}
          {props.searchBar ?<Form className="d-flex">

            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
            />
            <Button variant="outline-success">
              Search
            </Button>

          </Form>: ""}

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

Header.propTypes = {
  title:PropTypes.string,
  searchBar:PropTypes.bool.isRequired
}
export default Header