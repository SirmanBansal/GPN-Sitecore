import { RichText as JssRichText } from '@sitecore-jss/sitecore-jss-nextjs';
import { CaseStudyProps } from './CaseStudy.types';
import { Container, Row } from 'react-bootstrap';
import ImageItem from '@/components/ui/Image/ImageItem';
import { GPImage } from '@/components/ui/Image/GPImage';
import Ctas from '@/components/ui/CTA/CTA';
import { getFontSizeClasses } from '@/utils/fontSizeUtils';
import { getAosAttributes } from '@/components/ui/AOS/AOS';

export const CaseStudy = (props: CaseStudyProps): JSX.Element => {
  const propsFieldData = props?.fields?.data?.item || {};
  const title = propsFieldData?.title?.jsonValue || '';
  const tag = propsFieldData?.tag?.jsonValue;
  const imageVariant =
    props?.params?.imageVariant && JSON.parse(props?.params?.imageVariant)?.Value?.value;
  const backgroundColorVariant =
    (props?.params?.backgroundColorVariant &&
      'bg-' + JSON.parse(props?.params?.backgroundColorVariant)?.Value?.value) ||
    '';
  const contentColumnBackgroundColorVariant =
    (props?.params?.foreGroundColorVariant &&
      JSON.parse(props?.params?.foreGroundColorVariant)?.Value?.value) ||
    'bg-base';
  const aosAttributes = getAosAttributes(props);
  const { titleClass, tagClass } = getFontSizeClasses(props?.params) || {};
  return (
    <div className={`component case-study`} {...aosAttributes}>
      <div className="component-content">
        <Container>
          <Row className={`${backgroundColorVariant}`}>
            <div className={`copy-section ${contentColumnBackgroundColorVariant}`}>
              <div className={`copy-wrapper ${imageVariant} `}>
                {propsFieldData?.logo?.jsonValue?.value?.src && (
                  <ImageItem
                    field={propsFieldData?.logo?.jsonValue}
                    nextImageSrc={propsFieldData?.logo?.jsonValue?.value?.src}
                    className="logo"
                  />
                )}
                {title?.value && (
                  <JssRichText className={`title ${titleClass}`} tag={`h1`} field={title} />
                )}
                {tag?.value && <JssRichText tag="p" className={`tag ${tagClass}`} field={tag} />}
                {propsFieldData?.ctaLink?.jsonValue?.value?.href && (
                  <div className="cta-list">
                    <Ctas {...propsFieldData} />
                  </div>
                )}
              </div>
            </div>

            {propsFieldData?.mainImage?.src && (
              <div className="media-section">
                <GPImage item={propsFieldData} params={props?.params} />
              </div>
            )}
          </Row>
        </Container>
      </div>
    </div>
  );
};
export default CaseStudy;
