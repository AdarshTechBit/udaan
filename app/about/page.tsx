"use client" // Essential for using useState in Next.js/React

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Heart, TrendingUp, Languages } from "lucide-react" // Added Languages icon

// 1. Define your translations here
const translations = {
  en: {
    hero: {
      title: "About Udaan",
      subtitle: "Empowering rural India by connecting local workers with nearby job opportunities"
    },
    mission: {
      title: "Our Mission",
      p1: "Udaan was created to bridge the gap between rural workers and local employers. We believe that everyone deserves access to dignified work close to home, without the need to migrate to distant cities.",
      p2: "Our platform makes it easy for workers to find jobs that match their skills and for employers to discover reliable, local talent. By keeping work local, we help strengthen rural communities and reduce unnecessary migration."
    },
    values: {
      title: "Our Core Values",
      v1_title: "Accessibility",
      v1_desc: "Designed for everyone, regardless of literacy level or technical experience. Simple, icon-based interface that works on any phone.",
      v2_title: "Trust",
      v2_desc: "Building trust through verified profiles, ratings, and transparent communication between workers and employers.",
      v3_title: "Growth",
      v3_desc: "Helping rural communities thrive by creating local economic opportunities and reducing the need for migration."
    },
    impact: {
      title: "Making an Impact",
      desc: "Udaan is more than just a job platform. We're creating a movement to strengthen rural economies, keep families together, and provide dignified work opportunities for millions of Indians.",
      i1_title: "Local",
      i1_desc: "Jobs within your village or nearby areas",
      i2_title: "Simple",
      i2_desc: "Easy OTP login, no complicated forms",
      i3_title: "Fast",
      i3_desc: "Find work or hire in minutes, not days"
    }
  },
  hi: {
    hero: {
      title: "उड़ान के बारे में",
      subtitle: "स्थानीय कामगारों को पास के रोजगार के अवसरों से जोड़कर ग्रामीण भारत को सशक्त बनाना"
    },
    mission: {
      title: "हमारा लक्ष्य",
      p1: "उड़ान का निर्माण ग्रामीण श्रमिकों और स्थानीय नियोक्ताओं के बीच की खाई को पाटने के लिए किया गया था। हमारा मानना है कि हर किसी को घर के पास सम्मानजनक काम पाने का अधिकार है, बिना दूर शहरों में पलायन किए।",
      p2: "हमारा मंच श्रमिकों के लिए उनके कौशल के अनुसार काम खोजना और नियोक्ताओं के लिए भरोसेमंद स्थानीय प्रतिभा खोजना आसान बनाता है। काम को स्थानीय रखकर, हम ग्रामीण समुदायों को मजबूत करने और अनावश्यक पलायन को कम करने में मदद करते हैं।"
    },
    values: {
      title: "हमारे मूल मूल्य",
      v1_title: "सुलभता",
      v1_desc: "सभी के लिए डिज़ाइन किया गया, चाहे साक्षरता स्तर या तकनीकी अनुभव कुछ भी हो। सरल, आइकन-आधारित इंटरफ़ेस जो किसी भी फोन पर काम करता है।",
      v2_title: "भरोसा",
      v2_desc: "सत्यापित प्रोफाइल, रेटिंग और श्रमिकों और नियोक्ताओं के बीच पारदर्शी संचार के माध्यम से विश्वास बनाना।",
      v3_title: "विकास",
      v3_desc: "स्थानीय आर्थिक अवसर पैदा करके और पलायन की आवश्यकता को कम करके ग्रामीण समुदायों को आगे बढ़ने में मदद करना।"
    },
    impact: {
      title: "बदलाव लाना",
      desc: "उड़ान सिर्फ एक नौकरी का मंच नहीं है। हम ग्रामीण अर्थव्यवस्थाओं को मजबूत करने, परिवारों को साथ रखने और लाखों भारतीयों को सम्मानजनक काम के अवसर प्रदान करने के लिए एक आंदोलन बना रहे हैं।",
      i1_title: "स्थानीय",
      i1_desc: "आपके गाँव या आस-पास के क्षेत्रों में काम",
      i2_title: "सरल",
      i2_desc: "आसान OTP लॉगिन, कोई जटिल फॉर्म नहीं",
      i3_title: "तेज़",
      i3_desc: "मिनटों में काम खोजें या लोगों को काम पर रखें"
    }
  }
}

export default function AboutPage() {
  // 2. Add state for language (default is English)
  const [lang, setLang] = useState<"en" | "hi">("en")
  
  // Helper to easily access the current language text
  const t = translations[lang]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="border-b border-border bg-muted/30 py-12 md:py-20 relative">
        
        <div className="container mx-auto max-w-4xl px-4 text-center">
          {/* FIX: Button moved here (Centered above title) so it is clearly visible */}
          <div className="flex justify-center mb-8">
            <button 
                onClick={() => setLang(lang === "en" ? "hi" : "en")}
                className="flex items-center gap-2 px-5 py-2 bg-white border border-gray-300 rounded-full shadow-sm hover:bg-gray-50 transition-colors text-sm font-medium"
            >
                <Languages className="h-4 w-4" />
                {lang === "en" ? "हिंदी में पढ़ें" : "Read in English"}
            </button>
          </div>

          <h1 className="mb-6 text-balance text-4xl font-bold md:text-5xl">{t.hero.title}</h1>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            {t.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <img
                src="/rural-indian-village-community-working-together.jpg"
                alt="Rural community"
                className="h-auto w-full rounded-lg object-cover"
              />
            </div>
            <div className="flex flex-col justify-center space-y-6">
              <h2 className="text-3xl font-bold md:text-4xl">{t.mission.title}</h2>
              <p className="leading-relaxed text-muted-foreground">
                {t.mission.p1}
              </p>
              <p className="leading-relaxed text-muted-foreground">
                {t.mission.p2}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="border-y border-border bg-muted/30 py-12 md:py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">{t.values.title}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-semibold">{t.values.v1_title}</h3>
                <p className="leading-relaxed text-muted-foreground">
                  {t.values.v1_desc}
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                  <Heart className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="mb-3 text-xl font-semibold">{t.values.v2_title}</h3>
                <p className="leading-relaxed text-muted-foreground">
                  {t.values.v2_desc}
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-3 text-xl font-semibold">{t.values.v3_title}</h3>
                <p className="leading-relaxed text-muted-foreground">
                  {t.values.v3_desc}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">{t.impact.title}</h2>
          <p className="mb-12 leading-relaxed text-muted-foreground">
            {t.impact.desc}
          </p>
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="mb-2 text-4xl font-bold text-primary">{t.impact.i1_title}</div>
              <p className="text-sm text-muted-foreground">{t.impact.i1_desc}</p>
            </div>
            <div>
              <div className="mb-2 text-4xl font-bold text-secondary">{t.impact.i2_title}</div>
              <p className="text-sm text-muted-foreground">{t.impact.i2_desc}</p>
            </div>
            <div>
              <div className="mb-2 text-4xl font-bold text-accent">{t.impact.i3_title}</div>
              <p className="text-sm text-muted-foreground">{t.impact.i3_desc}</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}