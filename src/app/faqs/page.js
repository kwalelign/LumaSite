import clinicConfig from '@/config/clinicConfig';

export const metadata = {
  title: `FAQs | ${clinicConfig.name}`,
  description: 'Frequently asked questions about our endocrinology practice, appointments, insurance, prescriptions, and office policies.',
};

export default function FAQs() {
  return (
    <main className="bg-white py-28 px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">Frequently Asked Questions</h1>
          <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto my-2" />
          <p className="text-lg text-gray-700">Common questions about our endocrinology practice and patient care.</p>
        </header>

        <section className="space-y-6">
          {clinicConfig.faqs.map((faq, index) => (
            <article key={index} className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">{faq.question}</h2>
              <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}