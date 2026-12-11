import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{i as t,n,o as r,r as i}from"./iframe-DxSWqHDD.js";import{t as a}from"./react-Cgl6Awd6.js";import{An as o,Dn as s}from"./props-BDjPrzyH.js";import{t as c}from"./jsx-runtime-DGfbLYKy.js";import{r as l,t as u}from"./button-BpYx3eHy.js";import{n as d,r as f}from"./loading-provider-CRF1hvcb.js";import{n as p,t as m}from"./wrap-vERg0U_L.js";var h,g,_,v,y,b,x;function S(){return(S=e((()=>{h=a(),r(),i(),s(),l(),p(),d(),g=c(),_={parameters:{layout:`centered`},title:`Theme / Loading`},v=()=>{let{background:e,page:t,screen:n}=f(),r=(0,h.useCallback)(async()=>{await o(5e3),n.finish()},[n]);return(0,h.useEffect)(()=>{r()},[r]),(0,g.jsxs)(m,{gap:`md`,children:[(0,g.jsx)(u,{onClick:()=>n.start(),children:`Start screen loading`}),(0,g.jsx)(u,{onClick:()=>t.start(),children:`Start page loading`}),(0,g.jsx)(u,{onClick:()=>e.start(),children:`Start background loading`})]})},y=()=>{let e=t({loading:{screen:{loadingCount:1}}});return(0,g.jsx)(n,{config:e,children:(0,g.jsx)(v,{})})},b=()=>{let e=t({loading:{background:{loadingScheme:`puff`},page:{loadingScheme:`dots`},screen:{loadingScheme:`grid`}}});return(0,g.jsx)(n,{config:e,children:(0,g.jsx)(v,{})})},x=[`LoadingCount`,`LoadingScheme`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
  const config = extendConfig({
    loading: {
      screen: {
        loadingCount: 1
      }
    }
  });
  return <UIProvider config={config}>
      <AsyncApp />
    </UIProvider>;
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`() => {
  const config = extendConfig({
    loading: {
      background: {
        loadingScheme: "puff"
      },
      page: {
        loadingScheme: "dots"
      },
      screen: {
        loadingScheme: "grid"
      }
    }
  });
  return <UIProvider config={config}>
      <AsyncApp />
    </UIProvider>;
}`,...b.parameters?.docs?.source}}}})))()}S();export{y as LoadingCount,b as LoadingScheme,x as __namedExportsOrder,_ as default};