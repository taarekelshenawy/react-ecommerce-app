import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAppDispatch } from '../Store/hooks';
import { Login } from '../Store/Authslice';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const MyForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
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
      const result = await dispatch(Login(values));
      if (Login.fulfilled.match(result)) {
        toast.success(' Registered successfully!');
        navigate('/Home');
      } else {
        toast.error(`❌ Registration failed: ${result.payload}`);
      }
      console.log('Form submitted:', values);
    },
  });

  return (
    <>
      <div className="w-[80%] mx-auto my-14 ">
        {/* button login and register */}
        <div className="flex justify-between items-center">
          <p className="font-bold text-sm border p-2 hover:bg-teal-400 hover:text-white border-gray-400 rounded-3xl">
            <Link to="/about">About Us</Link>
          </p>
          <div className="flex items-center  sm:gap-7 text-sm gap-6 text-gray-600 ml-auto">
            <Link
              className="text-black-600 text-lg font-semibold transition-transform duration-300 hover:scale-110 hover:text-green-600"
              to="/login"
            >
              Login
            </Link>
            <Link
              className="text-black-600 text-lg font-semibold transition-transform duration-300 hover:scale-110 hover:text-green-600"
              to="/register"
            >
              Register
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-2 text-center mt-9 mb-5 ">
          <h1 className="text-3xl ">Welcome Back</h1>
          <p className="text-gray-500 font-semibold">
            Enter your email and password to access your account
          </p>
        </div>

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
            className="bg-green-600 mt-6 hover:bg-green-700 cursor-pointer text-white font-semibold py-2 px-4 rounded"
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
};

export default MyForm;
