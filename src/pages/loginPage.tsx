import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAppDispatch } from '../Store/hooks';
import { Login } from '../Store/Authslice';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import AuthHeader from '../../shared/AuthHeader';
import { useState } from 'react';

const MyForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [loading,setLoading]=useState(false);
  const validationSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email format').required('Email is required'),
    password: Yup.string()
      .min(8, 'Password must be at least 8 characters')
      .required('Password is required'),
  });

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      setLoading(true)
      const result = await dispatch(Login(values));
      if (Login.fulfilled.match(result)) {
        toast.success(' Login successfully!');
        setLoading(false)
        navigate('/Home');
      } else {
        setLoading(false)
        toast.error(`Registration failed: ${result.payload}`);
        
      }
      console.log('Form submitted:', values);
    },
  });

  return (
    <>
      <div className="w-[80%] mx-auto my-14 ">
        <AuthHeader
          title="Welcome Back"
          description="Enter your email and password to access your account"
        />

        <form onSubmit={formik.handleSubmit}>
          <div className="mb-5">
            <label htmlFor="Email" className="font-bold">
              Email
            </label>
            <input
              className="px-2 w-full mt-3 mb-2 p-1
               border-none  rounded-md 
               focus:outline-none focus:ring-2 focus:ring-green-500
               bg-gray-200
               h-10
               "
              id="Email"
              name="email"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              placeholder="enter your email"
            />
            {formik.touched.email && formik.errors.email ? (
              <div className="text-red-600 text-sm">{formik.errors.email}</div>
            ) : null}
          </div>
          <div>
            <label htmlFor="password" className="font-bold">
              Password
            </label>

            <input
              className="px-2 w-full mt-3 mb-2 p-1
              h-10
                 bg-gray-200
             rounded-md 
               focus:outline-none focus:ring-2
                focus:ring-green-500"
              id="password"
              name="password"
              type="passwrod"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              placeholder="enter your password"
            />
            {formik.touched.password && formik.errors.password ? (
              <div className="text-red-600 text-sm ">{formik.errors.password}</div>
            ) : null}
          </div>

          {/* Repeat for email and password fields */}

          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 mt-6 hover:bg-green-700 cursor-pointer text-white font-semibold py-2 px-4 rounded"
          >
           {loading ? 'loading ...' : "Submit"} 
          </button>
        </form>

        <div className="mt-6">
          <p>
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600 hover:underline">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default MyForm;
