// TodoInput과 TodoList을 출력!!

import { Link } from "react-router-dom";
import { useAuth } from "../authcontext/AuthProvider";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";
import { signOut } from "firebase/auth";
import { auth } from "../getAuthConfig";

const TodoApp = () => {

    const { user } = useAuth();
    // const user = {id: 'testuser', email: 'testuser@test.com', uid: '2325d243255233'};
    console.log(user);
    //화면에 출력
    return(
    <div className="min-h-screen bg-slate-200 py-16 px-6">
        <div className="max-w-2xl mx-auto">
            {user ? (<>
            <header className="mb-12 flex flex-col md:flex-row justify-between items-center gap-6 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Planner</h1>
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">Firestore Cloud Sync</p>
                </div>
                <div className="flex items-center gap-4 border-l pl-6 border-slate-100">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-100">{user?.email ? user.email[0].toUpperCase() : 'G'}</div>
                    <div className="flex flex-col">
                        <span className="text-sm font-black text-slate-800">{user?.email || 'Guest Account'}</span>
                        <span className="text-[9px] font-mono text-slate-400 bg-slate-50 px-1 rounded truncate w-32">ID: {user?.id || 'Guest'}</span>
                        <button onClick={async () => {await signOut(auth)}} className="text-xs border-2 border-black-300 rounded-2xl bg-red-500 text-white hover:bg-red-400 transition-all active:scale-[0.9]" >로그아웃</button>
                    </div>
                </div>
            </header>
            <main>
                <TodoInput />
                <TodoList />
                    </main>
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
    </div>);
}

export default TodoApp;