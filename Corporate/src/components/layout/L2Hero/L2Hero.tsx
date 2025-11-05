import { RichText } from '@sitecore-jss/sitecore-jss-nextjs';
import { L2HeroProps } from './L2Hero.types';
import Ctas from '@/components/ui/CTA/CTA';
import { Brow } from '@/components/ui/Brow/Brow';
import Heading from '@/components/ui/Heading/Heading';
import { L2HeroConstants } from '@/constants/appConstants';
import { Container, Row } from 'react-bootstrap';
import { CtaGroupInterface } from '@/components/ui/CTA/cta.types';
import { getFontSizeClasses } from '@/utils/fontSizeUtils';
import GPMedia from '@/components/ui/GPMedia/GPMedia';
import { getMediaType } from '@/utils/mediaUtils';

const L2Hero = (
  props: L2HeroProps & { layoutType: 'moment-curve' | 'moment-vertical' | 'split50' }
): JSX.Element => {
  const { fields, params, layoutType } = props || {};
  const { defaultTitleHeadingLevel } = L2HeroConstants;

  //Params
  const titleHeadingLevel =
    (params?.titleHeadingLevel && JSON.parse(params?.titleHeadingLevel)?.Value?.value) ||
    defaultTitleHeadingLevel;
  const backgroundColorVariant =
    params?.backgroundColorVariant && JSON.parse(params?.backgroundColorVariant)?.Value?.value
      ? `bg-${JSON.parse(params?.backgroundColorVariant)?.Value?.value}`
      : ``;
  const heroBackgroundValue = params?.heroBackground
    ? JSON.parse(params.heroBackground)?.Value?.value
    : '';

  //fields
  const propsFieldData = fields?.data?.item;
  const brow = propsFieldData?.brow?.jsonValue;
  const title = propsFieldData?.title?.jsonValue;
  const tag = propsFieldData?.tag?.jsonValue;
  const ctasParent = propsFieldData?.ctasParent;
  const { titleClass, tagClass } = getFontSizeClasses(props?.params) || {};

  const mediaType = getMediaType(propsFieldData);

  return (
    <div
      className={`l2-hero ${layoutType} ${
        layoutType == 'split50' ? backgroundColorVariant : ''
      } ${heroBackgroundValue} `}
    >
      <Container>
        <Row>
          {/* Copy Section */}
          <div className="copy-section">
            {title && (
              <Heading
                level={titleHeadingLevel}
                className={`title ${titleClass}`}
                field={title}
                richText
              />
            )}
            {brow && <Brow className="brow" field={brow} richText />}
            {tag && <RichText field={tag} className={`tag ${tagClass}`} />}
            {ctasParent && <Ctas ctasParent={ctasParent as CtaGroupInterface['ctasParent']} />}
          </div>

          {/* Media Section */}
          <div className="media-section">
            {mediaType === 'image' && <div className="hero-background"></div>}
            <GPMedia item={propsFieldData} className={mediaType} />
          </div>
        </Row>
      </Container>
    </div>
  );
};

export const MomentCurve = (props: L2HeroProps): JSX.Element => (
  <L2Hero {...props} layoutType="moment-curve" />
);

export const MomentVertical = (props: L2HeroProps): JSX.Element => (
  <L2Hero {...props} layoutType="moment-vertical" />
);

export const Split50 = (props: L2HeroProps): JSX.Element => (
  <L2Hero {...props} layoutType="split50" />
);
