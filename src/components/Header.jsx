export default function Header({ data }) {
  return (
    <div className="mb-8">
      <h1 className="text-5xl font-bold uppercase">
        {data.name}
      </h1>
      <p className="text-xl text-gray-600 mt-2">
        {data.title}
      </p>
    </div>
  );
}