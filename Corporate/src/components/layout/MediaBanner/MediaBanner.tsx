import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { MediaBannerProps } from '@/components/layout/MediaBanner/MediaBanner.types';
import { Container } from 'react-bootstrap';
import { RichText as JssRichText } from '@sitecore-jss/sitecore-jss-nextjs';
import Ctas from '@/components/ui/CTA/CTA';
import { CtaGroupInterface } from '@/components/ui/CTA/cta.types';
import { getAosAttributes } from '@/components/ui/AOS/AOS';
import { getFontSizeClasses } from '@/utils/fontSizeUtils';
import { mediaBannerConstants } from '@/constants/appConstants';
import { getMediaType } from '@/utils/mediaUtils';
import GPMedia from '@/components/ui/GPMedia/GPMedia';
import { getPaddingValue } from '@/utils/Paddingutils';
import { useShouldRender } from '@/utils/useShouldRender';
gsap.registerPlugin(ScrollTrigger);

export const MediaBanner = (props: MediaBannerProps & { layoutType: string }): JSX.Element => {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const shouldRender = useShouldRender();

  useEffect(() => {
    if (parallaxRef.current) {
      const element = parallaxRef.current;

      gsap.to(element, {
        x: 40 - 0,
        y: 25 - 0,
        scrollTrigger: {
          trigger: element,
          start: 'center center',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }, []);

  const { fields, params, layoutType } = props || {};
  const {
    brow = { jsonValue: { value: '' } },
    title = { jsonValue: { value: '' } },
    tag = { jsonValue: { value: '' } },
    details = { jsonValue: { value: '' } },
    calloutTitle = { jsonValue: { value: '' } },
    calloutTag = { jsonValue: { value: '' } },
  } = fields?.data?.item || {};
  const item = fields?.data?.item || {};

  const { Styles = '' } = params || {};

  const mediaType = getMediaType(item);

  const backgroundColorVariant =
    (props?.params?.backgroundColorVariant &&
      JSON.parse(props?.params?.backgroundColorVariant)?.Value?.value) ||
    mediaBannerConstants.defaultBackgroundColour;
  const bgClass = backgroundColorVariant ? `bg-${backgroundColorVariant}` : '';

  const { paddingBottom, paddingTop } = getPaddingValue(params);
  const paddingTopClass = paddingTop ? `padding-t-${paddingTop}` : ``;
  const paddingBottomClass = paddingBottom ? `padding-b-${paddingBottom}` : ``;

  const imageVariantType =
    (props?.params?.imageVariant && JSON.parse(props?.params?.imageVariant)?.Value?.value) || '';

  const titleLevel =
    (props?.params?.titleHeadingLevel &&
      JSON.parse(props?.params?.titleHeadingLevel)?.Value?.value) ||
    mediaBannerConstants.defaulttitleHeadingLevel;

  const layoutClass = `component media-banner ${paddingTopClass} ${paddingBottomClass}  ${
    layoutType || ''
  } ${Styles || ''}  ${bgClass || ''}`;
  const rowClass = `row flip-textimage-in-mobile `;
  const aosAttributes = getAosAttributes(props);

  const { titleClass, tagClass, descriptionClass } = getFontSizeClasses(props?.params) || {};
  return (
    <div className={layoutClass} {...aosAttributes}>
      <div className="component-content">
        <Container>
          <div className={rowClass}>
            {/* Media Section */}
            <div className={`media-section ${imageVariantType}`}>
              <GPMedia className={mediaType} item={item} params={props?.params} />

              {mediaType === 'image' && (
                <>
                  <div
                    ref={parallaxRef}
                    className={`parallax-${imageVariantType == 'circle' ? 'circle' : 'square'}`}
                  ></div>
                  {imageVariantType === 'callout' && (
                    <div className="callout-rectangle">
                      {calloutTitle?.jsonValue && (
                        <JssRichText
                          className={`callout-title ${titleClass}`}
                          tag="p"
                          field={calloutTitle.jsonValue}
                        />
                      )}
                      {calloutTag?.jsonValue && (
                        <p className={`callout-tag ${tagClass}`}>
                          <JssRichText tag="strong" field={calloutTag.jsonValue} />
                        </p>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Copy Section */}
            <div className="copy-section">
              {shouldRender(brow?.jsonValue?.value) && (
                <JssRichText className={`brow`} tag="p" field={brow.jsonValue} />
              )}
              {shouldRender(title?.jsonValue?.value) && (
                <JssRichText
                  tag={`h${titleLevel}`}
                  className={`title ${titleClass}`}
                  field={title.jsonValue}
                />
              )}
              {shouldRender(tag?.jsonValue?.value) && (
                <JssRichText tag={`p`} className={`tag ${tagClass}`} field={tag.jsonValue} />
              )}
              {shouldRender(details?.jsonValue?.value) && (
                <JssRichText className={`details ${descriptionClass}`} field={details.jsonValue} />
              )}
              {/* CTAs */}
              {item?.ctasParent && (
                <Ctas ctasParent={item?.ctasParent as CtaGroupInterface['ctasParent']} />
              )}
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export const Offset_Center_5_by_5 = (props: MediaBannerProps): JSX.Element => (
  <MediaBanner {...props} layoutType="offset-center-5x5" />
);

export const Offset_Center_4_by_7 = (props: MediaBannerProps): JSX.Element => (
  <MediaBanner {...props} layoutType="offset-center-4x7" />
);

export const Offset_Center_6_by_5 = (props: MediaBannerProps): JSX.Element => (
  <MediaBanner {...props} layoutType="offset-center-6x5" />
);

export const Offset_Outer_4_by_5 = (props: MediaBannerProps): JSX.Element => (
  <MediaBanner {...props} layoutType="offset-outer-4x5" />
);

export const Offset_Outer_5_by_5 = (props: MediaBannerProps): JSX.Element => (
  <MediaBanner {...props} layoutType="offset-outer-5x5" />
);

export const Default = (props: MediaBannerProps): JSX.Element => (
  <MediaBanner {...props} layoutType="offset-center-5x5" />
);
