import { RichText } from '@sitecore-jss/sitecore-jss-nextjs';
import LinkItem from '@/components/ui/Link/Link';
import { BlogCardtype } from '@/components/layout/BlogCards/BlogCards.types';
import { GPImage } from '@/components/ui/Image/GPImage';
import Heading from '@/components/ui/Heading/Heading';
import { GPVideo } from '@/components/ui/Video/GPVideo';

const BlogCard = ({
  child,
  params,
}: {
  child: BlogCardtype;
  params?: {
    [key: string]: string;
  };
}): JSX.Element => {
  const mainImage = child?.mainImage?.jsonValue;
  const staticBlogPifType = child?.staticBlogPifType?.jsonValue?.value;
  const staticBusinessSize = child?.staticBusinessSize?.jsonValue;
  const staticCategories = child?.staticCategories?.jsonValue;
  const title = child?.title?.jsonValue;
  const details = child?.details?.jsonValue;
  const mainVideohref = child?.mainVideo?.jsonValue?.value?.href;

  return (
    <div className="blog-card ec-clickable-card">
      {mainImage && (
        <div className="media-section">
          {mainVideohref ? (
            <GPVideo item={child} />
          ) : mainImage ? (
            <GPImage item={child} params={params} />
          ) : null}
        </div>
      )}

      <div className="copy-section">
        {staticBlogPifType && (
          <div className="text-breadcrumb">
            {child.StaticBlogPifTypeLink?.jsonValue?.value?.href ? (
              <a
                href={child.StaticBlogPifTypeLink.jsonValue.value.href}
                className="btn btn-cta-secondary"
              >
                {staticBlogPifType}
              </a>
            ) : (
              <span className="btn btn-cta-secondary">{staticBlogPifType}</span>
            )}

            {(staticBusinessSize || staticCategories) && (
              <div className="breadcrumb-text">
                {staticBusinessSize && (
                  <RichText tag="span" className="tag" field={staticBusinessSize} />
                )}
                {staticCategories && (
                  <RichText tag="span" className="tag" field={staticCategories} />
                )}
              </div>
            )}
          </div>
        )}

        {title && <Heading level={3} text={title} className="title" />}
        {details && <RichText className="details" field={details} />}
      </div>

      <div className="ec-card-link-overlay">
        {child?.blogLink?.jsonValue?.value?.href && (
          <LinkItem
            field={child?.blogLink?.jsonValue}
            value={{
              ...child?.blogLink?.jsonValue.value,
              href: child?.blogLink?.jsonValue.value.href || '#',
            }}
          />
        )}
      </div>
    </div>
  );
};

export default BlogCard;
