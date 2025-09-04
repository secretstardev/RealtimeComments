export default function ServiceDescription() {
  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <h1 className="text-3xl font-bold mb-4">Real-time Social Comments Service</h1>
      <p className="text-gray-700 mb-4">
        This application ingests comments in real time from major social media platforms,
        including Facebook, Instagram, and TikTok. It provides a unified view of incoming
        messages, enabling moderation, analytics, and alerting workflows.
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700">
        <li>Live ingestion via platform webhooks/streams</li>
        <li>Deduplication and source attribution</li>
        <li>Filtering by keyword, sentiment, and user attributes</li>
        <li>Export and API access for downstream systems</li>
      </ul>
    </div>
  )
}


