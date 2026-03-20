import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../getAuthConfig";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const LoginStatus = () => {

    // 사용자 정보를 저장할 state 
    const [user, setUser] = useState(null);
    // 로그아웃을 했을 경우에 이동할 페이지(로그인 페이지)
    const navigate = useNavigate();

    // 인증 상태 정보를 얻기
    useEffect(() => {
        // 인증 상태 감시자 설정
        // onAuthStateChanged() => 인증 상태 모니터링 중에 변화가 있으면...
        // 인증 상태의 변화... 회원 가입, 로그인, 로그 아웃, 회원정보 변경... 
        // onValue()와 같이 특정 데이터를 모니터링하는 함수.  
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
        });
        // 언마운트 시 구독 해제
        return () => unsubscribe(); // 구독해지... 
    }, []);

    const handleLogout = () => {
        // 로그아웃은 signOut(auth) -> auth 사용자로 로그인처리한 정보를 불러옴. 
        signOut(auth).then(() => {
        // 로그아웃 성공 시 로그인 페이지로 이동
        navigate('/members/login');
        });
    };

    return (
        <div className="p-8 bg-slate-50 p-10">
        <div className="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center">
            {user ? (  // user 정보가 있는 경우... 
            <>
                <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-indigo-600 font-bold text-xl">
                {user.email ? user.email[0].toUpperCase() : 'U'}
                </div>
                <h2 className="text-xl font-bold mb-1">{user.email}</h2>
                <p className="text-slate-400 text-xs mb-6 font-mono">UID: {user.uid}</p>
                <button 
                onClick={handleLogout}
                className="w-full py-3 border border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-50 transition-all"
                >
                로그아웃
                </button>
            </>
            ) : (
            <div className="py-10">
                <p className="text-slate-500 mb-6 font-medium">로그인이 필요한 서비스입니다.</p>
                <Link to="/members/login" className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all">
                로그인하러 가기
                </Link>
            </div>
            )}
        </div>
        </div>
    );
};
export default LoginStatus;