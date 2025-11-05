import React, { useRef } from 'react';
import { BlogCardProps } from '@/components/layout/BlogCards/BlogCards.types';
import { RichText } from '@sitecore-jss/sitecore-jss-nextjs';
import Slider from 'react-slick';
import BlogCard from '@/components/layout/BlogCard/BlogCard';
import Heading from '@/components/ui/Heading/Heading';
import { Brow } from '@/components/ui/Brow/Brow';
import Ctas from '@/components/ui/CTA/CTA';
import { getFontSizeClasses } from '@/utils/fontSizeUtils';
import { BlogCardCarouselConstants } from '@/constants/appConstants';

export const Default = (props: BlogCardProps): JSX.Element => {
  const { fields, params } = props || {};
  const { defaultTitleHeadingLevel } = BlogCardCarouselConstants;
  const backgroundColorVariantValue = params?.backgroundColorVariant
    ? JSON.parse(params.backgroundColorVariant)?.Value?.value
    : '';
  const backgroundColorVariant = backgroundColorVariantValue
    ? `bg-${backgroundColorVariantValue}`
    : '';

  const dataItem = fields?.data?.item;
  const title = dataItem?.title?.jsonValue;
  const browText = fields?.data?.item?.brow?.jsonValue;
  const tagText = fields?.data?.item?.tag?.jsonValue;
  const ctaTitle = fields?.data?.item?.ctaTitle;
  const children = dataItem?.children?.results || [];

  const sliderRef = useRef<Slider | null>(null);

  const settings = {
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    arrows: false,
    variableWidth: true,
  };
  const titleHeadingLevel =
    (props?.params?.titleHeadingLevel &&
      JSON.parse(props?.params?.titleHeadingLevel)?.Value?.value) ||
    defaultTitleHeadingLevel;
  const { titleClass, tagClass } = getFontSizeClasses(props?.params) || {};
  return (
    <div id="content" className={`container-fluid ${backgroundColorVariant}`}>
      <div className="row">
        <div className="component blogcards-carousel" role="region" aria-labelledby="blog-carousel">
          <div className="component-content">
            <div className="container">
              <div className="row">
                <div className="header-copy-section">
                  {title && (
                    <Heading
                      level={titleHeadingLevel}
                      text={title}
                      className={`list-title ${titleClass}`}
                    />
                  )}
                  {browText && <Brow className="brow" field={browText} richText={true} tag="p" />}
                  {tagText && <RichText className={`tag ${tagClass}`} field={tagText} />}
                  <div className="btn-wrappper has-cta">
                    {ctaTitle && <Ctas {...dataItem} />}
                    <div className="arrow-wrapper">
                      <a
                        className={`blog-card-carousel-arrow blog-card-carousel-arrow-back slick-arrow `}
                        aria-label="Previous"
                        aria-labelledby="blog-carousel"
                        onClick={() => sliderRef.current?.slickPrev()}
                      ></a>
                      <a
                        className={`blog-card-carousel-arrow blog-card-carousel-arrow-next slick-arrow`}
                        aria-label="Next"
                        aria-labelledby="blog-carousel"
                        onClick={() => sliderRef.current?.slickNext()}
                      ></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="blogcards-carousel_container container">
              <Slider className="blogcards-carousel_row row" {...settings} ref={sliderRef}>
                {children?.map((child, index) => {
                  const hasImage = child?.mainImage?.src;
                  const hasVideo = child?.mainVideo?.jsonValue?.value?.href;
                  if (!hasImage && !hasVideo) return null;
                  return <BlogCard key={index} child={child} />;
                })}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
