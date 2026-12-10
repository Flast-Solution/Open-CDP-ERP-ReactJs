import{r as p,bd as Q,R as U,j as e,C as A,aL as D,dm as B,a$ as T,b4 as H,b0 as I,aU as O,av as J,B as w,l as K}from"./index-hB9URiZK.js";import{b as z}from"./MyHooks-CTqUxjfP.js";import{g as M,c as $}from"./tools-DDRL27f0.js";import{L as V}from"./styles-DK4nv62B.js";import{P as E}from"./Pagination-DR-ufUQ5.js";import{F as W}from"./Table-Cy8Vd9ym.js";import{F as X}from"./FormContextCustom-BbHIHF9f.js";import{F as N}from"./index-CDybj9CP.js";import{R as Y,C as _}from"./row-Binb_5js.js";function ut({queryParams:t,onData:a}){const{f5List:n}=p.useContext(Q),[x,c]=p.useState(!0),[g,r]=p.useState(),s=p.useCallback(o=>{const{apiPath:u,...b}=o;c(!0),U.Get("/"+u,b).then(async({data:d,errorCode:m})=>{if(m!==200)return Promise.reject("Get not success from server .!");Promise.resolve(a(d)).then(r),c(!1)}).catch(d=>{console.log("[hook.useGetList] Error ",d),c(!1)})},[a]);return p.useEffect(()=>{s(t)},[t]),z(()=>{(n==null?void 0:n.apiPath)===t.apiPath&&s(t)},[n,t]),{data:g,loading:x}}const Z=({title:t="button.create",handleClick:a})=>e.jsx(A,{title:t,onClick:a,icon:e.jsx(D,{}),type:"primary"}),q=({columns:t,data:a,xScroll:n,pagination:x={},rowKey:c="id",hasCreate:g=!0,handleChangeQueryParams:r=()=>null,resource:s,queryParams:o,totalItems:u,setTableFilter:b,customClickCreate:d,customActions:m,expandable:y,...P})=>{const v=B(),f=T(),C=p.useCallback((j,l)=>`${l[0]}-${l[1]}/${j}`,[]),h=(j,l,i)=>{b(l),r(l)},S={total:u||0,pageSize:(o==null?void 0:o.limit)||10,current:(o==null?void 0:o.page)||1,showSizeChanger:!0,showQuickJumper:!1,showTotal:C,...x},F=(j,l)=>{r({page:j,limit:l})},R=()=>{d?d():f({search:v.search,hash:`${I}/${s}/create`})};return e.jsxs(V,{children:[e.jsxs("div",{className:"list-layout__pagination-top",children:[e.jsx(E,{...S,onChange:F}),e.jsx("div",{className:"list-layout__group-action",children:e.jsxs(H,{size:10,children:[m,g&&e.jsx(Z,{handleClick:R})]})})]}),e.jsx(W,{columns:t,dataSource:a,pagination:!1,rowKey:c,scroll:{x:n||1700},expandable:y,onChange:h,...P}),e.jsx("div",{className:"list-layout__pagination-bottom",children:e.jsx(E,{...S,onChange:F})})]})},tt=O.div`
  margin-bottom: 10px;
  .ant-form-item {
    margin-bottom: 10px !important;
  }
  .row-filter {
    .ant-form-item-control-input-content > input,
    .ant-select-selector,
    .ant-picker {
      border: 1px solid transparent;
      ${""}
      :hover, :focus {
        border: 1px solid ${({theme:t})=>t.palette.primary};
      }
    }
    .ant-form-item-label {
      display: none;
    }
    .ant-input-number,
    .ant-picker {
      width: 100%;
    }
    .ant-select-selection__rendered {
      height: 32px;
    }
    .ant-form-item-control {
      line-height: 32px;
    }
  }
  .clearButton {
    background: ${({theme:t})=>t.background.content};
    color: ${({theme:t})=>t.palette.primary};
    border: 1px solid ${({theme:t})=>t.palette.primary};
    box-sizing: border-box;
  }
  .row-action-bottom {
    display: flex;
    button {
      width: 50%;
      margin-bottom: 10px;
    }
    .filterButton {
      margin-right: 16px;
    }
  }
  .col-export-excel {
    text-align: right;
    .ant-btn {
      border-color: transparent !important;
    }
    .anticon {
      font-size: 22px;
    }
  }
`,et=({children:t,greyInput:a,onSubmitFilter:n=()=>null,onClearFilter:x=()=>null,responsiveFilter:c={xxl:20,xl:20,lg:18,md:24,xs:24},responsiveAction:g={xxl:4,xl:4,lg:6,md:24,xs:24},defaultQueryParams:r})=>{const[s]=N.useForm(),{t:o}=J(),u=()=>{s.validateFields().then(n)},b=()=>{s.resetFields(),x()};return p.useEffect(()=>{s.setFieldsValue(r)},[s,r]),e.jsx(tt,{className:a?"grey-input-filter":"default-input-filter",children:e.jsx(N,{form:s,autoComplete:"off",children:e.jsx(X.Provider,{value:{form:s,allowPressEnter:!0,handleSubmit:u},children:e.jsxs(Y,{gutter:16,className:"row-filter",children:[e.jsx(_,{...c,children:t}),e.jsxs(_,{...g,className:"row-action-bottom",children:[e.jsx(w,{type:"primary",className:"filterButton",onClick:u,children:o("button.filter")}),e.jsx(w,{className:"clearButton",onClick:b,children:o("button.clearFilter")})]})]})})})})},ot=(t,a)=>console.log("[component.RestLayout.RestList] "+t,a),dt=({onData:t=m=>m,beforeSubmitFilter:a=m=>m,filter:n,columns:x,apiPath:c="",useGetAllQuery:g,initialFilter:r,tabKey:s,resource:o,hasCreate:u=!0,tabProps:b="model",...d})=>{var l;let m=B(),y=T();const P=i=>{ot("table filter",i)},[v]=p.useState(M(m.search)),[f,C]=p.useState({...r,...v,apiPath:c,resource:o});z(()=>{K.isEmpty(r)||C(i=>({...i,...r}))},[]);const{data:h,loading:S}=g({queryParams:f,onData:t}),F=i=>{const L={...f,...i};C(L);const{apiPath:k,...G}=L;y({search:$(G)})},R=i=>{F({resource:o,page:1,...a(i)})},j=()=>{const i={apiPath:f.apiPath,resource:o,page:1,limit:10};C(i);const{apiPath:L,...k}=i;y({search:$(k)})};return e.jsxs("div",{children:[n&&e.jsx(et,{onSubmitFilter:R,onClearFilter:j,defaultQueryParams:v,children:n}),e.jsx(q,{resource:o,queryParams:f,handleChangeQueryParams:F,columns:x,hasCreate:u,data:(h==null?void 0:h.embedded)||[],totalItems:((l=h==null?void 0:h.page)==null?void 0:l.totalElements)??0,loading:S,setTableFilter:P,...d})]})};export{dt as R,ut as u};
