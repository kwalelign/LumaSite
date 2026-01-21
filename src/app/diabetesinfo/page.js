import clinicConfig from '@/config/clinicConfig';

export const metadata = {
  title: `Diabetes Education | ${clinicConfig.name}`,
  description: 'Educational materials, resources, and articles for diabetes care and endocrinology health.',
};

export default function DiabetesInfo() {
  return (
    <section className="bg-gray-50 py-28 px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        <header className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">Diabetes Education & Resources</h1>
          <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto my-2" />
          <p className="text-lg text-gray-700">Educational materials and trusted resources for diabetes care.</p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow border p-6">
            <h2 className="text-xl font-semibold mb-3">Brochures & Handouts</h2>
            <p className="text-gray-700">Educational documents and downloadable resources.</p>
          </div>
          <div className="bg-white rounded-2xl shadow border p-6">
            <h2 className="text-xl font-semibold mb-3">Articles & Newsletters</h2>
            <p className="text-gray-700">Updates and educational articles related to diabetes care.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
