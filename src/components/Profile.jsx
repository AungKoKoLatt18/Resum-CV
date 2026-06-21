export default function Profile({ profile }) {
  return (
    <section className="mb-8">
      <h2 className="font-bold text-xl border-b-2 pb-2 mb-4">
        PROFILE
      </h2>
      <p className="text-gray-700 leading-relaxed">
        {profile}
      </p>
    </section>
  );
}