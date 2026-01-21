import clinicConfig from '@/config/clinicConfig';

export const metadata = {
  title: `Insurance & Links | ${clinicConfig.name}`,
  description: 'Information about accepted insurance plans and helpful healthcare resources.',
};

export default function Insurance() {
  return (
    <section className="bg-white py-28 px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">Insurance & Helpful Links</h1>
          <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto my-2" />
          <p className="text-lg text-gray-700">Information regarding accepted insurance plans and trusted resources.</p>
        </header>

        <div className="bg-gray-50 rounded-2xl p-8 border space-y-4">
          <h2 className="text-2xl font-semibold">Accepted Insurance Plans</h2>
          <p className="text-gray-700">Please contact our office to confirm coverage.</p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 border space-y-4">
          <h2 className="text-2xl font-semibold">Helpful Links</h2>
          <p className="text-gray-700">External resources for patient education and support.</p>
        </div>
      </div>
    </section>
  );
}