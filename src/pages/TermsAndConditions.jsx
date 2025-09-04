export default function TermsAndConditions() {
  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <h1 className="text-3xl font-bold mb-4">Terms and Conditions</h1>
      <p className="text-gray-700 mb-4">
        By using this service, you agree to comply with the terms of this agreement
        and the policies of the respective platforms (Facebook, Instagram, TikTok).
        You are responsible for obtaining and maintaining the necessary permissions
        for data access on any accounts you manage.
      </p>
      <h2 className="text-xl font-semibold mt-6 mb-2">Acceptable Use</h2>
      <ul className="list-disc pl-6 space-y-2 text-gray-700">
        <li>No misuse, scraping, or re-publication of personal data.</li>
        <li>Respect rate limits, platform terms, and user privacy rights.</li>
        <li>Do not circumvent security or access controls.</li>
      </ul>
      <h2 className="text-xl font-semibold mt-6 mb-2">Disclaimer</h2>
      <p className="text-gray-700">
        The service is provided "as is" without warranties. We are not responsible
        for outages or changes to third-party APIs that affect functionality.
      </p>
    </div>
  )
}


