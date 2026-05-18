import styled from "styled-components"
const Footer = () => {

  const Footer = styled.footer`
  padding: 2rem;
  background-color: #0d1832; 
  `;

  const P = styled.p`
  color: whitesmoke;
   text-align: center;
  `;

  return (
    <Footer>
      <P> © 2026 Vaultly. All rights reserved.</P>
    </Footer>
  );
}

export default Footer
