import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="border-b border-border bg-muted/30 py-12 md:py-20">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h1 className="mb-6 text-balance text-4xl font-bold md:text-5xl">Privacy Policy</h1>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">Last updated: December 25, 2025</p>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="prose prose-gray max-w-none">
            <div className="space-y-8">
              <div>
                <h2 className="mb-4 text-2xl font-bold">Introduction</h2>
                <p className="leading-relaxed text-muted-foreground">
                  At Udaan, we are committed to protecting your privacy and personal information. This Privacy Policy
                  explains how we collect, use, and safeguard your data when you use our platform.
                </p>
              </div>

              <div>
                <h2 className="mb-4 text-2xl font-bold">Information We Collect</h2>
                <p className="mb-3 leading-relaxed text-muted-foreground">
                  We collect only the minimum information necessary to provide our services:
                </p>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>Phone number (for OTP verification and account creation)</li>
                  <li>Name and profile information (skills, location, expected wage)</li>
                  <li>Job postings and applications</li>
                  <li>Chat messages between workers and employers</li>
                  <li>Ratings and reviews (optional)</li>
                </ul>
              </div>

              <div>
                <h2 className="mb-4 text-2xl font-bold">How We Use Your Information</h2>
                <p className="mb-3 leading-relaxed text-muted-foreground">Your information is used to:</p>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>Create and manage your account</li>
                  <li>Match workers with suitable job opportunities</li>
                  <li>Enable communication between workers and employers</li>
                  <li>Improve our services and user experience</li>
                  <li>Send important notifications about your account or jobs</li>
                </ul>
              </div>

              <div>
                <h2 className="mb-4 text-2xl font-bold">Data Protection</h2>
                <p className="leading-relaxed text-muted-foreground">
                  We implement appropriate security measures to protect your personal information from unauthorized
                  access, alteration, disclosure, or destruction. Your phone number and personal details are kept
                  confidential and are never shared with third parties without your consent.
                </p>
              </div>

              <div>
                <h2 className="mb-4 text-2xl font-bold">Your Rights</h2>
                <p className="mb-3 leading-relaxed text-muted-foreground">You have the right to:</p>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>Access your personal data</li>
                  <li>Correct or update your information</li>
                  <li>Delete your account and associated data</li>
                  <li>Opt out of non-essential communications</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </div>

              <div>
                <h2 className="mb-4 text-2xl font-bold">Data Retention</h2>
                <p className="leading-relaxed text-muted-foreground">
                  We retain your personal information only for as long as necessary to provide our services and comply
                  with legal obligations. You can request deletion of your data at any time by contacting us.
                </p>
              </div>

              <div>
                <h2 className="mb-4 text-2xl font-bold">Third-Party Services</h2>
                <p className="leading-relaxed text-muted-foreground">
                  Udaan does not sell or share your personal information with third-party advertisers or marketers. We
                  may use trusted service providers to help us operate our platform, but they are bound by strict
                  confidentiality agreements.
                </p>
              </div>

              <div>
                <h2 className="mb-4 text-2xl font-bold">Contact Us</h2>
                <p className="leading-relaxed text-muted-foreground">
                  If you have any questions or concerns about this Privacy Policy or your data, please contact us at:
                </p>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Email: support@udaan.in
                  <br />
                  Phone: +91 1800-XXX-XXXX
                </p>
              </div>

              <div>
                <h2 className="mb-4 text-2xl font-bold">Changes to This Policy</h2>
                <p className="leading-relaxed text-muted-foreground">
                  We may update this Privacy Policy from time to time. We will notify you of any significant changes by
                  posting the new policy on this page and updating the "Last updated" date.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
