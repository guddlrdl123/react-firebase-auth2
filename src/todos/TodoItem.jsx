// todo 항목을 출력하는 역할
// - 출력된 내용에 토글로 완료 여부 체크, 삭제

import { deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "../getAuthConfig";
import { useAuth } from "../authcontext/AuthProvider";

const TodoItem = ({ item }) => {
    const { user } = useAuth();
    if (!item) return null;
    // dummy user info
    // const user = { id: 'testuser', email: 'testuser@test.com', uid: '2134234da21' };
    

    // 날짜 지남 확인(overdue) - 1. 완료 여부 확인, 2. 종료 날짜 오늘과 비교시 작다
    const today = new Date().toISOString().split('T')[0];
    const isOverdue = !item.completed && item.endDate < today;

    // 토글 동작(완료 여부)
    const toggleStatus = async () => {
        const docRef = doc(db, 'artifacts', 'todo-project', 'users', user.uid, 'todos', item.id);
        await updateDoc(docRef, {completed: !item.completed})
    }

    // 항목 삭제
    const removeItem = async () => {
        const docRef = doc(db, 'artifacts', 'todo-project', 'users', user.uid, 'todos', item.id);
        await deleteDoc(docRef)
    }

    return (
  <div className={`flex items-center justify-between p-5 rounded-3xl border transition-all mb-4 ${isOverdue ? 'bg-rose-50 border-rose-100' : 'bg-white border-slate-50 shadow-sm'}`}>
    <div className="flex items-start gap-4">
      <button onClick={toggleStatus}
        className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
          item?.completed
            ? 'bg-indigo-500 border-indigo-500 text-white'
            : 'bg-white border-gray-300'
        }`}>
        ✓
      </button>
      <div>
        <h4
          className={`text-lg font-bold ${
            item.completed ? "line-through text-slate-400" : "text-slate-800"
          }`}
        >
          {item.text}
        </h4>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
            {item.startDate} ~ {item.endDate}
          </span>
        </div>
      </div>
    </div>
    <button onClick={removeItem}
      className="text-slate-300 hover:text-rose-500 p-2 transition-colors">삭제</button>
  </div>
);
};

export default TodoItem;