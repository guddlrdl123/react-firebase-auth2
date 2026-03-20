import { useState } from "react";
import { auth } from "../getAuthConfig";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";

const FirebaseAuth = () => {

    console.log("auth", auth);

    // email, password
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [userInfo, setUserInfo] = useState({});

    const registUser = async (userEmail, userPassword) => (
        // 회원 생성. 
        // firebase auth 함수 : createUserWithEmailAndPassword(auth, email, password)
        await createUserWithEmailAndPassword(auth, userEmail, userPassword)
        .then((user) => {
            console.log(user);
        }).catch((error) => console.error(error))
    )


    const loginUser = async (userEmail, userPassword) => (
        // 회원 로그인
        // firbae auth 함수 : signInWithEmailAndPassword(auth, email, password);
        await signInWithEmailAndPassword(auth, userEmail, userPassword)
        .then((user) => console.log("login : ", setUserInfo(user.user))).catch(error => console.log("에러 : ",error))
    ) 


    return(<>
        <h3>현재 로그인 사용자 email : {userInfo.email}</h3>
        <p> 사용자 uid : {userInfo.uid}</p>
        <div className="flex items-center justify-center bg-slate-50 p-10 border">
            <form onSubmit={(e) =>{
                e.preventDefault();
                registUser(email, password);
            }}>
                <label>
                이메일 : <input type="text" name="email" 
                        onChange={(e) => setEmail(e.target.value)}/>
                </label>

                <label>
                비밀번호 : <input type="test" name="password" 
                        onChange={(e) => setPassword(e.target.value)}/>
                </label>
                <br></br><br></br>
                <button type="submit">가입</button>
            </form>
        </div>
        <div className="flex items-center justify-center bg-slate-50 p-10 border">
            <form onSubmit={(e) => {
                e.preventDefault();
                loginUser(email, password);
            }}>
                <label>
                이메일 : <input type="text" name="email" 
                        onChange={(e) => setEmail(e.target.value)}/>
                </label>
                <label>
                비밀번호 : <input type="test" name="password" 
                        onChange={(e) => setPassword(e.target.value)}/>
                </label>
                <br /><br />
                <button type="submit">로그인</button>&nbsp;&nbsp;
                <button type="button" onClick={() => {
                    signOut(auth);
                    setUserInfo({});
                }}>로그아웃</button>
            </form>
        </div>
            
    </>);
};

export default FirebaseAuth;