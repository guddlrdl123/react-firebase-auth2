import { NavLink } from "react-router-dom";

const TopNavi = () => {

    return(
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex space-x-6 text-sm font-bold text-slate-600">
                <NavLink to="/todo">Todo</NavLink>&nbsp;&nbsp;
                <NavLink to="/getAuth">getAuth 테스트</NavLink>&nbsp;&nbsp;
                <NavLink to="/members">members 테스트</NavLink>&nbsp;&nbsp;
                {/* storage 사용 메뉴 */}
                <NavLink to="/upload">업로드</NavLink>
                <NavLink to="/filelists">목록 보기</NavLink>
            </div>
        </div>
    </nav>);
}

export default TopNavi;