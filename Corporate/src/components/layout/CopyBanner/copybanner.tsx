import { RichText, ComponentParams } from '@sitecore-jss/sitecore-jss-nextjs';
import { CopyBannerFields } from '@/components/layout/CopyBanner/copybanner.types';
import { Container } from 'react-bootstrap';
import { copyBannerConstants } from '@/constants/appConstants';
import { CtaGroupInterface } from '@/components/ui/CTA/cta.types';
import Heading from '@/components/ui/Heading/Heading';
import Ctas from '@/components/ui/CTA/CTA';
import { getFontSizeClasses } from '@/utils/fontSizeUtils';
import { getPaddingValue } from '@/utils/Paddingutils';

interface CopyBannerProps {
  params: ComponentParams;
  fields: CopyBannerFields;
}

export const Default = (props: CopyBannerProps): JSX.Element => {
  const { params, fields } = props;

  const { defaulttitleHeadingLevel } = copyBannerConstants;

  const backgroundColorVariant =
    (params?.backgroundColorVariant && JSON.parse(params?.backgroundColorVariant)?.Value?.value) ||
    '';
  const backgroundColorClass = backgroundColorVariant ? `bg-${backgroundColorVariant}` : '';

  // default 2 as per story
  const titleHeadingLevel =
    (params?.titleHeadingLevel && JSON.parse(params?.titleHeadingLevel)?.Value?.value) ||
    defaulttitleHeadingLevel;

  const { paddingBottom, paddingTop } = getPaddingValue(params);
  const paddingTopClass = paddingTop ? `padding-t-${paddingTop}` : ``;
  const paddingBottomClass = paddingBottom ? `padding-b-${paddingBottom}` : ``;

  const titleField = fields?.data?.item?.title?.jsonValue;
  const tagField = fields?.data?.item?.tag?.jsonValue;
  const details = fields?.data?.item?.details?.jsonValue;
  const propsFieldData = fields?.data?.item;
  const backgroundImage = propsFieldData?.backgroundImage;
  const backgroundMdImage = propsFieldData?.backgroundImage;
  const backgroundSmImage = propsFieldData?.backgroundImage;
  const ctasParent = fields?.data?.item?.ctasParent;

  const focusValues = {
    mediaSize: fields?.data?.item?.mediaSize?.targetItem?.Value?.jsonValue?.value,
    xMobile: fields?.data?.item?.focusXMobile?.jsonValue?.value,
    yMobile: fields?.data?.item?.focusYMobile?.jsonValue?.value,
    xTablet: fields?.data?.item?.focusXTablet?.jsonValue?.value,
    yTablet: fields?.data?.item?.focusYTablet?.jsonValue?.value,
    xDesktop: fields?.data?.item?.focusXDesktop?.jsonValue?.value,
    yDesktop: fields?.data?.item?.focusYDesktop?.jsonValue?.value,
  };
  const { titleClass, tagClass, descriptionClass } = getFontSizeClasses(props?.params) || {};

  return (
    <div className={`component copy-banner ${backgroundColorClass}`}>
      <div className="component-content">
        <Container>
          <div
            className={`bg-media ${paddingTopClass} ${paddingBottomClass}`}
            style={
              {
                '--bg-image-desktop': `url(${backgroundImage?.src})`,
                '--bg-image-tablet': `url(${backgroundMdImage?.src || backgroundImage?.src})`,
                '--bg-image-mobile': `url(${
                  backgroundSmImage?.src || backgroundMdImage?.src || backgroundImage?.src
                })`,
                '--mediaSize': focusValues.mediaSize,
                '--focus-x-desktop': focusValues.xDesktop,
                '--focus-y-desktop': focusValues.yDesktop,
                '--focus-x-tablet': focusValues.yTablet,
                '--focus-y-tablet': focusValues.yTablet,
                '--focus-x-mobile': focusValues.xMobile,
                '--focus-y-mobile': focusValues.yMobile,
              } as React.CSSProperties
            }
          >
            <Container>
              <div className="row">
                <div className="copy-section">
                  {titleField && (
                    <Heading
                      level={titleHeadingLevel}
                      className={`title ${titleClass}`}
                      field={titleField}
                      richText
                    />
                  )}
                  {tagField && <RichText className={`tag ${tagClass}`} tag="p" field={tagField} />}
                  {details && (
                    <RichText className={`details ${descriptionClass}`} field={details} />
                  )}
                  {ctasParent && (
                    <div className="btn-wrap">
                      <Ctas ctasParent={ctasParent as CtaGroupInterface['ctasParent']} />
                    </div>
                  )}
                </div>
              </div>
            </Container>
          </div>
        </Container>
      </div>
    </div>
  );
};
