import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../getAuthConfig";

const Join = () => {

    // email, password
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');  
    const [error, setError] = useState('');
    const navigate = useNavigate();  // 회원 가입후에 로그인으로 이동

    const handleJoin = async (e) => {
        e.preventDefault();
        try{
            await createUserWithEmailAndPassword(auth, email, password)
            navigate("/members/login");
        }catch(err) {
            setError("회원가입 실패 : ", err.message);
        }
    }



    return(
    <div className="flex item-center justify-center bg-slate-50 p-10">
        <form onSubmit={handleJoin}
            className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
            <h2 className="text-2xl font-black mb-6">회원가입</h2>
            {error && <p className="text-red-500 text-xs mb-4">{error}</p>}
            <div className="space-y-4">
                <input className="w-full p-3 rounded-xl bg-slate-50 border outline-none focus:border-indio-500 mb-2"
                    type="email" placeholder="이메일" value={email}
                    onChange={(e) => setEmail(e.target.value)} required /><br />
                <input className="w-full p-3 rounded-xl bg-slate-50 border outline-none focus:border-indio-500 mb-2"
                    type="password" placeholder="비밀번호" value={password}
                    onChange={(e) => setPassword(e.target.value)} required /><br />
                <button 
                className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all"
                type="submit">가입하기</button>
            </div>
        </form>
    </div>);
};

export default Join;