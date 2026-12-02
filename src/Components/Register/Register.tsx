import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Register } from '../../Store/Authslice';
import { useAppDispatch } from '../../Store/hooks';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import AuthHeader from '../../../shared/AuthHeader';
import { useState } from 'react';

const MyForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [loading,setLoading]=useState(false);

  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),

    email: Yup.string().email('Invalid email format').required('Email is required'),

    password: Yup.string()
      .min(8, 'Password must be at least 8 characters')
      .required('Password is required'),

    rePassword: Yup.string()
      .oneOf([Yup.ref('password')], 'Passwords must match')
      .required('Confirm password is required'),

    phone: Yup.string()
      .matches(/^01[0125][0-9]{8}$/, 'Invalid Egyptian phone number')

      .required('Phone is required'),
  });

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      phone: '',
    },
    validationSchema: validationSchema, // Use the Yup schema defined earlier
    onSubmit: async (values) => {
      setLoading(true)
      const result = await dispatch(Register(values));

      if (Register.fulfilled.match(result)) {
        toast.success(' Registered successfully!');
        setLoading(false)
        navigate('/Home');
      } else if (Register.rejected.match(result)) {
        toast.error(` Registration failed: ${result.payload}`);
        setLoading(false)
      }

      // Handle form submission here (e.g., send data to an API)
      console.log('Form submitted:', values);
    },
  });

  return (
    <>
      <div className="w-[80%] mx-auto mt-10 mb-4">
        <AuthHeader
          title="Create an Account"
          description="Please enter your details to create an account"
        />
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4 mb-5">
          <div>
            <label htmlFor="name" className="font-bold">
              Name
            </label>
            <input
              className="w-full mt-3 mb-2 px-2 bg-gray-200 h-10 rounded-md focus:outline-none
               focus:ring-2 focus:ring-green-500 "
              id="name"
              name="name"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.name}
              placeholder="enter your name"
            />
            {formik.touched.name && formik.errors.name ? (
              <div className="text-red-600 text-sm">{formik.errors.name}</div>
            ) : null}
          </div>

          <div>
            <label htmlFor="Email" className="font-bold">
              Email
            </label>
            <input
              className="w-full mt-3
              h-10 mb-2 px-2 bg-gray-200 rounded-md focus:outline-none
               focus:ring-2 focus:ring-green-500 "
              id="Email"
              name="email"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              placeholder="enter your email"
            />
            {formik.touched.email && formik.errors.email ? (
              <div className="text-red-600 text-sm ">{formik.errors.email}</div>
            ) : null}
          </div>
          <div>
            <label htmlFor="password" className="font-bold">
              Password
            </label>
            <input
              className="w-full mt-3 mb-2 h-10 px-2 bg-gray-200 rounded-md focus:outline-none 
              focus:ring-2 focus:ring-green-500 "
              id="password"
              name="password"
              type="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              placeholder="enter your password"
            />
            {formik.touched.password && formik.errors.password ? (
              <div className="text-red-600 text-sm">{formik.errors.password}</div>
            ) : null}
          </div>
          <div>
            <label htmlFor="ٌrePassword" className="font-bold">
              rePassword
            </label>
            <input
              className="w-full mt-3 mb-2 px-2 bg-gray-200 h-10 rounded-md 
              focus:outline-none focus:ring-2 focus:ring-green-500 "
              id="rePassword"
              name="rePassword"
              type="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.rePassword}
              placeholder="confirm your password"
            />
            {formik.touched.rePassword && formik.errors.rePassword ? (
              <div className="text-red-600 text-sm">{formik.errors.rePassword}</div>
            ) : null}
          </div>
          <div>
            <label htmlFor="phone" className="font-bold">
              Phone
            </label>
            <input
              className="w-full mt-3 mb-2 px-2
              h-10
              bg-gray-200
             rounded-md focus:outline-none
              focus:ring-2 focus:ring-green-500 "
              id="phone"
              name="phone"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.phone}
              placeholder="enter your phone"
            />
            {formik.touched.phone && formik.errors.phone ? (
              <div className="text-red-600 text-sm">{formik.errors.phone}</div>
            ) : null}
          </div>

          {/* Repeat for email and password fields */}

          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 mt-2 cursor-pointer hover:bg-green-700 text-white font-semibold py-2 px-4 rounded w-32"
          >
            {loading ? "...loading" :"Submit"}
          
          </button>
        </form>

        <div>
          <p>
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default MyForm;
