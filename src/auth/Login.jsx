import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../getAuthConfig";


const Login = () => {

    // email, password 
    // error, navigate
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');  
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            navigate('/members');
        } catch (err) {
            setError("로그인 실패 : ", err.message);
        }
    }

    return(
    <div className="flex items-center justify-center bg-slate-50 p-10">
        <form onSubmit={handleLogin} className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
            <h2 className="text-2xl font-black mb-6 text-slate-800">로그인</h2>
            {error && <p className="text-red-500 text-xs mb-4">{error}</p>}
            <div>
                <input type="email" placeholder="이메일" value={email} 
                className="w-full p-3 rounded-xl bg-slate-50 border outline-none focus:border-indigo-500 mb-2"
                    onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="비밀번호" value={password} 
                className="w-full p-3 rounded-xl bg-slate-50 border outline-none focus:border-indigo-500 mb-2"
                    onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit"
                className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all"
                >로그인하기</button>
            </div>
        </form>
        
    </div>);
}

export default Login;