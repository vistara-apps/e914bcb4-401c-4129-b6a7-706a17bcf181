export default function Loading() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-accent to-red-400 rounded-full flex items-center justify-center mb-4 mx-auto animate-pulse">
          <div className="w-8 h-8 bg-white rounded-full animate-ping"></div>
        </div>
        <h2 className="text-xl font-semibold text-fg mb-2">Loading CharityLotto DAO</h2>
        <p className="text-text-secondary">Connecting to Base network...</p>
      </div>
    </div>
  );
}
