import { useState, type ReactNode } from "react";

type Props = {
  /** Lista de caminhos em ordem de preferência; o próximo é tentado se o anterior falhar. */
  sources: string[];
  alt: string;
  className?: string;
  /** Renderizado quando nenhuma imagem pôde ser carregada. */
  fallback: ReactNode;
  loading?: "lazy" | "eager";
};

/** Imagem com fallback elegante caso o arquivo ainda não exista em public/images. */
export function SmartImage({ sources, alt, className, fallback, loading = "lazy" }: Props) {
  const [index, setIndex] = useState(0);

  if (index >= sources.length) return <>{fallback}</>;

  return (
    <img
      key={sources[index]}
      src={sources[index]}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      onError={() => setIndex((i) => i + 1)}
    />
  );
}

/** Monograma usado quando a logo não está disponível. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-full bg-gradient-to-br from-navy to-royal font-extrabold text-white ring-2 ring-gold/80 ${className}`}
      aria-hidden
    >
      ZS
    </div>
  );
}
