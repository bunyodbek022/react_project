import Logo from "./assets/Logo.png"
import Illustration from "./assets/Illustration.png"
import Google from "./assets/google.png"
import Facebook from "./assets/facebook.png"
function App() {

  return (
    <>
      <section className="flex justify-center items-center w-full h-screen bg-[#7144F1]">
        <div className="w-[35%] h-screen items-start p-6 text-[#FFFFFF] relative">
          <div className="w-full">
            <img src={Logo} alt="logo" />
            <h1 className="text-5xl font-serif font-semibold size-100 tracking-wider mt-12">Stay on top of time tracking</h1>
          </div>
          <img className="absolute left-36 top-75" src={Illustration} alt="Illustration" />
        </div>
        <div className=" w-[65%] h-screen bg-white rounded-l-4xl flex pr-24 justify-end items-center font-serif">
            <div className=" w-[75%] h-[80%] flex flex-col gap-[5%]">
            <h1 className="font-bold text-3xl mt-10">Create Account </h1>
            <div className="flex flex-col gap-8">
              <div className="flex justify-between">
                <fieldset className="border rounded-xl h-13 w-[47%]">
                  <legend className="ml-4 text-sm px-1">
                    First Name
                  </legend>
                   <input
                      type="text"
                      className="w-full h-full border-none focus:ring-0 outline-none text-gray-900 rounded-xl text-xl px-2"
                    />
                </fieldset>
                <fieldset className="border rounded-xl h-13 w-[47%]">
                  <legend className="ml-4 text-sm px-1">
                    LastName
                  </legend>
                   <input
                      type="text"
                      className="w-full h-full border-none focus:ring-0 outline-none text-gray-900 rounded-xl text-xl px-2"
                    />
                </fieldset>
              </div>
              <fieldset className="border rounded-xl h-13">
                  <legend className="ml-4 text-sm px-1">
                    Email
                  </legend>
                   <input
                      type="text"
                      className="w-full h-full border-none focus:ring-0 outline-none text-gray-900 rounded-xl text-xl px-2"
                    />
              </fieldset>
              <fieldset className="border rounded-xl h-13">
                  <legend className="ml-4 text-sm px-1">
                    Password
                  </legend>
                   <input
                      type="text"
                      className="w-full h-full border-none focus:ring-0 outline-none text-gray-900 rounded-xl text-xl px-2"
                    />
              </fieldset>
              <div className="flex flex-col gap-2">
              <button className="w-full h-13 bg-[#212121] text-[#FFFFFF] text-lg rounded-xl font-semibold">Create Account</button>
                <div>
                   <span className="text-[#676666] text-sm font-normal mr-4">Already have an account?</span>
                <a className="text-sm font-normal text-blue-600" href="#">Login</a>
               </div>
              </div>
            </div>
            <div className="flex justify-between items-center">
               <div className="h-px w-[40%] border border-[#D1D1D1]"></div>
              <span>or</span>
              <div className="h-px w-[40%] border border-[#D1D1D1]"></div>
            </div>
            <div className="flex justify-between items-center">
              <div className="border rounded-xl h-13 w-[47%] flex gap-3 text-[#676666] text-sm items-center justify-center"><img className="w-8 h-8 " src={Google} alt="google" /> <span>Sign in with Google</span></div>
              <div className="border rounded-xl h-13 w-[47%] flex gap-3 text-[#676666] text-sm items-center justify-center"><img className="w-8 h-8 " src={Facebook} alt="facebook" /> <span>Sign in with Facebook</span></div>
            </div>
          </div>
          
        </div>
      </section>
    </>
  )
}

export default App
