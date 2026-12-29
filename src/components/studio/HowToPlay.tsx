export default function HowToPlay({ steps }: { steps: string[] }) {
  return (
    <details className="mb-6 max-w-2xl">
      <summary className="inline-block cursor-pointer font-semibold text-iris underline underline-offset-4">
        How it works
      </summary>
      <ol className="mt-3 list-decimal space-y-1.5 rounded-2xl bg-iris-soft py-4 pl-9 pr-5 text-[#241f6b]">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </details>
  );
}
