import { useEffect } from "react"

interface PageMeta {
  title: string
  description: string
}

const SITE_NAME = "中国城市美食图谱"

export function usePageMeta({ description, title }: PageMeta) {
  useEffect(() => {
    const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`

    document.title = fullTitle
    setMeta("description", description)
    setMeta("og:title", fullTitle, "property")
    setMeta("og:description", description, "property")
    setMeta("og:site_name", SITE_NAME, "property")
    setMeta("og:type", "website", "property")
  }, [description, title])
}

function setMeta(name: string, content: string, attribute: "name" | "property" = "name") {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`)

  if (!element) {
    element = document.createElement("meta")
    element.setAttribute(attribute, name)
    document.head.appendChild(element)
  }

  element.content = content
}
