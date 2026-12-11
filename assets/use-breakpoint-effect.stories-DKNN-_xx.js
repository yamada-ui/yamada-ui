import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{t}from"./react-Cgl6Awd6.js";import{B as n}from"./props-BDjPrzyH.js";import{t as r}from"./jsx-runtime-DGfbLYKy.js";import{v as i,y as a}from"./utils-Bi3j1BTv.js";import{n as o,t as s}from"./use-breakpoint-D879A0KY.js";import{n as c,t as l}from"./use-breakpoint-state-BABYbM5m.js";import{n as u,t as d}from"./box-BZCaM_nX.js";var f,p;function m(){return(m=e((()=>{f=t(),n(),i(),s(),p=(e,t)=>{let{config:n}=a(),r=o(),i=n.breakpoint?.direction??`down`;(0,f.useEffect)(()=>{e(r,i)},[r,i,...t])}})))()}var h,g,_,v;function y(){return(y=e((()=>{u(),m(),l(),h=r(),g={title:`Hooks / useBreakpointEffect`},_=()=>{let[e,t]=c({base:`desktop`,sm:`mobile`,md:`tablet`});return p(e=>{t(e===`sm`?`mobile`:e===`md`?`tablet`:`desktop`)},[]),(0,h.jsxs)(d,{bg:{base:`red.500`,sm:`purple.500`,md:`yellow.500`,lg:`green.500`,xl:`blue.500`},color:`white`,p:`md`,rounded:`l2`,transitionDuration:`moderate`,transitionProperty:`all`,children:[`The current device is "`,e,`"`]})},v=[`Basic`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => {
  const [device, setDevice] = useBreakpointState({
    base: "desktop",
    sm: "mobile",
    md: "tablet"
  });
  useBreakpointEffect(breakpoint => {
    if (breakpoint === "sm") setDevice("mobile");else if (breakpoint === "md") setDevice("tablet");else setDevice("desktop");
  }, []);
  return <Box bg={{
    base: "red.500",
    sm: "purple.500",
    md: "yellow.500",
    lg: "green.500",
    xl: "blue.500"
  }} color="white" p="md" rounded="l2" transitionDuration="moderate" transitionProperty="all">
      The current device is "{device}"
    </Box>;
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as Basic,v as __namedExportsOrder,g as default};