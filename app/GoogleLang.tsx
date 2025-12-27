"use client"

import { useEffect } from "react"

export default function GoogleLang() {
  useEffect(() => {
    // @ts-ignore
    window.googleTranslateElementInit = () => {
      // @ts-ignore
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,hi",
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
        },
        "google_translate_element"
      )
    }

    const script = document.createElement("script")
    script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
    script.async = true
    document.body.appendChild(script)
  }, [])

  return (
    <div className="fixed bottom-5 right-5 z-50 bg-white p-2 rounded-full shadow-lg border border-gray-200 flex items-center gap-2">
      <span className="text-xl">🌐</span>
      <div id="google_translate_element"></div>
      
      <style jsx global>{`
        .goog-te-banner-frame { display: none !important; }
        body { top: 0px !important; }
        .goog-te-gadget-simple { background: white !important; border: none !important; padding: 0 !important; }
        .goog-te-gadget-icon { display: none !important; }
      `}</style>
    </div>
  )
}