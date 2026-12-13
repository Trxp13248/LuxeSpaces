/** @param {import('react').ImgHTMLAttributes<HTMLImageElement> & { fittingType?: string }} props */
export function Image({ fittingType = 'fill', style, ...props }) {
  return <img {...props} style={{ objectFit: fittingType === 'fit' ? 'contain' : 'cover', ...style }} />;
}
