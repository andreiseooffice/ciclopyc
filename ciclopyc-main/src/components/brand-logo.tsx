import logoImage from "@/assets/ciclopyc-brandmark.png";

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
  alt?: string;
};

export function BrandLogo({ className = "", imageClassName = "", alt = "" }: BrandLogoProps) {
  return (
    <span className={`brand-logo ${className}`}>
      <img src={logoImage} alt={alt} className={`brand-logo-image ${imageClassName}`} />
    </span>
  );
}
