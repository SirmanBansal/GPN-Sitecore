import { MediaBannerIconListProps } from './MediaBannerIcon.types';
import Heading from '@/components/ui/Heading/Heading';
import { RichText } from '@sitecore-jss/sitecore-jss-nextjs';
import { Container } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { MEDIA_BANNER_ICON_LIST_DEFAULT_HEADING_LEVEL } from '@/constants/headingConfig';
import Ctas from '@/components/ui/CTA/CTA';
import GPMedia from '@/components/ui/GPMedia/GPMedia';
import { getAosAttributes } from '@/components/ui/AOS/AOS';

const MediaBannerIconLists = (props: MediaBannerIconListProps): JSX.Element => {
  const { title, tag, icons, ctasParent } = props?.rendering?.fields?.data?.item || {};
  const { backgroundColorVariant, titleHeadingLevel, imageVariant, Styles } = props?.params;
  const [svgContent, setSvgContent] = useState<string[]>([]);

  useEffect(() => {
    if (icons?.targetItems) {
      const fetchSVGs = async () => {
        const svgPromises = icons.targetItems.map(async (icon) => {
          const iconUrl = icon?.icon?.jsonValue.url;
          if (iconUrl) {
            const response = await fetch(iconUrl);
            if (response.ok) {
              return response.text();
            }
          }
          return '';
        });

        const svgData = await Promise.all(svgPromises);
        setSvgContent(svgData);
      };

      fetchSVGs();
    }
  }, []);
  const items = props?.rendering?.fields?.data?.item;

  const bgColorVariant = backgroundColorVariant && JSON.parse(backgroundColorVariant)?.Value?.value;
  const bgColorClass = bgColorVariant ? `bg-${bgColorVariant}` : '';

  const wrapperClassName = `media-banner-wrapper row ${Styles || ''}`;
  const parsedImageVariant = imageVariant && JSON.parse(imageVariant)?.Value?.value;
  const imageVariantClass = parsedImageVariant ? `media-treatment-${parsedImageVariant}` : '';
  const headingLevel =
    titleHeadingLevel && JSON.parse(titleHeadingLevel)?.Value?.value
      ? JSON.parse(titleHeadingLevel)?.Value?.value
      : MEDIA_BANNER_ICON_LIST_DEFAULT_HEADING_LEVEL;
  const aosAttributes = getAosAttributes(props);

  return (
    <div className={`media-banner-icon-list-component ${bgColorClass}`} {...aosAttributes}>
      <Container>
        <div className={wrapperClassName}>
          <div className="media-section ">
            <div className={`main-banner-image ${imageVariantClass}`}>
              <GPMedia item={items} params={props?.params} />
            </div>
          </div>

          <div className="copy-section">
            {title?.jsonValue && (
              <Heading level={headingLevel} text={title.jsonValue} className="title" />
            )}
            {tag?.jsonValue && <RichText tag="p" field={tag.jsonValue} className="tag" />}
            <Ctas ctasParent={ctasParent} />

            <div className="icon-section">
              {icons?.targetItems?.map((icon, index) => (
                <div key={index} className="icon-item">
                  <div className="icon ec-clickable-card icon-image">
                    <div
                      className={`svgicon ${icon?.iconColourVariant?.targetItem?.value?.jsonValue?.value}`}
                      dangerouslySetInnerHTML={{ __html: svgContent[index] || '' }}
                    />
                  </div>
                  <div className="icon-details">
                    <RichText tag="p" field={icon?.iconTitle?.jsonValue} className="icon-title" />
                    <RichText
                      tag="p"
                      field={icon?.iconDetails?.jsonValue}
                      className="icon-description"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default MediaBannerIconLists;
