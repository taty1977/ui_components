import { useState, type ImgHTMLAttributes, type ReactNode } from 'react';

interface ImageWithFallbackProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string;
  fallback: ReactNode;
}

export default function ImageWithFallback({ src, fallback, ...imageProps }: ImageWithFallbackProps) {
  return src ? <ImageSource key={src} src={src} fallback={fallback} {...imageProps} /> : <>{fallback}</>;
}

interface ImageSourceProps extends Omit<ImageWithFallbackProps, 'src'> {
  src: string;
}

function ImageSource({ src, fallback, onError, ...imageProps }: ImageSourceProps) {
  const [failed, setFailed] = useState(false);

  if (failed) return <>{fallback}</>;

  return (
    <img
      {...imageProps}
      src={src}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
    />
  );
}
