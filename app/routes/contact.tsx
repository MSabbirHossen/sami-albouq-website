import { useContact } from '~/components/contact';
import { RowLink, Title } from '~/components/ui';

export default function ContactPage() {
  const contact = useContact();
  if (!contact) return null;
  const [day, ...time] = contact.officeHours.split(', ');
  const course = '/courses/programming';
  return (
    <>
      <Title>Contact</Title>
      <h1 className="page-title mb-10">Contact</h1>
      <div className="flex flex-wrap gap-6">
        <section className="min-w-0 flex-[1_1_min(400px,100%)] rounded-panel bg-palm p-8 text-white">
          <h2 className="mb-4 text-xl">Office hours</h2>
          <p className="text-[32px]/[1.25] font-medium">
            {day}
            <br />
            {time.join(', ')}
          </p>
          <p className="mt-4 text-pale-palm">{contact.room}, Islamic University of Madinah</p>
        </section>
        <section className="min-w-0 flex-[1_1_min(400px,100%)] rounded-panel bg-mist p-8">
          <h2 className="mb-4 text-xl">Email</h2>
          <a
            className="inline-block text-[clamp(22px,2.6vw,28px)]/[1.25] font-medium wrap-anywhere"
            href={`mailto:${contact.email}`}
          >
            {contact.email}
          </a>
          <p className="mt-4 text-moss">Include your course and your full name.</p>
        </section>
      </div>
      <section className="mt-12">
        <h2 className="mb-3 text-[22px]">Your answer may already be here</h2>
        <RowLink
          to={`${course}/submitting-labs`}
          name="How do I name my lab folder?"
          note="Submitting labs"
        />
        <RowLink
          to={`${course}/lab-evaluation`}
          name="What is my lab marked on?"
          note="Lab evaluation"
        />
        <RowLink
          to={`${course}/syllabus`}
          name="Can I submit late or retake an exam?"
          note="Syllabus"
        />
      </section>
    </>
  );
}
