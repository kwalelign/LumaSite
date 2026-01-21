import clinicConfig from '@/config/clinicConfig';

export const metadata = {
  title: `Services | ${clinicConfig.name}`,
  description: 'Comprehensive endocrinology services including diabetes management, thyroid disorders, osteoporosis care, and metabolic syndrome treatment.',
};

export default function Services() {
  return (
    <main className="w-full bg-gray-50 py-28 px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <header className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Endocrinology Services</h1>
          <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto my-2" />
          <p className="text-gray-700 text-lg max-w-3xl mx-auto">
            We offer comprehensive endocrinology services to diagnose and treat hormonal disorders, diabetes, and metabolic conditions.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clinicConfig.services.map((service, index) => (
            <article key={index} className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
              <h2 className="text-2xl font-semibold mb-2">{service.title}</h2>
              <p className="text-gray-700">{service.description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}