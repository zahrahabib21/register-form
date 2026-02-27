import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// Define validation schema with Yup
const schema = yup.object({
  fullName: yup
    .string()
    .required('Full name is required')
    .min(3, 'Full name must be at least 3 characters'),
  
  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email'),
  
  password: yup
    .string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .matches(/[0-9]/, 'Password must contain at least one number'),
  
  confirmPassword: yup
    .string()
    .required('Please confirm your password')
    .oneOf([yup.ref('password')], 'Passwords do not match'),
  
  termsAccepted: yup
    .boolean()
    .oneOf([true], 'You must accept the terms and conditions')
});

const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      termsAccepted: false
    }
  });

  const onSubmit = (data) => {
    console.log('Form Data:', data);
    alert('Registration Successful!');
    reset(); // Clear form after submission
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Registration Form</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>
        {/* Full Name Field */}
        <div style={styles.formGroup}>
          <label style={styles.label}>Full Name:</label>
          <input
            type="text"
            {...register('fullName')}
            style={styles.input}
            placeholder="Enter your full name"
          />
          {errors.fullName && (
            <p style={styles.error}>{errors.fullName.message}</p>
          )}
        </div>

        {/* Email Field */}
        <div style={styles.formGroup}>
          <label style={styles.label}>Email:</label>
          <input
            type="email"
            {...register('email')}
            style={styles.input}
            placeholder="Enter your email"
          />
          {errors.email && (
            <p style={styles.error}>{errors.email.message}</p>
          )}
        </div>

        {/* Password Field */}
        <div style={styles.formGroup}>
          <label style={styles.label}>Password:</label>
          <input
            type="password"
            {...register('password')}
            style={styles.input}
            placeholder="Create a password"
          />
          {errors.password && (
            <p style={styles.error}>{errors.password.message}</p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div style={styles.formGroup}>
          <label style={styles.label}>Confirm Password:</label>
          <input
            type="password"
            {...register('confirmPassword')}
            style={styles.input}
            placeholder="Confirm your password"
          />
          {errors.confirmPassword && (
            <p style={styles.error}>{errors.confirmPassword.message}</p>
          )}
        </div>

        {/* Terms and Conditions Checkbox */}
        <div style={styles.formGroup}>
          <label style={styles.checkboxLabel}>
            <input
              type="checkbox"
              {...register('termsAccepted')}
            />
            <span>I accept the Terms and Conditions</span>
          </label>
          {errors.termsAccepted && (
            <p style={styles.error}>{errors.termsAccepted.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button type="submit" style={styles.button}>
          Register
        </button>
      </form>
    </div>
  );
};

// Simple styles
const styles = {
  container: {
    maxWidth: '500px',
    margin: '50px auto',
    padding: '30px',
    backgroundColor: '#f9f9f9',
    borderRadius: '10px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)'
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  },
  label: {
    fontWeight: 'bold',
    color: '#555'
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '5px'
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer'
  },
  error: {
    color: 'red',
    fontSize: '14px',
    margin: '0'
  },
  button: {
    padding: '12px',
    fontSize: '16px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  }
};

export default RegisterForm;