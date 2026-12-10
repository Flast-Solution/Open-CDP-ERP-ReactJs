import{r as a,ab as f,j as e,aU as h,aN as i}from"./index-hB9URiZK.js";import{S as x}from"./SkuView-C1DtX0F-.js";import{F as S}from"./Table-Cy8Vd9ym.js";import{T as w}from"./index-hXKQK-rn.js";const{Text:u}=w,r={props:{colSpan:0}},D={props:{colSpan:4}},N=h.div`
	.main-row td:first-child {
		position: relative;
	}

	/* Đường viền nằm dưới cùng của ô STT (dưới dòng phụ) */
	.main-row td:first-child::after {
		content: "";
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;
		border-bottom: 1px solid #d9d9d9;
	}
`,R=({details:s})=>{const[d,g]=a.useState([]),c=a.useCallback(n=>{let t=[];if(f(n))return[];let o=0;for(let l of n){o++;let p={...l,isNoiDungMoRong:!1,key:`${o}-main`};t.push(p),t.push({isNoiDungMoRong:!0,key:`${o}-sub`,mSkuDetails:l.mSkuDetails})}return t},[]);a.useEffect(()=>{let n=c(s);g(n)},[s]);const m=[{title:"STT",dataIndex:"key",width:60,align:"center",render:(n,t,o)=>t.isNoiDungMoRong?{...r}:{children:Math.floor(o/2)+1,props:{rowSpan:2}}},{title:"Nội dung",key:"noidung",render:(n,t)=>t.isNoiDungMoRong?{children:e.jsx(x,{skuDetails:t.mSkuDetails}),...D}:e.jsx(u,{children:t.productName})},{title:"Số lượng",dataIndex:"quantity",align:"center",render:(n,t)=>t.isNoiDungMoRong?r:n},{title:"Đơn giá",dataIndex:"price",align:"center",render:(n,t)=>t.isNoiDungMoRong?r:e.jsxs(e.Fragment,{children:[i(n),t.discountAmount>0&&e.jsxs("strong",{children:[e.jsx("br",{}),"Giảm: (",i(t.discountAmount),") "]})]})},{title:"Thành tiền",dataIndex:"totalPrice",align:"center",render:(n,t)=>t.isNoiDungMoRong?r:e.jsx(u,{strong:!0,children:t.discountAmount>0?i(n-t.discountAmount):i(n)})}];return e.jsx(N,{children:e.jsx(S,{columns:m,dataSource:d,pagination:!1,bordered:!0,rowClassName:n=>n.isNoiDungMoRong?"sub-row":"main-row"})})};export{R as O};
