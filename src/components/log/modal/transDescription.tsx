import { Trans, useTranslation } from 'react-i18next';
import { TObjElement } from 'utils/types/common';

function isNumeric(val: unknown): val is number {
  return typeof val === "number" && Number.isFinite(val);
}

function TransDescription({
  i18nKey,
  ns,
  context,
  components,
  values,
}: {
  i18nKey: string;
  ns: string;
  context: any,
  components: TObjElement,
  values: Record<string, number | undefined>
}) {
  const { t } = useTranslation();
  const text = t(i18nKey, {
    ns,
    context,
    components,
    ...values
  });

  const numTokens = Array.from(
    new Set(
      Object.values(values)
        .filter((v): v is number => v !== undefined && isNumeric(v))
        .map(String)
    )
  ).sort((a, b) => b.length - a.length);

  if (numTokens.length === 0) {
    return <Trans components={components}>{text}</Trans>;
  }

  const escaped = numTokens.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "g"));

  return (
    <>
      {parts.map((part, i) =>
        numTokens.includes(part) ? (
          <span key={i} className="p-modal__variable">
            {part}
          </span>
        ) : (
          <Trans key={i} components={components}>{part}</Trans>
        )
      )}
    </>
  );
}

export default TransDescription;