import clinicConfig from '@/config/clinicConfig';

export const metadata = {
  title: `New Patient Guide | ${clinicConfig.name}`,
  description: 'Important information for new patients including medication refill policies, appointment procedures, co-pays, and office policies.',
};

export default function NewPatientGuide() {
  return (
    <main className="bg-gray-50 py-28 px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        <header className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">New Patient Guide & Office Policies</h1>
          <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto my-2" />
          <p className="text-lg text-gray-700">Important information to help you prepare for your visit and understand our office procedures.</p>
        </header>

        <section className="bg-white rounded-2xl shadow-md border border-gray-200 p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Medication Refill Policy</h2>
          <ul className="space-y-3 text-gray-700 list-disc list-inside">
            <li>Refills are provided at follow up visits.</li>
            <li>Your provider will send the refill prescriptions electronically.</li>
            <li>If a refill is needed before your next appointment:
              <ul className="ml-8 mt-2 space-y-2 list-circle list-inside">
                <li>Contact your pharmacy and request they send an Electronic Refill Request.</li>
                <li>Please be advised it may take two business days to complete an electronic refill request.</li>
                <li>Controlled substances require a written prescription from your provider.</li>
              </ul>
            </li>
            <li><strong>Direct line for Medical Assistance:</strong> <a href="tel:4014905860" className="text-blue-600 hover:text-blue-700">(401) 490-5860</a></li>
          </ul>
        </section>

        <section className="bg-white rounded-2xl shadow-md border border-gray-200 p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Holiday Closure for {new Date().getFullYear()}</h2>
          <p className="text-gray-700 mb-4">Our office will be closed on the following holidays:</p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
            {clinicConfig.holidays.map((holiday, index) => (
              <li key={index} className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                {holiday}
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-blue-50 rounded-2xl border-2 border-blue-200 p-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Questions About Our Policies?</h2>
          <p className="text-gray-700 mb-4">If you have any questions about our office policies, please don't hesitate to contact us.</p>
          <div className="space-y-2">
            <p className="text-gray-700"><strong>Main Office:</strong> <a href={`tel:${clinicConfig.contact.mainPhone.replace(/\D/g, '')}`} className="text-blue-600 hover:text-blue-700 font-semibold">{clinicConfig.contact.mainPhone}</a></p>
            <p className="text-gray-700"><strong>Email:</strong> <a href={`mailto:${clinicConfig.contact.email}`} className="text-blue-600 hover:text-blue-700">{clinicConfig.contact.email}</a></p>
            <p className="text-gray-700"><strong>Fax:</strong> {clinicConfig.contact.fax}</p>
          </div>
        </section>
      </div>
    </main>
  );
}
