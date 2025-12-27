import React, { useState } from 'react';
import { supabase } from './supabaseClient';

const Login = () => {
  const [phone, setPhone] = useState('+919818180154'); // pre-filled for demo
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // 1 = enter phone, 2 = enter OTP

  // Step 1: Send OTP
  const sendOTP = async () => {
    const { data, error } = await supabase.auth.signInWithOtp({
      phone: phone,
    });

    if (error) {
      console.error('OTP Error:', error.message);
      alert('Failed to send OTP. Try again.');
    } else {
      console.log('OTP sent:', data);
      alert('OTP sent! Check your phone.');
      setStep(2);
    }
  };

  // Step 2: Verify OTP
  const verifyOTP = async () => {
    const { data, error } = await supabase.auth.verifyOtp({
      phone: phone,
      token: otp,
      type: 'sms',
    });

    if (error) {
      console.error('OTP Verification Error:', error.message);
      alert('OTP verification failed. Try again.');
    } else {
      console.log('Logged in successfully:', data.user);
      alert(`Welcome! Your ID: ${data.user.id}`);

      // Redirect to dashboard or profile creation
      // Example: window.location.href = '/dashboard';
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '20px' }}>
      {step === 1 && (
        <div>
          <h2>Login / Signup</h2>
          <input
            type="text"
            value={phone}
            disabled
            style={{ width: '100%', padding: '10px', fontSize: '16px' }}
          />
          <button
            onClick={sendOTP}
            style={{
              width: '100%',
              padding: '10px',
              marginTop: '10px',
              fontSize: '16px',
            }}
          >
            Send OTP
          </button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2>Enter OTP</h2>
          <input
            type="text"
            placeholder="123456"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={{ width: '100%', padding: '10px', fontSize: '16px' }}
          />
          <button
            onClick={verifyOTP}
            style={{
              width: '100%',
              padding: '10px',
              marginTop: '10px',
              fontSize: '16px',
            }}
          >
            Verify OTP
          </button>
        </div>
      )}
    </div>
  );
};

export default Login;