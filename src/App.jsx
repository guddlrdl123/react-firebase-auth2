import { Route, Routes } from "react-router-dom"
import TopNavi from "./components/TopNavi"
import FirebaseAuth from "./auth/FirebaseAuth"
import LoginStatus from "./auth/LoginStatus"
import Login from "./auth/Login"
import Join from "./auth/Join"
import TodoApp from "./todos/TodoApp"
import { AuthProvider } from "./authcontext/AuthProvider"
import FileUpload from "./storage/FileUpload"
import FileList from "./storage/FileList"

function App() {

  return (
    <>
      <AuthProvider>
      <TopNavi />
      <Routes>
        <Route path="/" element={<TodoApp />} />
        <Route path="/todo" element={<TodoApp /> } />
        <Route path="/getAuth" element={<FirebaseAuth />} />
        <Route path="/members" >
          <Route index element={<LoginStatus />} />
          <Route path="login" element={<Login />} />
          <Route path="join" element={<Join />} />
        </Route>
        {/* 파일 업로드 - react11-storage 프로젝트 */}
        <Route path="/upload" element={<FileUpload />} />
        <Route path="/filelists">
          <Route index element={<FileList />} />
          <Route path=":path" element={<FileList />} />
        </Route>
        
        </Routes>
          </AuthProvider>
        
    </>
  )
}

export default App
