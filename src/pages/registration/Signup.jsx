import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import MyContext from "../../context/MyContext";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, fireDB } from "../../firebase/FirebaseConfig";
import { Timestamp, addDoc, collection } from "firebase/firestore";
import { toast } from "react-toastify"; // ✅ react-toastify
import Loader from "../../component/Loader";

const Signup = () => {
    const { loading, setLoading } = useContext(MyContext);
    const navigate = useNavigate();

    const [userSignup, setUserSignup] = useState({
        name: "",
        email: "",
        password: "",
        role: "user" // default role
    });

    const userSignupFunction = async () => {
        // validation
        if (!userSignup.name || !userSignup.email || !userSignup.password) {
            toast.error("All Fields are required");
            return;
        }

        setLoading(true);
        try {
            const users = await createUserWithEmailAndPassword(auth, userSignup.email, userSignup.password);

            const user = {
                name: userSignup.name,
                email: users.user.email,
                uid: users.user.uid,
                role: userSignup.role,
                time: Timestamp.now(),
                date: new Date().toLocaleString("en-US", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                })
            };

            const userRef = collection(fireDB, "user");
            await addDoc(userRef, user);

            setUserSignup({
                name: "",
                email: "",
                password: "",
                role: "user"
            });

            toast.success("Signup Successfully");
            setLoading(false);
            navigate('/login');

        } catch (error) {
            console.log(error);
            setLoading(false);
            toast.error("Signup Failed");
        }
    }

    return (
        <div className='flex justify-center items-center h-screen'>
            {loading && <Loader />}
            <div className="login_Form bg-amber-50 px-8 py-6 border border-amber-100 rounded-xl shadow-md">

                <div className="mb-5">
                    <h2 className='text-center text-2xl font-bold text-amber-500 '>
                        Signup
                    </h2>
                </div>

                {/* Name Input */}
                <div className="mb-3">
                    <input
                        type="text"
                        placeholder='Full Name'
                        value={userSignup.name}
                        onChange={(e) => setUserSignup({ ...userSignup, name: e.target.value })}
                        className='bg-amber-50 border border-amber-200 px-2 py-2 w-96 rounded-md outline-none placeholder-amber-200'
                    />
                </div>

                {/* Email Input */}
                <div className="mb-3">
                    <input
                        type="email"
                        placeholder='Email Address'
                        value={userSignup.email}
                        onChange={(e) => setUserSignup({ ...userSignup, email: e.target.value })}
                        className='bg-amber-50 border border-amber-200 px-2 py-2 w-96 rounded-md outline-none placeholder-amber-200'
                    />
                </div>

                {/* Password Input */}
                <div className="mb-3">
                    <input
                        type="password"
                        placeholder='Password'
                        value={userSignup.password}
                        onChange={(e) => setUserSignup({ ...userSignup, password: e.target.value })}
                        className='bg-amber-50 border border-amber-200 px-2 py-2 w-96 rounded-md outline-none placeholder-amber-200'
                    />
                </div>

                {/* Role Selector */}
                <div className="mb-5">
                    <label className="block mb-1 text-gray-700 font-medium">Select Role</label>
                    <select
                        value={userSignup.role}
                        onChange={(e) => setUserSignup({ ...userSignup, role: e.target.value })}
                        className='bg-amber-50 border border-amber-200 px-2 py-2 w-96 rounded-md outline-none'
                    >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                {/* Signup Button */}
                <div className="mb-5">
                    <button
                        type='button'
                        onClick={userSignupFunction}
                        className='bg-amber-500 hover:bg-amber-600 w-full text-white text-center py-2 font-bold rounded-md '
                    >
                        Signup
                    </button>
                </div>

                <div>
                    <h2 className='text-amber-950'>Have an account? <Link className=' text-amber-500 font-bold' to={'/login'}>Login</Link></h2>
                </div>

            </div>
        </div>
    );
}

export default Signup;
