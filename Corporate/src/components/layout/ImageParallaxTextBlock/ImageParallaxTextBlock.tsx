import Heading from '../../ui/Heading/Heading';
import { RichText } from '@sitecore-jss/sitecore-jss-nextjs';
import { ImageParallaxTextBlock } from './ImageParallaxTextBlock.types';
import { Container, Row } from 'react-bootstrap';
import { GPImage } from '../../ui/Image/GPImage';
import Ctas from '../../ui/CTA/CTA';
import { getAosAttributes } from '@/components/ui/AOS/AOS';
import { ImageParallaxTextBlockConstants } from '@/constants/appConstants';

export const Default = (props: ImageParallaxTextBlock): JSX.Element => {
  const { fields, params } = props || {};

  const { defaultTitleHeadingLevel, defaultCardBackgroundColor } = ImageParallaxTextBlockConstants;

  //params
  const componentBackgroundColour =
    params?.backgroundColorVariant && JSON.parse(params?.backgroundColorVariant)?.Value?.value
      ? `bg-${JSON.parse(params?.backgroundColorVariant)?.Value?.value}`
      : '';

  const headingSize =
    (params?.headingSize && JSON.parse(params?.headingSize)?.Value?.value) ||
    defaultTitleHeadingLevel;

  //fields
  const propsFieldData = fields?.data?.item;
  const title = propsFieldData?.title?.jsonValue;
  const tag = propsFieldData?.tag?.jsonValue;
  const details = propsFieldData?.details?.jsonValue;
  const mainImage = propsFieldData?.mainImage || null;
  const backgroundColorValue =
    propsFieldData?.textboxBackgroundColor?.jsonValue?.fields?.Value?.value || '';
  const cardbackgroundColor = backgroundColorValue
    ? `bg-${backgroundColorValue}`
    : defaultCardBackgroundColor;
  //AOS
  const aosAttributes = getAosAttributes(props);

  return (
    <div
      className={`component image-parallax-text-block ${componentBackgroundColour}`}
      {...aosAttributes}
    >
      <div className="component-content">
        <Container>
          <Row>
            <div className="parallax-image">
              <div className="content-wrapper">
                <div className="content-image">
                  {mainImage ? <GPImage item={propsFieldData} params={props?.params} /> : null}
                </div>
                <div className={`content-section rich-text ${cardbackgroundColor}`}>
                  {title && (
                    <Heading level={headingSize} className="title" field={title} richText />
                  )}
                  {tag && <RichText className="tag" field={tag} tag="p" />}
                  {details && <RichText className="details" field={details} />}
                  <div className="cta-container">
                    {propsFieldData?.ctaLink?.jsonValue?.value?.href && (
                      <Ctas {...propsFieldData} />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Row>
        </Container>
      </div>
    </div>
  );
};
