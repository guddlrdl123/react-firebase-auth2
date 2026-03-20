import { onAuthStateChanged } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../getAuthConfig";

/*
[순서]
1. Context 생성
2. Provider 생성
3. useContext로 context 불러오기
4. 
*/

// Context 생성.
const AuthContext = createContext();

// Context를 불러 사용하는 useContext를 같이 작성해서 내보냄
const useAuth = () => useContext(AuthContext);


// Provider 생성
const AuthProvider = ({ children }) => {
    
    // 사용자 정보
    const [user, setUser] = useState(null);
    // 리로드 여부 결정
    const [loading, setLoading] = useState(true);
    
    // 사용자 인증 정보는 firebase를 통해서 얻음
    useEffect(() => {
        // firebase auth를 이용한 인증 작업.
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            console.log(currentUser)
            setUser(currentUser);
            setLoading(false);
        })
        return () => unsubscribe();
    }, []);
    
    return (<AuthContext.Provider value={{user, loading}}>
        {children}
    </AuthContext.Provider>);
};


export {AuthContext , AuthProvider, useAuth};