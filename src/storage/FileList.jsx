import { deleteObject, getDownloadURL, listAll, ref } from "firebase/storage";
import { NavLink, useParams } from "react-router-dom";
import { storage } from "../getAuthConfig";
import { useEffect, useState } from "react";

const FileList = () => {

    // 파라미터 전달 가능.. :path 값을 전달 받을 수 있다.
    let params = useParams();
    let paramPath = (params.path === 'undifind') ? '' : params.path;

    // myPathRef : path로 전달받은 경로에 있는 파일 위치 지정...
    const myPathRef = ref(storage, paramPath);
    const [fileLists, setFileLists] = useState([]);
    // 렌더링 여부 결정(데이터 로드에 시간이 걸리는 경우에 사용)
    const [rendering, setRendering] = useState(false);

    // useEffect() 훅 사용한 데이터 로드...
    useEffect(() => {
        // 경로에 있는 파일 목록 정보를 저장.
        let fileRows = [];
        // 경로에 있는 모든 파일 목록을 불러옴
        listAll(myPathRef)
            .then((res) => {
                res.prefixes.forEach((folderRef) => {
                    fileRows.push(
                        <tr key={folderRef.name}>
                            <td><NavLink to={`./${folderRef.name}`}>{folderRef.name}</NavLink></td>
                            <td></td>
                            <td colSpan={2}>폴더명</td>
                        </tr>
                    );
                });
                res.items.forEach((itemRef) => {
                    const deleteRef = ref(myPathRef, itemRef.fullPath);
                    // 경로 상에 있는 이미지를 다운로드
                    getDownloadURL(ref(myPathRef, itemRef.name))
                        .then((url) => {
                            const img = document.getElementById(`img_${itemRef.name}`);
                            console.log(url);
                            img.setAttribute('src', url);
                            img.setAttribute('width', '200'); // 이미지 사이즈 줄이기
                        })
                        .catch((error) => {
                            console.error('이미지 다운로드 중 에러', error);
                        });
                    fileRows.push(
                        <tr key={itemRef.name}>
                            <td>{myPathRef.fullPath}</td>
                            <td><img id={`img_${itemRef.name}`} /></td>
                            <td>{itemRef.name}</td>
                            <td><button type="button" onClick={() => {
                                if (window.confirm('삭제할까요?')) {
                                    deleteObject(deleteRef).then(() => {
                                        console.log('파일 삭제 성공');
                                        setRendering(!rendering);
                                    })
                                        .catch((error) => {
                                            console.error('파일 삭제 실패', error);
                                        });
                                }
                            }}>삭제</button></td>
                        </tr>
                    );
                });
                console.log('res.prefixes.forEach() 실행시',fileRows);
                setFileLists(fileRows);
            })
        .catch((error) => {
            console.error('파일 목록 출력중 에러 발생', error);
        })
    }, [rendering, paramPath]);


    return (<>
        <h2>Storage - 목록 보기</h2>
        <p>현재 위치 : {myPathRef.fullPath}</p>
        <table border={1}>
            <thead>
            <tr>
                <th>경로명</th><th>이미지</th><th colSpan={2}>파일명</th>
            </tr>
            </thead>
            <tbody>
                {fileLists}
            </tbody>
        </table>
    </>);
};

export default FileList;