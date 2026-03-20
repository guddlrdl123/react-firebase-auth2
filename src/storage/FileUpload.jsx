import { ref, uploadBytes } from "firebase/storage";
import { storage } from "../getAuthConfig";
import { useState } from "react";

// firebase storage에 파일을 업로드하는 컴포넌트
const FileUpload = () => {

    // 업로드 대상 지정..
    const imageRef = ref(storage, 'images/fig3.jpg');
    // 경로 확인
    console.log('경로/파일명 : ', imageRef.fullPath, imageRef.name);
    console.log('parent경로 : ', imageRef.parent.fullPath);
    console.log('root 경로 : ', imageRef.root.fullPath);

    // 파일 경로 저장 state
    const [folder, setFolder] = useState('');
    const storageRef = ref(storage, (folder==='' ? '':'/'+folder))

    return (<>
        <h2>Stroage - 업로드</h2>
        <p>파일을 선택하면 즉시 업로드 됩니다.</p>
        폴더명 : <input type="text" name="folder" value={folder}
            onChange={(e) => setFolder(e.target.value)} />
        <input type="file" name='myfile' onChange={(e) => {
            const uploadRef = ref(storageRef, e.target.files[0].name);
            console.log('파일 이름 : ', e.target.name);
            console.log('파일 객체 : ', e.target.files[0]);
            uploadBytes(uploadRef, e.target.files[0]).then((snapshot) => {
                console.log('업로드 성공', snapshot);
            });
        }} />
    </>);
};

export default FileUpload;