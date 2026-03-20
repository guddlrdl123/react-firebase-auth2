// todo 입력값 처리하는 컴포넌트..
// input 요소를 주로 사용

import { addDoc, collection } from "firebase/firestore";
import { useState } from "react";
import { db } from "../getAuthConfig";
import { useAuth } from "../authcontext/AuthProvider";

const Input = () => {

    // dummy 사용자...
    // const user = { id: 'testuser', email: 'testuser@test.com', uid: '2134234da21' };
    const { user } = useAuth();

    const [text, setText] = useState(''); // input값 받아서 저장
    const today = new Date().toISOString().split('T')[0];
    const [startDate, setStartDate] = useState(today);
    const [endDate, setEndDate] = useState(today);
    
    // 저장을 firebase에 있는 firestore에 저장
    const handleAdd = async (e) => {
        e.preventDefault();
        // 인증 정보가 있을 경우 동작하게 검증 (할일 입력x 또는 사용자 계정 정보 없는 경우)
        if (!text.trim() || !user) return;
        try {
            const colRef = collection(db, 'artifacts', 'todo-project', 'users', user.uid, 'todos')
            await addDoc(colRef, {
                text,
                completed: false,
                createdAt: Date.now(),
                startDate,
                endDate,
                userEmail: user.email || 'Guest'
            });
            setText('');
        } catch (err) {
            console.error('데이터 추가 실패 : ', err);
        }
    }

    return (<>
        <form onSubmit={handleAdd} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 mb-10">
            
            <div className="flex flex-col gap-4">
                <input type="text" placeholder="오늘 계획이 있나요?" onChange={(e) => setText(e.target.value)}
                    value={text}
                    className="w-full p-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-indigo-500 outline-none transition-all font-bold text-slate-700"
                    />
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <label className="text-[10px] font-black text-slate-400 ml-2 mb-1 block uppercase">시작일</label>
                        <input className="w-full p-3 rounded-xl bg-slate-50 border-none outline-none text-sm text-slate-600"
                            type="date" value={startDate} onChange={(e)=>setStartDate(e.target.value)} />
                    </div>
                    <div className="flex-1">
                        <label className="text-[10px] font-black text-slate-400 ml-2 mb-1 block uppercase">종료일</label>
                        <input className="w-full p-3 rounded-xl bg-slate-50 border-none outline-none text-sm text-slate-600"
                            type="date" value={endDate} onChange={(e)=>setEndDate(e.target.value)} />
                    </div>
                </div>
                <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transition-all active:scale-[0.98] shadow">일정 추가하기</button>
            </div>
        </form>
    </>);
};

export default Input;