import { useRef, useState } from 'react';
import { FeaturedHerotypes } from './featuredhero.types';
import Ctas from '@/components/ui/CTA/CTA';
import { CtaGroupInterface } from '@/components/ui/CTA/cta.types';
import Heading from '@/components/ui/Heading/Heading';
import { EditFrame, RichText as JssRichText } from '@sitecore-jss/sitecore-jss-nextjs';
import { GPImage } from '@/components/ui/Image/GPImage';
import { Container, Row } from 'react-bootstrap';
import { formatToGuid } from '@/utils/tools';
import { getFontSizeClasses } from '@/utils/fontSizeUtils';

import {
  EditFrameBackgroundImageWithFocusButton,
  editFrameMainVideoButtons,
} from '@/utils/SiteCoreCustomEditBtn';
import { getAosAttributes } from '@/components/ui/AOS/AOS';
import { FeaturedHeroConstants } from '@/constants/appConstants';
import { getYouTubeVideoId } from '@/utils/mediaUtils';

export const Default = (props: FeaturedHerotypes): JSX.Element => {
  const { params, fields } = props || {};

  //Params
  const backgroundColorVariant =
    (params?.backgroundColorVariant && JSON.parse(params?.backgroundColorVariant)?.Value?.value) ||
    '';
  const backgroundColorClass = backgroundColorVariant ? `bg-${backgroundColorVariant}` : '';
  const headingSize =
    (params?.titleHeadingLevel && JSON.parse(params?.titleHeadingLevel)?.Value?.value) ||
    FeaturedHeroConstants.defaultTitleHeadingLevel;
  const heroBackground = params?.heroBackground
    ? `featured-bg-${JSON.parse(params?.heroBackground)?.Value?.value}`
    : 'featured-bg-base';

  //fields
  const item = fields?.data?.item;
  const dataSourceId = item?.id || '';
  const videoType = item?.videoType?.jsonValue?.fields?.Value?.value;
  const formattedId = formatToGuid(dataSourceId);
  const titleField = item?.title?.jsonValue;
  const tagField = item?.tag?.jsonValue;
  const mainVideo = item?.mainVideo?.jsonValue?.value?.href || '';
  const vidyardId = item?.vidyardId?.jsonValue?.value;
  const ctasParent = item?.ctasParent;
  const backgroundImage = item?.backgroundImage;
  const backgroundMdImage = item?.backgroundMdImage;
  const backgroundSmImage = item?.backgroundSmImage;
  const focusXDesktop = item?.focusXDesktop?.jsonValue?.value;
  const focusYDesktop = item?.focusYDesktop?.jsonValue?.value;
  const focusXTablet = item?.focusXTablet?.jsonValue?.value;
  const focusYTablet = item?.focusYTablet?.jsonValue?.value;
  const focusXMobile = item?.focusXMobile?.jsonValue?.value;
  const focusYMobile = item?.focusYMobile?.jsonValue?.value;
  const showVideoInModal = item?.showVideoInModal?.jsonValue?.value;

  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const getEditFrameProps = (dataSource?: string) => ({
    dataSource: dataSource ? { itemId: dataSource } : undefined,
    buttons: EditFrameBackgroundImageWithFocusButton,
    title: 'Edit background image',
    tooltip: 'Modify the background content within this section',

    cssClass: 'jss-edit-frame',
    parameters: {},
  });

  const VideoEditFrameProps = (dataSource?: string) => ({
    dataSource: dataSource ? { itemId: dataSource } : undefined,
    buttons: editFrameMainVideoButtons,
    title: 'Edit Video',
    tooltip: 'Modify the video content within this section',
    cssClass: 'jss-edit-frame',
    parameters: {},
  });

  //AOS
  const aosAttributes = getAosAttributes(props);
  const { titleClass, tagClass } = getFontSizeClasses(props?.params) || {};

  return (
    <div
      className={`component featured-hero-video ${backgroundColorClass}  ${heroBackground}`}
      {...aosAttributes}
    >
      <EditFrame {...getEditFrameProps(`{${formattedId}}`)}>
        <div
          className="circle-pattern"
          style={
            {
              '--bg-image-desktop': `url(${backgroundImage?.src})`,
              '--bg-image-tablet': `url(${backgroundMdImage?.src || backgroundImage?.src})`,
              '--bg-image-mobile': `url(${backgroundSmImage?.src || backgroundImage?.src})`,
              '--focus-x-desktop': focusXDesktop,
              '--focus-y-desktop': focusYDesktop,
              '--focus-x-tablet': focusXTablet,
              '--focus-y-tablet': focusYTablet,
              '--focus-x-mobile': focusXMobile,
              '--focus-y-mobile': focusYMobile,
            } as React.CSSProperties
          }
        >
          <Container>
            <Row>
              <div className="hero-text-block">
                {titleField && (
                  <Heading
                    level={headingSize}
                    className={`hero-heading ${titleClass}`}
                    field={titleField}
                    richText
                  />
                )}
                {tagField && (
                  <JssRichText tag={'p'} field={tagField} className={`hero-body ${tagClass}`} />
                )}
                {ctasParent && <Ctas ctasParent={ctasParent as CtaGroupInterface['ctasParent']} />}
              </div>
            </Row>

            <Row>
              <div className="hero-media-block">
                {mainVideo && videoType === 'youtube' ? (
                  <div className="featuredHeroVideo">
                    <EditFrame {...VideoEditFrameProps(`{${formattedId}}`)}>
                      {(() => {
                        const videoId = getYouTubeVideoId(mainVideo);
                        return (
                          videoId && (
                            <iframe
                              width="100%"
                              height="400"
                              src={`https://www.youtube.com/embed/${videoId}?autoplay=0&rel=0`}
                              title="YouTube video player"
                              frameBorder="0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                              className="featuredHeroYouTubeIframe"
                            ></iframe>
                          )
                        );
                      })()}
                    </EditFrame>
                  </div>
                ) : mainVideo ? (
                  <>
                    <EditFrame {...VideoEditFrameProps(`{${formattedId}}`)}>
                      <video ref={videoRef} preload="auto" className="featuredHeroVideo">
                        <source src={mainVideo} type="video/mp4" />
                      </video>

                      <div className="videocontrols">
                        <button
                          className={'btn btn-cta-primary with-icon heroplayPauseBtn'}
                          onClick={handlePlayPause}
                          title="Video Call to action"
                        >
                          {isPlaying ? 'Pause Video' : 'Play Video'}{' '}
                          <svg
                            width="40"
                            height="40"
                            viewBox="0 0 40 40"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M30 20L15 28.6603L15 11.3397L30 20Z" fill="white" />
                            <circle cx="20" cy="20" r="19" stroke="white" stroke-width="2" />
                          </svg>
                        </button>
                      </div>
                    </EditFrame>
                  </>
                ) : vidyardId ? (
                  <div className="featuredHeroVideo">
                    <div id="vidyard-thumb-hide">
                      <div
                        className="vidyard-player-embed"
                        data-uuid={vidyardId}
                        data-v="4"
                        data-type={showVideoInModal ? 'lightbox' : 'inline'}
                        data-autoplay="1"
                      ></div>
                    </div>
                  </div>
                ) : (
                  <div className="hero-media">
                    <GPImage item={item} params={props?.params} className="hero-image" />
                  </div>
                )}
              </div>
            </Row>
          </Container>
          <div className="full-bleed-container"></div>
        </div>
      </EditFrame>
    </div>
  );
};
