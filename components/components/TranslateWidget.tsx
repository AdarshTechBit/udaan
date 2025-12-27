"use client"
import { useEffect, useState } from "react"
import { Languages } from "lucide-react"

declare global {
  interface Window {
    google?: any
    googleTranslateElementInit?: () => void
  }
}

export function TranslateWidget() {
  const [showWidget, setShowWidget] = useState(false)

  useEffect(() => {
    // 1. Define the Google Translate Init function
    // @ts-ignore
    window.googleTranslateElementInit = () => {
      // @ts-ignore
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,hi", // Only English and Hindi
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
        },
        "google_translate_element"
      )
    }

    // 2. Load the Google Translate Script
    const script = document.createElement("script")
    script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
    script.async = true
    document.body.appendChild(script)
  }, [])

  return (
    <>
      {/* Custom Styles to make the Google Widget look cleaner */}
      <style jsx global>{`
        /* Hide the annoying top bar from Google */
        .goog-te-banner-frame { display: none !important; }
        body { top: 0px !important; }
        
        /* Style the dropdown container (small, left-bottom, non-overlapping) */
        .translate-wrapper {
          position: fixed;
          bottom: 18px;
          left: 18px;
          z-index: 800; /* lower than assistant widget (z-50 Tailwind) to avoid overlap */
          background: white;
          padding: 6px 8px;
          border-radius: 8px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.06);
          border: 1px solid #e6eef6;
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: sans-serif;
          min-width: 120px;
          max-width: 180px;
        }

        /* Hide the 'Powered by Google' branding if desired */
        .goog-logo-link { display: none !important; }
        .goog-te-gadget { color: transparent !important; }
        .goog-te-gadget .goog-te-combo {
          color: #333;
          border: 1px solid #ddd;
          padding: 2px 6px;
          border-radius: 6px;
          font-size: 13px;
          background: transparent;
        }

        /* Ensure the widget content wraps and stays compact */
        #google_translate_element select { max-width: 140px; }
      `}</style>

      {/* The Floating Widget */}
      <div className="translate-wrapper">
        <Languages className="h-5 w-5 text-blue-600" />
        <div id="google_translate_element"></div>
      </div>
    </>
  )
}