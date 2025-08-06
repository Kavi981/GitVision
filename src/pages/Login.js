import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import styled from 'styled-components';
import gitvisionLogo from '../images/gitvision-logo.svg';

const Login = () => {
  const {loginWithRedirect} = useAuth0();
  return <Wrapper>
    <div className='container'>
      <div className='logo-section'>
        <img src={gitvisionLogo} alt="GitVision"/>
        <h1>GitVision</h1>
      </div>
      <button className='btn' onClick={loginWithRedirect}>Login / Signup</button>
    </div>
  </Wrapper>
};
const Wrapper = styled.section`
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: var(--clr-primary-10); /* Subtle background color */
  .container {
    width: 90vw;
    max-width: 600px;
    text-align: center;
    background: var(--clr-white); /* White background for the container */
    border-radius: var(--radius);
    padding: 3rem 2rem; /* Increased padding */
    box-shadow: var(--light-shadow); /* Subtle shadow */
  }
  .logo-section {
    margin-bottom: 2rem; /* Spacing between logo section and button */
  }
  img {
    /* Remove explicit width for the SVG to scale naturally */
    max-width: 150px;
    display: block;
    margin: 0 auto 1rem; /* Center and add spacing below logo */
  }
  h1 {
    margin-bottom: 0; /* Remove default margin from h1 when inside logo-section */
    color: var(--clr-grey-1); /* Darker heading color */
  }
  .btn {
    padding: 0.75rem 1.5rem; /* More padding for button */
    font-size: 1rem;
    border-radius: var(--radius);
    text-transform: uppercase;
    background: var(--clr-primary-5); /* Primary color for button */
    color: var(--clr-white);
    cursor: pointer;
    transition: var(--transition); /* Smooth transition on hover */
    &:hover {
      background: var(--clr-primary-7); /* Darker primary on hover */
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); /* Subtle shadow on hover */
      font-weight: 600; /* Slightly bolder text on hover */
    }
  }
`;
export default Login;
