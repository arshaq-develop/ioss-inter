import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';

function Header() {
  return (
    <div>
        <div>
            <Navbar className="bg-body-tertiary">
                <Container>
                    <Navbar.Brand href="#home">
                        <i className="fa-solid fa-car fa-2xl p-3"></i>
                        URL App 
                    </Navbar.Brand>
                </Container>
            </Navbar>
        </div>
    </div>
  )
}

export default Header