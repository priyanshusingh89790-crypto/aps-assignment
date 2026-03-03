import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };
  return (
    
    <div className="flex h-screen w-full">
          <div className=" w-full h-full relative bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 via-transparent to-orange-400" />
        <div className="absolute -bottom-15 -right-15 w-[600px] h-[500px]
                bg-red-500 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -right-40 w-[500px] h-[700px]
                bg-gray-900 rounded-full blur-3xl" />

<div className="absolute -bottom-40 -right-40 w-[500px] h-[500px]
                bg-red-800 rounded-full blur-3xl" />      
      
        <div className="relative z-10 p-10 flex justify-between text-gray-100">
        <div className="flex flex-col justify-between text-gray-100">

          
            <h1 className="text-2xl font-semibold text-teal-400">
              aps
            </h1>
            <div className="p-10">
            <h2 className="text-5xl font-semibold leading-tight mb-6">
              Expert level Cybersecurity <br />
              in <span className="text-teal-400">hours</span> not weeks.
            </h2>

            <ul className="space-y-4 text-lg">
              <li>✔ Effortlessly spider and map targets</li>
              <li>✔ Deliver high-quality validated findings in hours</li>
              <li>✔ Generate enterprise-grade security reports automatically</li>
            </ul>
          </div>

          <div className="text-lg font-semibold p-10">
           <p> ★ Trustpilot </p>
           <p className="text-lg font-semibold">
            Rated 4.5/5.0 <b className="text-sm text-gray-400 font-normal">(100k+ reviews)</b>
            </p>
          </div>
        </div>
        <div className="p-10">
        <div className="p-10 flex flex-col mt-20 bg-gray-100 justify-center items-center h-[650px] text-gray-900 rounded-2xl">
          <h2 className="text-4xl font-semibold mb-6 text-gray-900">Sign up</h2>

          <p className="text-sm text-gray-600 mb-6">
            Already have an account?
            <span className="text-teal-500 ml-1 cursor-pointer">
              Log in
            </span>
          </p>

          <form onSubmit={handleLogin} className="space-y-4">

            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="First name"
                className="w-full px-3 py-2 h-16 rounded-lg border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-400/40"/>
              <input
                type="text"
                placeholder="Last name"
                className="w-full px-3 py-2 h-16 rounded-lg border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-400/40"/>
            </div>

            <input
              type="email"
              placeholder="Email address"
              className="w-full px-3 py-2 h-16 rounded-lg border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-400/40"/>

            <input
              type="password"
              placeholder="Password (8+ characters)"
              className="w-full px-3 py-2 h-16 rounded-lg border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-400/40"/>

            <div className="flex items-start gap-2 text-sm text-gray-500 ">
              <input type="checkbox" className="mt-1 accent-teal-500" />
              <p>
                I agree to Aps's 
                <span className="text-teal-500 cursor-pointer"> Terms & Conditions </span>
                and acknowledge the 
                <span className="text-teal-500 cursor-pointer"> Privacy Policy</span>
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-teal-500 text-white py-3 rounded-full hover:bg-teal-600 transition">
              Create account
            </button>

          </form>
        </div>
        </div>
        </div>
        </div>
    </div>
  );
};

export default Login;