export default function Policy() {
  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
      <p className="text-gray-700 mb-4">
        We collect and process publicly available comments and messages from supported
        platforms solely for the purpose of providing analytics, moderation and alerting
        features. Data is processed according to platform terms and applicable laws.
      </p>
      <h2 className="text-xl font-semibold mt-6 mb-2">Data Sources</h2>
      <ul className="list-disc pl-6 space-y-2 text-gray-700">
        <li>Facebook (public comments, page-managed assets)</li>
        <li>Instagram (public comments, business accounts where authorized)</li>
        <li>TikTok (public comments, authorized business accounts)</li>
      </ul>
      <h2 className="text-xl font-semibold mt-6 mb-2">Retention</h2>
      <p className="text-gray-700">
        Collected data is retained only as long as necessary for the service or as
        required by law. You may request deletion of your data where applicable.
      </p>
    </div>
  )
}
