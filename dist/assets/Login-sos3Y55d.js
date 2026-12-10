import{aU as p,j as e,aX as l,r as c,R as m,aY as x,av as g,aM as u,C as h}from"./index-hB9URiZK.js";import{F as o}from"./FormInput-DGJzr4Ew.js";import{F as s}from"./index-CDybj9CP.js";import"./FormContextCustom-BbHIHF9f.js";import"./row-Binb_5js.js";const f=p.div`
  .layout {
    min-height: 100vh;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    padding: 24px;
    background-color: white;
    @media only screen and (max-width: 920px) {
      display: block;
    }
  }

  .auth-service-layout {
    &__logo {
      width: 386.15px;
      @media only screen and (max-width: 480px) {
        width: 100%;
      }
    }
    &__content {
      margin-top: 130px;
      @media only screen and (max-height: 880px) {
        margin-top: auto;
      }
    }
    &__title-wrapper {
      margin-bottom: 76px;
      @media only screen and (max-width: 920px), (max-height: 700px) {
        margin-top: 50px;
      }
    }
    &__main-title {
      font-size: 48px;
      font-weight: bold;
      line-height: 1;
      margin-bottom: 16px;
      color: ${({theme:t})=>t.color.deepCove};
    }
    &__min-title {
      font-size: 24px;
      font-weight: 700;
      color: ${({theme:t})=>t.color.deepCove};
      line-height: 1;
    }
    &__icon-success {
      color: ${({theme:t})=>t.color.green};
      font-size: 60px;
      margin: auto;
    }
  }
  .actions {
    display: flex;
    justify-content: flex-end;
  }
  .forgot-password {
    font-size: 14px;
    font-weight: 500;
  }
  .btn-auth {
    margin-top: 30px;
    button {
      font-weight: 700;
    }
    @media only screen and (max-width: 920px), (max-height: 600px) {
      margin-top: 50px;
    }
  }
  .main-img {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 20px;
    background: white;
    background-position: bottom right;
    background-repeat: no-repeat;
    height: 100%;
    @media only screen and (max-width: 920px) {
      display: none;
    }
    #logo {
      position: absolute;
      top: 4.09836066%;
      left: 6.80555556%;
    }
    #content {
      width: 100%;
      max-width: 637px;
    }
    #intro {
      position: absolute;
      bottom: 6.96721311%;
      right: 9.02777778%;
      width: 73.1944444%;
      max-width: calc(100% - 65px);
      padding-left: 15px;
    }
  }

  .main-content {
    background-color: white;
    padding: 32px 75px;
    text-align: left;
    display: flex;
    flex-direction: column;
    @media only screen and (max-width: 920px) {
      padding: 0;
      width: 100%;
    }
    @media only screen and (max-height: 600px) {
      padding-top: 0;
    }
  }
  .ant-form-item-children {
    display: block;
  }
  .ant-divider-horizontal.ant-divider-with-text {
    color: #e8e8e8;
  }
  .ant-divider {
    color: #e8e8e8;
  }
  .ant-input-prefix {
    margin-right: 8px;
  }
  .ant-form-item-label {
    padding-bottom: 3px;
    label {
      font-size: 16px;
      font-weight: bold;
      color: ${({theme:t})=>t.color.deepCove};
      line-height: 24px;

      &::after {
        display: none !important;
      }
    }
  }
  .ant-form-item-control-input-content {
    input {
      color: ${({theme:t})=>t.color.deepCove};
      padding: 12px 16px;

      &::placeholder {
        color: ${({theme:t})=>t.text.grey3};
      }
    }
  }
  .ant-row {
    &:nth-child(2) {
      margin-bottom: 16px;
    }
  }
  .ant-input-affix-wrapper-lg {
    padding: 12px 16px;

    input {
      padding: 0;
    }
  }
  @media only screen and (max-width: 576px), (max-height: 600px) {
    .auth-service-layout {
      &__main-title {
        font-size: 30px;
      }
      &__min-title {
        font-size: 12px;
      }
    }
  }
`,{Content:y}=l,w=({children:t})=>e.jsx(f,{children:e.jsxs(l,{className:"layout",children:[e.jsx(y,{className:"main-img",children:e.jsx("img",{src:"/img-intro-login.png",id:"content",alt:"Content Auth"})}),e.jsxs("div",{className:"main-content",children:[e.jsx("img",{alt:"",src:"/logo.png",className:"auth-service-layout__logo"}),e.jsx("div",{className:"auth-service-layout__content",children:t})]})]})});function b(){const[t,i]=c.useState(!1);return{login:r=>{i(!0),m.Post("/auth/sign-in",r).then(({data:a,success:d})=>{d&&x.setSession(a),i(!1)}).catch(a=>{i(!1)})},loading:t}}function v(){const{login:t}=b(),{t:i}=g(),[n]=s.useForm();return e.jsxs("div",{children:[e.jsxs("div",{className:"auth-service-layout__title-wrapper",children:[e.jsx("div",{className:"auth-service-layout__main-title",children:i("login.title")}),e.jsx("div",{className:"auth-service-layout__min-title",children:i("login.botTitle")})]}),e.jsxs(s,{layout:"vertical",onFinish:t,form:n,children:[e.jsx(o,{name:"username",label:"input.email.label",placeholder:"login.enterYourEmail",required:!0,messageRequire:"input.email.validateMsg.required",rules:[{type:"text",message:i("input.email.validateMsg.invalid")}],size:"large"}),e.jsx(o,{name:"password",label:"input.password.label",placeholder:"login.enterYourPassword",required:!0,messageRequire:"input.password.validateMsg.required",ContentComponent:u.Password,size:"large"}),e.jsx("div",{className:"btn-auth",children:e.jsx(h,{htmlType:"submit",title:"Đăng nhập"})})]})]})}function q(){return e.jsx(w,{children:e.jsx(v,{})})}export{q as default};
