import React, { useState } from 'react';

const Login = () => {
  const [state, setState] = useState('Sign Up');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (state === 'Sign Up') {
      console.log('Signing Up:', { name, email, password });
    } else {
      console.log('Logging In:', { email, password });
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="min-h-[80vh] flex items-center justify-center"
    >
      <div className="flex flex-col gap-4 w-full max-w-md p-8 rounded-2xl shadow-lg border border-gray-200 text-gray-700">
        <div className="text-center">
          <p className="text-3xl font-semibold text-indigo-600">
            {state === 'Sign Up' ? 'Create Account' : 'Login'}
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Please {state === 'Sign Up' ? 'sign up' : 'login'} to book an
            appointment
          </p>
        </div>

        {state === 'Sign Up' && (
          <div className="w-full">
            <p className="mb-2 font-medium">Full Name</p>
            <input
              className="w-full px-4 py-3 border rounded-lg outline-none focus:border-indigo-500"
              type="text"
              placeholder="Enter your full name"
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
            />
          </div>
        )}

        <div className="w-full">
          <p className="mb-2 font-medium">Email</p>
          <input
            className="w-full px-4 py-3 border rounded-lg outline-none focus:border-indigo-500"
            type="email"
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
        </div>

        <div className="w-full">
          <p className="mb-2 font-medium">Password</p>
          <input
            className="w-full px-4 py-3 border rounded-lg outline-none focus:border-indigo-500"
            type="password"
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg text-base font-medium hover:bg-indigo-700 transition-all duration-300"
        >
          {state === 'Sign Up' ? 'Create Account' : 'Login'}
        </button>

        <div className="text-center text-sm">
          {state === 'Sign Up' ? (
            <p>
              Already have an account?{' '}
              <span
                onClick={() => setState('Login')}
                className="text-indigo-600 cursor-pointer font-medium hover:underline"
              >
                Login here
              </span>
            </p>
          ) : (
            <p>
              Create a new account?{' '}
              <span
                onClick={() => setState('Sign Up')}
                className="text-indigo-600 cursor-pointer font-medium hover:underline"
              >
                Click here
              </span>
            </p>
          )}
        </div>
      </div>
    </form>
  );
};

export default Login;