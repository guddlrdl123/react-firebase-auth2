import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../getAuthConfig";
import { useAuth } from "../authcontext/AuthProvider";

const TodoList = () => {
    // dummy user
    // const user = { id: 'testuser', email: 'testuser@test.com', uid: '2134234da21' };
    const { user } = useAuth();
    // todos 항목을 읽어 저장하는 state
    const [todos, setTodos] = useState([]);

    // 외부에 있는 데이터를 로드할 때 사용하는 훅
    useEffect(() => {
        if (!user) return;
        const colRef = collection(db, 'artifacts', 'todo-project', 'users', user.uid, 'todos');
        const unsubscribe = onSnapshot(colRef, (snapshot) => {
            const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setTodos(list.sort((a, b) => b.createdAt - a.createdAt));
        });
        return ()=> unsubscribe
    }, [user]); // 의존성을 user로 둔 이유: 할일 목록은 사용자별로 구분 되어야 하기 때문

    // 만약 todos에 내용이 없다면?
    if (todos.length === 0) return <div className="py-20 text-center text-slate-300 font-bold border-2 border-dashed border-slate=200 rounded-[2.5rem]">현재 등록된 일정이 없습니다.</div>

    // 화면 출력
    return (<div>
        {todos.map(todo => <TodoItem key={todo.id} item={todo} />)}
    </div>);
};

export default TodoList;