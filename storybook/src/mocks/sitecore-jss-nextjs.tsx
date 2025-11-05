import React, { ReactNode } from "react";

// Mock implementation for EditFrame that just renders children
export const EditFrame = ({ children }: { children: ReactNode }) => {
  return <>{children}</>;
};

// Define field types to remove any warnings
interface FieldType {
  value: string | { [key: string]: unknown };
  editable?: string;
}

interface ImageFieldValue {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

interface ImageField {
  value: ImageFieldValue;
  editable?: string;
  src?: string; // Direct src property sometimes used in GPImage
}

interface LinkFieldValue {
  href: string;
  text?: string;
  target?: string;
  title?: string;
}

interface LinkField {
  value: LinkFieldValue;
  editable?: string;
}

// Mock for Placeholder component
export const Placeholder = ({
  name,
  rendering,
}: {
  name: string;
  rendering: {
    placeholders?: { [key: string]: any[] };
  };
}) => {
  if (!rendering || !rendering.placeholders || !rendering.placeholders[name]) {
    return null;
  }

  return (
    <div className={`placeholder-${name}`}>
      {rendering.placeholders[name].map((item, index) => (
        <div key={item.uid || index}>
          {item.fields?.Text?.value && (
            <div dangerouslySetInnerHTML={{ __html: item.fields.Text.value }} />
          )}
        </div>
      ))}
    </div>
  );
};

// Re-export other components from the original module
export const RichText = ({
  field,
  tag: Tag = "div",
  className = "",
}: {
  field?: FieldType;
  tag?: React.ElementType | string;
  className?: string;
}) => {
  if (!field) return null;
  const content = typeof field.value === "string" ? field.value : "";
  return Tag ? (
    <Tag className={className} dangerouslySetInnerHTML={{ __html: content }} />
  ) : null;
};

// Mock for the SitecoreContext provider
export const SitecoreContext = ({ children }: { children: ReactNode }) => {
  return <>{children}</>;
};

// Export a dummy sitecoreContext object
export const sitecoreContext = {
  pageEditing: false,
};

// Export other elements that might be used
export const Text = ({
  field,
  tag: Tag = "",
  className = "",
  ...rest
}: {
  field?: FieldType;
  tag?: React.ElementType | string;
  className?: string;
  [key: string]: any;
}) => {
  if (!field) return null;
  const content = typeof field.value === "string" ? field.value : "";
  return Tag ? <Tag className={className} {...rest}>{content}</Tag> : content;
};

// Image component that supports both field.value.src and field.src patterns
export const Image = ({
  field,
  nextImageSrc,
  className = "",
  style,
}: {
  field?: ImageField;
  nextImageSrc?: string;
  className?: string;
  style?: React.CSSProperties;
}) => {
  if (!field?.value && !nextImageSrc && !field?.src) return null;

  // Get the image source from either the field value, nextImageSrc or direct src
  const src = nextImageSrc || field?.src || field?.value?.src || "";
  const alt = field?.value?.alt || "";

  return (
    <img
      src={src}
      alt={alt}
      width={field?.value?.width}
      height={field?.value?.height}
      className={className}
      style={style}
    />
  );
};

export const Link = ({
  field,
  children,
}: {
  field?: LinkField;
  children?: ReactNode;
}) => {
  if (!field?.value?.href) return <>{children}</>;
  return (
    <a
      href={field.value.href}
      target={field.value.target || ""}
      title={field.value.title || ""}
    >
      {children || field.value.text || ""}
    </a>
  );
};

export const useSitecoreContext = () => ({
  sitecoreContext: { pageEditing: false },
});

// Additional exports that may be needed
export const getPublicUrl = (path: string) => path;
export const getFieldValue = (field: FieldType): unknown => field?.value;

// Handle media items which are used by GPImage
export const mediaApi = {
  updateImageUrl: (url: string) => url,
};

// Export the JssRichText for compatibility with the original component
export { RichText as JssRichText };
