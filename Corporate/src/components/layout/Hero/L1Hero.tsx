import { HeroProps } from './Hero.types.js';
import { Container, Row } from 'react-bootstrap';
import { RichText, EditFrame } from '@sitecore-jss/sitecore-jss-nextjs';
import Ctas from '@/components/ui/CTA/CTA';
import React from 'react';
import { L1HeroConstants } from '@/constants/appConstants';
import { Brow } from '@/components/ui/Brow/Brow';
import Heading from '@/components/ui/Heading/Heading';
import { formatToGuid } from '@/utils/tools';
import { EditFrameBackgroundImageWithFocusButton } from '@/utils/SiteCoreCustomEditBtn';
import { getAosAttributes } from '@/components/ui/AOS/AOS';
import { getFontSizeClasses } from '@/utils/fontSizeUtils';
import GPMedia from '@/components/ui/GPMedia/GPMedia';
import { getMediaType } from '@/utils/mediaUtils';
import { GPVideo } from '@/components/ui/Video/GPVideo';

interface L1HeroBaseProps extends HeroProps {
  className: string;
}

const { defaultTitleTag } = L1HeroConstants;
const L1HeroSplit50 = (props: HeroProps): JSX.Element => {
  const { fields, params } = props || {};
  const { Styles = '' } = params || {};

  // Params
  const backgroundColorVariant =
    params?.backgroundColorVariant && JSON.parse(params?.backgroundColorVariant)?.Value?.value
      ? `bg-${JSON.parse(params?.backgroundColorVariant)?.Value?.value}`
      : ``;
  const titleHeadingLevel =
    (params?.titleHeadingLevel && JSON.parse(params?.titleHeadingLevel)?.Value?.value) ||
    defaultTitleTag;

  // Fields
  const item = fields?.data?.item || {};
  const brow = item?.brow?.jsonValue || null;
  const title = item?.title?.jsonValue || null;
  const tag = item?.tag?.jsonValue || null;

  //AOS
  const aosAttributes = getAosAttributes(props);
  const { titleClass, tagClass } = getFontSizeClasses(props?.params) || {};

  return (
    <>
      <Container fluid>
        <Row>
          <div className={`component l1hero split50 ${backgroundColorVariant} ${Styles}`}>
            <div className="component-content">
              <Container {...aosAttributes}>
                <Row>
                  <div className="copy-section">
                    {title && (
                      <Heading
                        level={titleHeadingLevel}
                        className={`title ${titleClass}`}
                        field={title}
                        richText
                      />
                    )}
                    {brow && <Brow className="brow" field={brow} tag="p" richText />}
                    {tag && <RichText tag="p" field={tag} className={`tag ${tagClass}`} />}
                    {item?.ctasParent && <Ctas ctasParent={item?.ctasParent} />}
                  </div>

                  <div className="media-section">
                    <GPMedia item={item} params={props?.params} />
                  </div>
                </Row>
              </Container>
            </div>
          </div>
        </Row>
      </Container>
    </>
  );
};

