import HomeClient from '@/components/HomeClient';
import clinicConfig from '@/config/clinicConfig';

export const metadata = {
  title: `${clinicConfig.name} | Expert Endocrinology Care in Rhode Island`,
  description: `Founded in ${clinicConfig.foundedYear}, we are Rhode Island's largest private endocrinology practice. Board-certified specialists providing comprehensive diabetes and hormone disorder treatment.`,
};

export default function Page() {
  return <HomeClient />;
}
