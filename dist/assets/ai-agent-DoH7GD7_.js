import{j as t,aU as n}from"./index-hB9URiZK.js";const e=n.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: calc(100vh - 170px);
  background-color: #f5f8fa;
  text-align: center;
`,c=n.img`
  width: 300px;
  margin-bottom: 24px;
`,r=n.p`
  font-size: 20px;
  color: #333;
`,i=n.p`
  font-size: 16px;
  color: #666;
`,s=n.a`
  background-color: #007bff;
  color: white;
  font-size: 16px;
  padding: 12px 24px;
  border-radius: 8px;
  &:hover {
    background-color: #0056b3;
  }
`,a=({message:o})=>t.jsxs(e,{children:[t.jsx(c,{src:"/img/404.png",alt:"404 Image"}),t.jsx(r,{children:"Yêu cầu không tìm thấy"}),t.jsx(i,{children:o||"Trang yêu cầu không tìm thấy. Vui lòng tìm kiếm lại."}),t.jsx(s,{href:"/",children:"Về trang chủ"})]}),l=()=>t.jsx(a,{message:"Chức năng đang được phát triển, chúng tôi rất mong được sự đóng góp của bạn !"});export{l as default};
