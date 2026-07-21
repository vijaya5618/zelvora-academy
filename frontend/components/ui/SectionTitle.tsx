type SectionTitleProps = {
  subtitle: string;
  title: string;
  description?: string;
};

export default function SectionTitle({
  subtitle,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-12">
      <p className="text-blue-600 font-semibold uppercase tracking-wider">
        {subtitle}
      </p>

      <h2 className="text-4xl font-bold text-white mt-3">
        {title}
      </h2>

      {description && (
        <p className="text-gray-400 mt-4">
          {description}
        </p>
      )}
    </div>
  );
}