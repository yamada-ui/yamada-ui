import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,r as n}from"./iframe-BbSzNuGF.js";import{t as r}from"./react-Cgl6Awd6.js";import{Cn as i,_n as a}from"./props-CN3qezV_.js";import{t as o}from"./jsx-runtime-DGfbLYKy.js";import{g as s,h as c}from"./utils-DpGZpHIP.js";import{n as l,r as u,t as d}from"./theme-ChnSr6SV.js";import{r as f,t as p}from"./button-BZH3uKjm.js";import{r as m,t as h}from"./badge-Dx1-A-V9.js";import{i as g,n as _,r as v,t as y}from"./container-BdjSJFza.js";import{n as b,t as x}from"./for-CM5O4q21.js";import{n as S,t as C}from"./heading-Cyfh9c_a.js";import{n as w,t as T}from"./h-stack-3YzTXA-l.js";import{n as E,t as D}from"./v-stack-DhhRo22N.js";import{n as O,t as k}from"./tag-Bi-2yo9M.js";import{n as A,t as j}from"./wrap-BlCta__M.js";var M,N,P,F,I;function L(){return(L=e((()=>{M=r(),m(),f(),g(),b(),S(),w(),E(),O(),A(),n(),d(),a(),c(),N=o(),P={title:`Theme / Theming`},F=()=>{let e=(0,M.useMemo)(()=>({...l,themeSchemes:{blue:{semanticTokens:{colorSchemes:{primary:`blue`,secondary:`cyan`}}},pink:{semanticTokens:{colorSchemes:{primary:`pink`,secondary:`violet`}}},purple:{semanticTokens:{colorSchemes:{primary:`purple`,secondary:`green`}}}}}),[]),n=(0,M.useMemo)(()=>({...u,initialThemeScheme:`pink`}),[]);return(0,N.jsx)(t,{config:n,theme:e,children:(0,N.jsx)(()=>{let{changeThemeScheme:e,themeScheme:t}=s();return(0,N.jsxs)(D,{children:[(0,N.jsx)(T,{children:(0,N.jsx)(x,{each:[`base`,`pink`,`purple`,`blue`],children:t=>(0,N.jsxs)(p,{colorScheme:t===`base`?`mono`:t,onClick:()=>e(t),children:[i(t),` Theme`]},t)})}),(0,N.jsxs)(v,{children:[(0,N.jsx)(_,{children:(0,N.jsxs)(C,{children:[i(t),` Theme`]})}),(0,N.jsxs)(y,{gap:`md`,children:[(0,N.jsx)(j,{gap:`md`,children:(0,N.jsx)(x,{each:[`primary`,`secondary`,`info`,`success`,`warning`,`error`],children:e=>(0,N.jsx)(h,{colorScheme:e,children:e},e)})}),(0,N.jsx)(j,{gap:`md`,children:(0,N.jsx)(x,{each:[`primary`,`secondary`,`info`,`success`,`warning`,`error`],children:e=>(0,N.jsx)(k,{colorScheme:e,children:i(e)},e)})}),(0,N.jsx)(j,{gap:`md`,children:(0,N.jsx)(x,{each:[`primary`,`secondary`,`info`,`success`,`warning`,`error`],children:e=>(0,N.jsx)(p,{colorScheme:e,children:i(e)},e)})})]})]})]})},{})})},I=[`SwitchTheming`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`() => {
  const theme = useMemo(() => ({
    ...defaultTheme,
    themeSchemes: {
      blue: {
        semanticTokens: {
          colorSchemes: {
            primary: "blue",
            secondary: "cyan"
          }
        }
      },
      pink: {
        semanticTokens: {
          colorSchemes: {
            primary: "pink",
            secondary: "violet"
          }
        }
      },
      purple: {
        semanticTokens: {
          colorSchemes: {
            primary: "purple",
            secondary: "green"
          }
        }
      }
    }
  }), []);
  const config = useMemo(() => ({
    ...defaultConfig,
    initialThemeScheme: "pink" as ThemeScheme
  }), []);
  const App: FC = () => {
    const {
      changeThemeScheme,
      themeScheme
    } = useTheme<typeof theme>();
    return <VStack>
        <HStack>
          <For each={["base", "pink", "purple", "blue"] as const}>
            {themeScheme => <Button key={themeScheme} colorScheme={"base" === themeScheme ? "mono" : themeScheme} onClick={() => changeThemeScheme(themeScheme)}>
                {toTitleCase(themeScheme)} Theme
              </Button>}
          </For>
        </HStack>

        <Container.Root>
          <Container.Header>
            <Heading>{toTitleCase(themeScheme)} Theme</Heading>
          </Container.Header>

          <Container.Body gap="md">
            <Wrap gap="md">
              <For each={["primary", "secondary", "info", "success", "warning", "error"] as const}>
                {colorScheme => <Badge key={colorScheme} colorScheme={colorScheme}>
                    {colorScheme}
                  </Badge>}
              </For>
            </Wrap>

            <Wrap gap="md">
              <For each={["primary", "secondary", "info", "success", "warning", "error"] as const}>
                {colorScheme => <Tag key={colorScheme} colorScheme={colorScheme}>
                    {toTitleCase(colorScheme)}
                  </Tag>}
              </For>
            </Wrap>

            <Wrap gap="md">
              <For each={["primary", "secondary", "info", "success", "warning", "error"] as const}>
                {colorScheme => <Button key={colorScheme} colorScheme={colorScheme}>
                    {toTitleCase(colorScheme)}
                  </Button>}
              </For>
            </Wrap>
          </Container.Body>
        </Container.Root>
      </VStack>;
  };
  return <UIProvider config={config} theme={theme}>
      <App />
    </UIProvider>;
}`,...F.parameters?.docs?.source}}}})))()}L();export{F as SwitchTheming,I as __namedExportsOrder,P as default};