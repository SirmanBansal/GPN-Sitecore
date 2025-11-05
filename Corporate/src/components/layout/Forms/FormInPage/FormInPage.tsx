import { RichText as JssRichText, Placeholder } from '@sitecore-jss/sitecore-jss-nextjs';
import { Container, Row } from 'react-bootstrap';
import ImageItem from '@/components/ui/Image/ImageItem';
import { FormInPageProps } from './FormInPage.types';
import Heading from '@/components/ui/Heading/Heading';
import { getFontSizeClasses } from '@/utils/fontSizeUtils';
import { formInPageConstants } from '@/constants/appConstants';

const FormInPage = (props: FormInPageProps): JSX.Element | null => {
  const propsFieldData = props?.fields?.data?.item || {};

  const isSplitPage = props?.params?.FieldNames == 'Split';
  const isWidePage = props?.params?.FieldNames == 'Wide';

  const { titleClass, tagClass, descriptionClass } = getFontSizeClasses(props?.params) || {};
  const { defaultTitleHeadingLevel } = formInPageConstants;
  const headingLevel =
    (props?.params?.titleHeadingLevel &&
      JSON.parse(props?.params?.titleHeadingLevel)?.Value?.value) ||
    defaultTitleHeadingLevel;
  const backgroundColorVariant =
    (props?.params?.backgroundColorVariant &&
      'bg-' + JSON.parse(props?.params?.backgroundColorVariant)?.Value?.value) ||
    (isSplitPage ? 'bg-white' : 'bg-base');
  const formSectionBackground =
    (props?.params?.FormSectionBackground &&
      'bg-' + JSON.parse(props?.params?.FormSectionBackground)?.Value?.value) ||
    'bg-base';
  const jsonValuelogoImage = propsFieldData?.logo?.jsonValue;
  const logoImage = jsonValuelogoImage?.value?.src;
  const title = propsFieldData?.title?.jsonValue;
  const tag = propsFieldData?.tag?.jsonValue;
  const description = propsFieldData?.details?.jsonValue;

  return (
    <div
      className={`component form-in-page ${props?.className} ${
        isWidePage ? backgroundColorVariant : ''
      }`}
    >
      <div className="component-content">
        <Container>
          <Row>
            <div className={`copy-section ${isSplitPage ? backgroundColorVariant : ''}`}>
              {logoImage && isSplitPage && (
                <div className="logo">
                  <ImageItem field={jsonValuelogoImage} nextImageSrc={logoImage} />
                </div>
              )}
              {title && (
                <Heading
                  level={headingLevel}
                  className={`title ${titleClass}`}
                  field={title}
                  richText
                />
              )}
              {tag && isWidePage && (
                <JssRichText field={tag} className={`tag ${tagClass}`} tag="p" />
              )}

              {description && (
                <JssRichText field={description} className={`details ${descriptionClass}`} />
              )}
            </div>

            <div className={`ec-form-section ${isSplitPage ? formSectionBackground : ''}`}>
              <div className="ec-sc-form-wrapper initialized">
                <Row>
                  <Placeholder name="headless-form" rendering={props.rendering} />
                </Row>
              </div>
            </div>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default FormInPage;

export const Split = (props: FormInPageProps): JSX.Element => {
  return <FormInPage {...props} className={`split-page`} />;
};

export const Wide = (props: FormInPageProps): JSX.Element => {
  return <FormInPage {...props} className={`wide`} />;
};
