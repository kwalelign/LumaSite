import Image from 'next/image';
import clinicConfig from '@/config/clinicConfig';

export const metadata = {
  title: `Our Providers | ${clinicConfig.name}`,
  description: `Meet our board-certified endocrinologists. Consistently rated among Rhode Island's "Top Docs" with academic appointments at Brown University Medical School.`,
};

export default function Providers() {
  return (
    <main className="w-full bg-gray-50 py-28 px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-20">
        <header className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Meet Our Providers</h1>
          <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto my-2" />
          <p className="text-gray-700 text-lg max-w-3xl mx-auto">
            Our board-certified endocrinologists are consistently rated among Rhode Island's "Top Docs" and hold academic appointments at Brown University Medical School.
          </p>
        </header>

        <section>
          <div className="flex flex-col gap-16">
            {clinicConfig.providers.map((doc, i) => {
              const isEven = i % 2 === 0;
              return (
                <article key={i} className={`flex flex-col md:flex-row items-start gap-8 ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className="md:w-1/3 flex justify-center flex-shrink-0">
                    <Image src={doc.image} alt={`${doc.name}, ${doc.specialty} specialist`} width={256} height={256} className="rounded-2xl object-cover shadow-lg border border-gray-200" />
                  </div>

                  <div className="md:w-2/3 bg-white p-8 rounded-2xl shadow-md border border-gray-200">
                    <h2 className="text-2xl font-semibold mb-3 text-gray-900">{doc.name}</h2>
                    <p className="text-blue-700 font-medium mb-4">{doc.specialty}</p>
                    
                    <div className="space-y-3 text-gray-700">
                      <div>
                        <strong className="text-gray-900">Education:</strong>
                        <p className="mt-1">{doc.education}</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">Training:</strong>
                        <p className="mt-1">{doc.training}</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">Board Certification:</strong>
                        <p className="mt-1">{doc.board}</p>
                      </div>
                      {doc.academic && (
                        <div>
                          <strong className="text-gray-900">Academic Appointments:</strong>
                          <p className="mt-1">{doc.academic}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}