import clinicConfig from '@/config/clinicConfig';

export const metadata = {
  title: `About Us | ${clinicConfig.name}`,
  description: `Founded in ${clinicConfig.foundedYear}, we are Rhode Island's largest private endocrinology practice. Learn about our board-certified specialists and comprehensive care.`,
};

export default function AboutUs() {
  return (
    <article className="w-full bg-gray-50 py-28 px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-12">
        <header className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About {clinicConfig.name}
          </h1>
          <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto my-2" />
        </header>

        <section className="bg-white rounded-2xl p-8 shadow-md border border-gray-200">
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            <strong>{clinicConfig.name}</strong>, founded in June {clinicConfig.foundedYear}, is the largest private medical practice in Rhode Island specializing in endocrine disorders.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            If you're looking for an endocrinologist, here are a few reasons to consider choosing us:
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {clinicConfig.aboutReasons.map((reason, index) => (
            <article key={index} className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">{reason.title}</h2>
              <p className="text-gray-700 leading-relaxed">{reason.text}</p>
            </article>
          ))}
        </section>
      </div>
    </article>
  );
}
