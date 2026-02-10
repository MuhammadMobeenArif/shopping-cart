import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import MyContext from "../../context/MyContext";
import { toast } from "react-toastify"; // ✅ react-toastify
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, fireDB } from "../../firebase/FirebaseConfig";
import { query, where, collection, getDocs } from "firebase/firestore";
import Loader from "../../component/Loader";

const Login = () => {
    const { loading, setLoading } = useContext(MyContext);
    const navigate = useNavigate();

    const [userLogin, setUserLogin] = useState({
        email: "",
        password: ""
    });

    const adminEmail = "mobeen@mail.com"; // ✅ admin email

    /**========================================================================
     *                          User Login Function 
    *========================================================================**/
    const userLoginFunction = async () => {
        if (!userLogin.email || !userLogin.password) {
            toast.error("All Fields are required");
            return;
        }

        setLoading(true);
        try {
            const users = await signInWithEmailAndPassword(auth, userLogin.email, userLogin.password);

            // Fetch user data from Firestore
            try {
                const q = query(
                    collection(fireDB, "user"),
                    where('uid', '==', users.user.uid)
                );
                const querySnapshot = await getDocs(q);

                if (querySnapshot.empty) {
                    toast.error("User data not found");
                    setLoading(false);
                    return;
                }

                let userData = null;
                querySnapshot.forEach((doc) => userData = doc.data());

                localStorage.setItem("users", JSON.stringify(userData));

                setUserLogin({ email: "", password: "" });

                toast.success("Login Successfully");
                setLoading(false);

                // Navigate based on role
                if (userData.role === "user") {
                    navigate('/user-dashboard');
                } else if (userData.role === "admin" || userLogin.email === adminEmail) {
                    navigate('/admin-dashboard');
                }

            } catch (error) {
                console.log(error);
                setLoading(false);
                toast.error("Failed to fetch user data");
            }

        } catch (error) {
            console.log(error);
            setLoading(false);
            toast.error("Login Failed");
        }
    }

    return (
        <div className='flex justify-center items-center h-screen'>
            {loading && <Loader />}
            <div className="login_Form bg-amber-50 px-8 py-6 border border-amber-100 rounded-xl shadow-md">

                <div className="mb-5">
                    <h2 className='text-center text-2xl font-bold text-amber-500 '>
                        Login
                    </h2>
                </div>

                <div className="mb-3">
                    <input
                        type="email"
                        placeholder='Email Address'
                        value={userLogin.email}
                        onChange={(e) => setUserLogin({ ...userLogin, email: e.target.value })}
                        className='bg-amber-50 border border-amber-200 px-2 py-2 w-96 rounded-md outline-none placeholder-amber-200'
                    />
                </div>

                <div className="mb-5">
                    <input
                        type="password"
                        placeholder='Password'
                        value={userLogin.password}
                        onChange={(e) => setUserLogin({ ...userLogin, password: e.target.value })}
                        className='bg-amber-50 border border-amber-200 px-2 py-2 w-96 rounded-md outline-none placeholder-amber-200'
                    />
                </div>

                <div className="mb-5">
                    <button
                        type='button'
                        onClick={userLoginFunction}
                        className='bg-amber-500 hover:bg-amber-600 w-full text-white text-center py-2 font-bold rounded-md '
                    >
                        Login
                    </button>
                </div>

                <div>
                    <h2 className='text-black'>Don't Have an account <Link className=' text-amber-500 font-bold' to={'/signup'}>Signup</Link></h2>
                </div>

            </div>
        </div>
    );
}

export default Login;