const L1HeroWide = (props: L1HeroBaseProps): JSX.Element => {
  const { fields, params, className } = props || {};
  const { Styles = '' } = params || {};

  const getEditFrameProps = (dataSource?: string) => ({
    dataSource: dataSource ? { itemId: dataSource } : undefined,
    buttons: EditFrameBackgroundImageWithFocusButton,
    title: 'Edit background image',
    tooltip: 'Modify the background content within this section',

    cssClass: 'jss-edit-frame',
    parameters: {},
  });

  // Params
  const backgroundColorVariant =
    params?.backgroundColorVariant && JSON.parse(params?.backgroundColorVariant)?.Value?.value
      ? `bg-${JSON.parse(params?.backgroundColorVariant)?.Value?.value}`
      : ``;
  const headingSize =
    (params?.headingSize && JSON.parse(params?.headingSize)?.Value?.value) || defaultTitleTag;

  // Fields
  const item = fields?.data?.item || {};
  const dataSorceId = item?.id || '';
  const formattedId = formatToGuid(dataSorceId);
  const brow = item?.brow?.jsonValue || null;
  const title = item?.title?.jsonValue || null;
  const tag = item?.tag?.jsonValue || null;
  const propsFieldData = props?.fields?.data?.item || {};
  const backgroundImage = propsFieldData?.backgroundImage;
  const backgroundMdImage = propsFieldData?.backgroundMdImage;
  const backgroundSmImage = propsFieldData?.backgroundSmImage;

  //AOS
  const aosAttributes = getAosAttributes(props);

  const { titleClass, tagClass } = getFontSizeClasses(props?.params) || {};
  const focusXDesktop = propsFieldData?.focusXDesktop?.jsonValue?.value;
  const focusYDesktop = propsFieldData?.focusYDesktop?.jsonValue?.value;
  const focusXTablet = propsFieldData?.focusXTablet?.jsonValue?.value;
  const focusYTablet = propsFieldData?.focusYTablet?.jsonValue?.value;
  const focusXMobile = propsFieldData?.focusXMobile?.jsonValue?.value;
  const focusYMobile = propsFieldData?.focusYMobile?.jsonValue?.value;
  const mediaSize = propsFieldData?.mediaSize?.targetItem?.Value?.jsonValue?.value || 'cover';
  const mediaType = getMediaType(propsFieldData, className);

  const renderBackground = () => {
    switch (mediaType) {
      case 'lottie':
        return <GPMedia item={propsFieldData} className="background-tall-wide" />;
      case 'video':
        return (
          <GPVideo
            item={{
              id: dataSorceId,
              mainVideo: {
                ...propsFieldData?.backgroundVideo,
              },
            }}
            className="background-video"
          />
        );
      case 'image':
        return null; // Images are handled via CSS background
      default:
        return null;
    }
  };

  return (
    <div className={`component l1hero  ${backgroundColorVariant} ${className} ${Styles} `}>
      <div className={`component-content`}>
        <EditFrame {...getEditFrameProps(`{${formattedId}}`)}>
          <Container
            {...aosAttributes}
            fluid
            style={
              mediaType === 'image'
                ? ({
                    '--bg-image-desktop': `url(${backgroundImage?.src})`,
                    '--bg-image-tablet': `url(${backgroundMdImage?.src || backgroundImage?.src})`,
                    '--bg-image-mobile': `url(${backgroundSmImage?.src || backgroundImage?.src})`,
                    '--media-size': mediaSize,
                    '--focus-x-desktop': focusXDesktop,
                    '--focus-y-desktop': focusYDesktop,
                    '--focus-x-tablet': focusXTablet,
                    '--focus-y-tablet': focusYTablet,
                    '--focus-x-mobile': focusXMobile,
                    '--focus-y-mobile': focusYMobile,
                  } as React.CSSProperties)
                : {}
            }
          >
            {renderBackground()}
            <Container>
              <div className="hero-container">
                <div className="copy-section">
                  {title && (
                    <Heading
                      tag={`h${headingSize}`}
                      className={`title ${titleClass}`}
                      field={title}
                      richText
                    />
                  )}
                  {brow && <Brow className="brow" field={brow} tag="p" richText />}
                  {tag && <RichText tag="p" field={tag} className={`tag ${tagClass}`} />}
                  {item?.ctasParent && <Ctas ctasParent={item?.ctasParent} />}
                </div>
              </div>
            </Container>
          </Container>
        </EditFrame>
      </div>
    </div>
  );
};

export const TallWideVideo = (props: HeroProps): JSX.Element => {
  return <L1HeroWide {...props} className="tall-wide-video" />;
};

export const TallWideImage = (props: HeroProps): JSX.Element => {
  return <L1HeroWide {...props} className="tall-wide" />;
};

export const Wide = (props: HeroProps): JSX.Element => {
  return <L1HeroWide {...props} className="wide" />;
};

export const Split_50_50 = (props: HeroProps): JSX.Element => <L1HeroSplit50 {...props} />;
