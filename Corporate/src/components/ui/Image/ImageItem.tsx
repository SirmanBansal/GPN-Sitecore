import {
  Image as SitecoreImage,
  ImageField,
  useSitecoreContext,
  ImageFieldValue,
} from '@sitecore-jss/sitecore-jss-nextjs';
import { useMemo } from 'react';
import Image from 'next/image';

// Define interface for image field values
interface ImageFieldValues extends ImageFieldValue {
  alt: string;
  width: number | string;
  height: number | string;
}

type ImageProps = {
  field?: ImageField; // Ensure null is not part of the type
  nextImageSrc?: string;
  hoverField?: ImageField;
  className?: string;
  priority?: boolean;
  onClick?: () => void;
  tooltip?: string;
  style?: React.CSSProperties;
  deferLoading?: boolean;
};

const ImageItem = ({
  field,
  nextImageSrc,
  className,
  priority,
  onClick,
  tooltip,
  style,
  deferLoading,
}: ImageProps): JSX.Element => {
  const { sitecoreContext } = useSitecoreContext();
  const isEditing = sitecoreContext && sitecoreContext?.pageState !== 'normal';

  // Safely derive field values
  const fieldValues = useMemo(() => {
    if (!field) {
      return { src: '', alt: '', width: undefined, height: undefined };
    }
    const fieldValue = field?.value as ImageFieldValues;
    const { src, alt, width, height } = fieldValue;
    return { src, alt, width, height };
  }, [field]);

  if (isEditing) {
    // Ensure `field` is valid before rendering `SitecoreImage`
    return field ? (
      <SitecoreImage
        field={field}
        className={className}
        style={style}
        loading={deferLoading ? 'lazy' : 'eager'}
      />
    ) : (
      <></>
    );
  }

  if (nextImageSrc && fieldValues.alt !== null) {
    // If dimensions are missing, render a regular img tag instead
    if (!fieldValues.width || !fieldValues.height) {
      return (
        <img
          src={nextImageSrc}
          alt={fieldValues.alt || ''}
          className={className}
          onClick={onClick}
          title={tooltip}
          style={style}
          loading={deferLoading ? 'lazy' : 'eager'}
        />
      );
    }

    // If we have dimensions, use Next.js Image component
    return (
      <Image
        src={nextImageSrc}
        alt={fieldValues.alt}
        width={Number(fieldValues.width)}
        height={Number(fieldValues.height)}
        className={className}
        priority={priority}
        onClick={onClick}
        title={tooltip}
        role="img"
        aria-label={fieldValues.alt}
        unoptimized
        style={style}
        loading={deferLoading ? 'lazy' : 'eager'}
      />
    );
  }

  return <></>;
};

export default ImageItem;
