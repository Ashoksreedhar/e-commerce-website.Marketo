import { useState } from "react"
import { registerUser } from "../../store/features/authSlice"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"

const Registeration = () => {

    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [formdata, setFormdata] = useState({
        username: "",
        email: "",
        password: ""
    })
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormdata({ ...formdata, [name]: value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const result = await dispatch(registerUser(formdata))
        if (registerUser.fulfilled.match(result)) {
            navigate("/login")
        }
        setFormdata({
            username: "",
            email: "",
            password: ""
        })
    }

    return (
        <>
            <div className="min-h-screen flex items-center justify-center p-6 pt-[90px]">

                <div className="w-full max-w-6xl bg-white rounded-[35px] overflow-hidden grid grid-cols-1 md:grid-cols-2">


                    <div className="bg-[#f5f5f5] flex items-center justify-center p-10">

                        <div className="bg-white shadow-xl rounded-3xl w-full max-w-md p-10">


                            <h1 className="text-3xl font-bold text-blue-400 mb-10">
                                Logo Here
                            </h1>


                            <p className="text-gray-400 text-sm mb-2">
                                Welcome back !!!
                            </p>

                            <h2 className="text-5xl font-bold mb-10">
                                Sign Up
                            </h2>


                            <form onSubmit={handleSubmit} className="space-y-6">


                                <div>
                                    <label className="block text-sm text-gray-500 mb-2">
                                        User Name
                                    </label>

                                    <input
                                        name="username"
                                        value={formdata.username}
                                        onChange={handleChange}
                                        type="text"
                                        placeholder="Enter your name"
                                        className="w-full bg-[#fff1ec] px-4 py-3 rounded-lg outline-none border border-transparent focus:border-[#f47c5c]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-500 mb-2">
                                        Email
                                    </label>

                                    <input
                                        name="email"
                                        value={formdata.email}
                                        onChange={handleChange}
                                        type="email"
                                        placeholder="Enter your email"
                                        className="w-full bg-[#fff1ec] px-4 py-3 rounded-lg outline-none border border-transparent focus:border-[#f47c5c]"
                                    />
                                </div>


                                <div>
                                    <div className="flex justify-between mb-2">
                                        <label className="text-sm text-gray-500">
                                            Password
                                        </label>

                                        <p className="text-sm text-gray-400 cursor-pointer hover:text-[#f47c5c]">
                                            Forgot Password ?
                                        </p>
                                    </div>

                                    <input
                                        name="password"
                                        value={formdata.password}
                                        onChange={handleChange}
                                        type="password"
                                        placeholder="Enter your password"
                                        className="w-full bg-[#fff1ec] px-4 py-3 rounded-lg outline-none border border-transparent focus:border-[#f47c5c]"
                                    />
                                </div>


                                <button
                                    type="submit"
                                    className="w-full bg-blue-400 hover:bg-[#ec6b4a] transition text-white py-3 rounded-full font-semibold"
                                >
                                    SIGN IN →
                                </button>
                            </form>


                            <p className="text-center text-gray-400 mt-8">
                                You  have an account ?
                                <span onClick={() => {
                                    navigate("/login")
                                }} className="text-[#f47c5c] ml-1 cursor-pointer">
                                    Sigin
                                </span>
                            </p>
                        </div>
                    </div>


                    <div className="bg-[#fdf0ea] flex items-center justify-center relative p-10">


                        <div className="absolute inset-0 opacity-20">
                            <div className="absolute top-24 left-20 w-20 border border-[#f47c5c]"></div>

                            <div className="absolute top-40 right-24 w-16 border border-[#f47c5c]"></div>

                            <div className="absolute bottom-36 left-28 w-24 border border-[#f47c5c]"></div>
                        </div>


                        <img
                            src="https://cdni.iconscout.com/illustration/premium/thumb/online-shopping-4480777-3723270.png"
                            alt="shopping"
                            className="w-full max-w-md object-contain"
                        />
                    </div>
                </div>
            </div>
        </>

    )
}

export default Registeration