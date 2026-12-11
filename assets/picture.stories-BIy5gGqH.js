import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{i as t,n,o as r,r as i}from"./iframe-DxSWqHDD.js";import{t as a}from"./react-Cgl6Awd6.js";import{C as o,Qt as s,cr as c,tn as l,w as u}from"./props-BDjPrzyH.js";import{t as d}from"./jsx-runtime-DGfbLYKy.js";import{d as f,f as p,v as m,y as h}from"./utils-Bi3j1BTv.js";import{n as g,t as _}from"./image-nC3h1ZQe.js";var v,y,b,x,S;function C(){return(C=e((()=>{v=a(),f(),o(),m(),l(),g(),y=d(),b=(e,t)=>{let n=``;return e?(n=`(min-width: ${e}px)`,t&&(n+=` and (max-width: ${t}px)`)):n=`(max-width: ${t}px)`,n},x=({children:e,enableSorting:t=!0,sources:n=[],pictureProps:r,...i})=>{let a=h(),{queriesObj:o}=a.breakpoints,{direction:l,identifier:d=`@media screen`}=a.config.breakpoint??{},f=d===`@media screen`?`@media screen and `:`${d} `,m=(0,v.useCallback)((e,t)=>{let n=l===`up`?`minW`:`maxW`;return c(e[n])&&!c(t[n])?-1:!c(e[n])&&c(t[n])?1:l===`up`?Number(t.minW)-Number(e.minW):Number(e.maxW)-Number(t.maxW)},[l]),g=(0,v.useMemo)(()=>{let e=n.map(({maxW:e,media:t,minW:n,...r})=>{if(t){let{maxW:e,minW:n,query:i}=o[t]??{};return i&&(t=i.replace(f,``)),{...r,maxW:e,media:t,minW:n}}return n&&=s(u(a)(`sizes`,n)),e&&=s(u(a)(`sizes`,e)),t=b(n,e),{...r,maxW:e,media:t,minW:n}});return t?e.sort(m):e},[n,t,a,o,f,m]),x=(0,v.useMemo)(()=>g.map(({maxW:e,minW:t,...n},r)=>(0,y.jsx)(p.source,{...n},r)),[g]);return(0,y.jsx)(p.picture,{...r,children:e??(0,y.jsxs)(y.Fragment,{children:[x,(0,y.jsx)(_,{...i})]})})},S=({media:e,...t})=>{let{breakpoints:n,config:r}=h(),{queriesObj:i}=n,{identifier:a=`@media screen`}=r.breakpoint??{},o=a===`@media screen`?`@media screen and `:`${a} `,{query:s}=e?i[e]??{}:{};return s&&(e=s.replace(o,``)),(0,y.jsx)(p.source,{media:e,...t})}})))()}var w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{r(),i(),g(),C(),w=d(),T={component:x,title:`Components / Picture`},E=()=>(0,w.jsxs)(x,{children:[(0,w.jsx)(S,{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_4.png`,media:`md`}),(0,w.jsx)(S,{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_3.png`,media:`lg`}),(0,w.jsx)(S,{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_2.png`,media:`xl`}),(0,w.jsx)(_,{src:`https://dragon-ball-official.com/assets/img/intro/intro_1.png`,alt:`ドラゴンボール`,maxW:`full`,w:`xl`})]}),D=()=>(0,w.jsx)(x,{src:`https://dragon-ball-official.com/assets/img/intro/intro_1.png`,alt:`ドラゴンボール`,maxW:`full`,sources:[{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_2.png`,media:`xl`},{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_3.png`,media:`lg`},{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_4.png`,media:`md`}],w:`xl`}),O=()=>{let e=t({breakpoint:{direction:`up`}});return(0,w.jsx)(n,{config:e,children:(0,w.jsx)(x,{src:`https://dragon-ball-official.com/assets/img/intro/intro_1.png`,alt:`ドラゴンボール`,maxW:`full`,sources:[{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_2.png`,media:`xl`},{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_3.png`,media:`lg`},{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_4.png`,media:`md`}],w:`xl`})})},k=()=>(0,w.jsx)(x,{src:`https://dragon-ball-official.com/assets/img/intro/intro_1.png`,alt:`ドラゴンボール`,maxW:`full`,sources:[{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_6.png`,media:`(max-width: 480px)`},{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_5.png`,maxW:`3xl`},{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_3.png`,maxW:`976px`},{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_2.png`,maxW:1280}],w:`xl`}),A=()=>(0,w.jsx)(x,{src:`https://dragon-ball-official.com/assets/img/intro/intro_1.png`,alt:`ドラゴンボール`,enableSorting:!1,maxW:`full`,sources:[{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_3.png`,media:`lg`},{srcSet:`https://dragon-ball-official.com/assets/img/intro/intro_2.png`,media:`(max-width: 1280px)`}],w:`xl`}),j=[`Basic`,`PropsPattern`,`Direction`,`CustomMedia`,`DisableSorting`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`() => {
  return <Picture>
      <Source srcSet="https://dragon-ball-official.com/assets/img/intro/intro_4.png" media="md" />
      <Source srcSet="https://dragon-ball-official.com/assets/img/intro/intro_3.png" media="lg" />
      <Source srcSet="https://dragon-ball-official.com/assets/img/intro/intro_2.png" media="xl" />
      <Image src="https://dragon-ball-official.com/assets/img/intro/intro_1.png" alt="ドラゴンボール" maxW="full" w="xl" />
    </Picture>;
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`() => {
  return <Picture src="https://dragon-ball-official.com/assets/img/intro/intro_1.png" alt="ドラゴンボール" maxW="full" sources={[{
    srcSet: "https://dragon-ball-official.com/assets/img/intro/intro_2.png",
    media: "xl"
  }, {
    srcSet: "https://dragon-ball-official.com/assets/img/intro/intro_3.png",
    media: "lg"
  }, {
    srcSet: "https://dragon-ball-official.com/assets/img/intro/intro_4.png",
    media: "md"
  }]} w="xl" />;
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`() => {
  const config = extendConfig({
    breakpoint: {
      direction: "up"
    }
  });
  return <UIProvider config={config}>
      <Picture src="https://dragon-ball-official.com/assets/img/intro/intro_1.png" alt="ドラゴンボール" maxW="full" sources={[{
      srcSet: "https://dragon-ball-official.com/assets/img/intro/intro_2.png",
      media: "xl"
    }, {
      srcSet: "https://dragon-ball-official.com/assets/img/intro/intro_3.png",
      media: "lg"
    }, {
      srcSet: "https://dragon-ball-official.com/assets/img/intro/intro_4.png",
      media: "md"
    }]} w="xl" />
    </UIProvider>;
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`() => {
  return <Picture src="https://dragon-ball-official.com/assets/img/intro/intro_1.png" alt="ドラゴンボール" maxW="full" sources={[{
    srcSet: "https://dragon-ball-official.com/assets/img/intro/intro_6.png",
    media: "(max-width: 480px)"
  }, {
    srcSet: "https://dragon-ball-official.com/assets/img/intro/intro_5.png",
    maxW: "3xl"
  }, {
    srcSet: "https://dragon-ball-official.com/assets/img/intro/intro_3.png",
    maxW: "976px"
  }, {
    srcSet: "https://dragon-ball-official.com/assets/img/intro/intro_2.png",
    maxW: 1280
  }]} w="xl" />;
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`() => {
  return <Picture src="https://dragon-ball-official.com/assets/img/intro/intro_1.png" alt="ドラゴンボール" enableSorting={false} maxW="full" sources={[{
    srcSet: "https://dragon-ball-official.com/assets/img/intro/intro_3.png",
    media: "lg"
  }, {
    srcSet: "https://dragon-ball-official.com/assets/img/intro/intro_2.png",
    media: "(max-width: 1280px)"
  }]} w="xl" />;
}`,...A.parameters?.docs?.source}}}})))()}M();export{E as Basic,k as CustomMedia,O as Direction,A as DisableSorting,D as PropsPattern,j as __namedExportsOrder,T as default};