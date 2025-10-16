import React from 'react';

const Login = () => {
  return (
    <div style={styles.outerContainer}>
      <div style={styles.loginCard}>
        {/* Left side image */}
        <div style={styles.leftPanel}>
          <img
            src="https://share.google/images/y44S3ucM5aDBkmQaK" // NEW IMAGE URL
            alt="A tiger peeking through green leaves"
            style={styles.image}
          />
        </div>

        {/* Right side form */}
        <div style={styles.rightPanel}>
          <div style={styles.formContent}>
            <div style={styles.logoContainer}>
              <span style={styles.logo}>&</span><span style={styles.logoText}> Logo</span>
            </div>
            
            <h5 style={styles.heading}>Sign into your account</h5>
            
            <div style={styles.inputGroup}>
              <label htmlFor="email" style={styles.label}>Email address</label>
              <input type="email" id="email" style={styles.input} />
            </div>

            <div style={styles.inputGroup}>
              <label htmlFor="password" style={styles.label}>Password</label>
              <input type="password" id="password" style={styles.input} />
            </div>

            <button type="button" style={styles.button}>Login</button>
            
            <div style={styles.linkContainer}>
              <a href="#!" style={styles.link}>Forgot password?</a>
            </div>

            <div style={styles.registerContainer}>
              <p style={styles.registerText}>
                Don’t have an account? <a href="#!" style={styles.link}>Register here</a>
              </p>
            </div>
            
            <div style={styles.termsContainer}>
              <a href="#!" style={styles.termsLink}>Terms of use</a>
              <span style={styles.termsLink}> | </span>
              <a href="#!" style={styles.termsLink}>Privacy policy</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  outerContainer: {
    backgroundColor: '#AD838D',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontFamily: 'Arial, sans-serif',
  },
  loginCard: {
    display: 'flex',
    borderRadius: '15px',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
    maxWidth: '900px',
    width: '90%',
  },
  leftPanel: {
    flex: '1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#333',
    minWidth: '350px',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  rightPanel: {
    flex: '1.2',
    backgroundColor: 'white',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px',
    color: '#333',
  },
  formContent: {
    width: '100%',
    maxWidth: '400px',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '40px',
    justifyContent: 'flex-start',
  },
  logo: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#FC642C',
  },
  logoText: {
    fontSize: '1.8rem',
    fontWeight: 'normal',
    color: '#333',
  },
  heading: {
    marginBottom: '20px',
    letterSpacing: '1px',
    fontSize: '1.25rem',
    fontWeight: '500',
    color: '#6c757d',
  },
  inputGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    color: '#333',
    fontSize: '0.9rem',
  },
  input: {
    width: '100%',
    padding: '12px 15px',
    border: '1px solid #ced4da',
    borderRadius: '5px',
    fontSize: '1rem',
    boxSizing: 'border-box',
  },
  button: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#000000',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
    marginBottom: '15px',
  },
  linkContainer: {
    textAlign: 'left',
    marginBottom: '10px',
  },
  link: {
    color: '#007bff',
    textDecoration: 'none',
  },
  registerContainer: {
    marginBottom: '10px',
  },
  registerText: {
    margin: 0,
    fontSize: '0.9rem',
    color: '#333',
  },
  termsContainer: {
    marginTop: 'auto',
    textAlign: 'left',
  },
  termsLink: {
    color: '#888',
    textDecoration: 'none',
    fontSize: '0.8rem',
  },
};

export default Login;