import { useEffect } from "react"
import { addons, types, useGlobals, useParameter } from "storybook/manager-api"
import { themes } from "./themes"

try {
  const cachedTheme = window.localStorage.getItem("theme")

  if (cachedTheme) addons.setConfig({ theme: JSON.parse(cachedTheme) })
  else addons.setConfig({ theme: themes.light })
} catch {
  addons.setConfig({ theme: themes.light })
}

addons.register("storybook/color-mode", function (api) {
  addons.add("storybook/color-mode", {
    type: types.TOOL,
    match: ({ viewMode }) => viewMode === "story" || viewMode === "docs",
    render: function ColorMode() {
      const [globals] = useGlobals()
      const { colorMode } = globals
      const customThemes = useParameter("themes", themes)

      useEffect(() => {
        if (!colorMode) return

        const theme = customThemes[colorMode as keyof typeof customThemes]

        api.setOptions({ theme })

        window.localStorage.setItem("theme", JSON.stringify(theme))
      }, [colorMode, customThemes])

      return null
    },
    title: "Color mode",
  })
})
