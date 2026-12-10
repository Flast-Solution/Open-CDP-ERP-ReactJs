import{r as p,aO as h,aV as b,aW as C,aU as F,av as T,j as s,b as E,B as A,aL as O}from"./index-hB9URiZK.js";import{i as v,a as L,b as P,c as w,d as R,_ as B,e as I,f as N,g as $}from"./_getTag-BDBMqe8s.js";import{F as k}from"./FormContextCustom-BbHIHF9f.js";import{T as z}from"./index-hXKQK-rn.js";import{F as n}from"./index-CDybj9CP.js";function c(){return c=Object.assign?Object.assign.bind():function(t){for(var r=1;r<arguments.length;r++){var e=arguments[r];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t},c.apply(this,arguments)}const K=(t,r)=>p.createElement(h,c({},t,{ref:r,icon:b})),S=p.forwardRef(K);var V=N,q=B,D=R,M=L,U=v,W=P,G=I,H=w,J="[object Map]",Q="[object Set]",X=Object.prototype,Y=X.hasOwnProperty;function Z(t){if(t==null)return!0;if(U(t)&&(M(t)||typeof t=="string"||typeof t.splice=="function"||W(t)||H(t)||D(t)))return!t.length;var r=q(t);if(r==J||r==Q)return!t.size;if(G(t))return!V(t).length;for(var e in t)if(Y.call(t,e))return!1;return!0}var tt=Z;const st=C(tt),rt=F.div`
  .form-list {
    &__list-item {
      position: relative;
      padding: 15px;
      border: 2px dashed ${({theme:t})=>t.border.default};
      border-radius: 8px;
      margin-bottom: 20px;
    }
    &__remove-button {
      position: absolute;
      top: -10px;
      right: -10px;
      font-size: 25px;
    }
  }
`,ct=({children:t,name:r,showBtnInLeft:e=!0,textAddNew:o="Thêm mới",title:m,formatInitialValue:f=i=>i,defaultValueItem:d})=>{const{t:i}=T(),{record:x}=p.useContext(k),l=$(x,r),y=st(l)?[{}]:f(l);return s.jsxs(rt,{className:"form-list__list-wrapper",children:[m&&s.jsx(z.Title,{level:4,children:i(m)}),s.jsx("div",{className:"form-list__list",children:s.jsx(n.List,{name:r,initialValue:y,children:(g,{add:j,remove:u},{errors:_})=>s.jsxs(s.Fragment,{children:[g.map(a=>s.jsxs("div",{className:"form-list__list-item",children:[E.cloneElement(t,{field:a}),s.jsx(S,{className:"form-list__remove-button",onClick:()=>u(a.name)})]},a.key)),s.jsxs(n.Item,{children:[s.jsx("div",{style:{display:"flex",justifyContent:e?"flex-start":"flex-end"},children:s.jsx(A,{type:"dashed",onClick:()=>j(d),icon:s.jsx(O,{}),children:o})}),s.jsx(n.ErrorList,{errors:_})]})]})})})]})};export{ct as F};
