import Heading from '@/components/ui/Heading/Heading';
import { RichText } from '@sitecore-jss/sitecore-jss-nextjs';
import React from 'react';
import { Container, Row } from 'react-bootstrap';
import { ProductSpotlight } from './ProductSpotlight.types';
import Ctas from '@/components/ui/CTA/CTA';
import { GPImage } from '@/components/ui/Image/GPImage';
import { ProductSpotlightConstants } from '@/constants/appConstants';
import { getAosAttributes } from '@/components/ui/AOS/AOS';
import { getFontSizeClasses } from '@/utils/fontSizeUtils';

const ProductSpotlightComponent = (props: ProductSpotlight & { variant?: string }): JSX.Element => {
  const { fields, params, variant } = props || {};
  const { Styles = '' } = params || {};

  //params
  const titleHeadingLevel = params?.titleHeadingLevel
    ? JSON.parse(params.titleHeadingLevel)?.Value?.value
    : ProductSpotlightConstants.defaultTitleHeadingLevel;

  //fields
  const item = fields?.data?.item || {};
  const title = item?.title?.jsonValue;
  const tag = item?.tag?.jsonValue;
  const price = item?.price?.jsonValue;
  const priceSubtext = item?.priceSubtext.jsonValue;
  const priceDetail = item?.priceDetail.jsonValue;
  const priceDetailSubtext = item?.priceDetailSubtext.jsonValue;
  const content = item?.content?.jsonValue;
  const backgroundImage = item?.backgroundImage;
  const backgroundMdImage = item?.backgroundImage;
  const backgroundSmImage = item?.backgroundImage;

  //AOS
  const aosAttributes = getAosAttributes(props);
  const { titleClass, tagClass, descriptionClass } = getFontSizeClasses(props?.params) || {};

  return (
    <div
      className={`component product-spotlight bg-subtle-2 ${Styles} ${variant}`}
      {...aosAttributes}
    >
      <div className="component-content">
        <Container className={`product-spotlight`}>
          <Row>
            <div className="price-offer">
              <div className="price-offer-intro">
                {title && (
                  <Heading
                    level={titleHeadingLevel}
                    richText={true}
                    className={`title ${titleClass}`}
                    field={title}
                  />
                )}
                {tag && <RichText field={tag} tag="p" className={`tag ${tagClass}`} />}
              </div>

              {variant === 'with-price-details' && (
                <div className="price-offer-content has-price-details">
                  {(price?.value || priceDetail?.value) && (
                    <div className="product">
                      {price?.value && (
                        <>
                          <RichText className="product-price-highlight" field={price} />
                          {priceSubtext && (
                            <RichText className="product-price-subtitle" field={priceSubtext} />
                          )}
                        </>
                      )}
                      {price?.value && priceDetail?.value && <hr />}
                      {priceDetail?.value && (
                        <>
                          <RichText className="product-detail-highlight" field={priceDetail} />
                          {priceDetailSubtext && (
                            <RichText
                              className={`product-detail-subtitle ${descriptionClass}`}
                              field={priceDetailSubtext}
                            />
                          )}
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="spotlight">
                <div className="list">
                  {content && <RichText field={content} />}
                  {item?.ctaLink && item?.ctaTitle && (
                    <div className="cta-wrapper">
                      <Ctas {...item} />
                    </div>
                  )}
                </div>

                <div
                  className="image-wrapper"
                  style={
                    {
                      '--bg-image-desktop': `url(${backgroundImage?.src})`,
                      '--bg-image-tablet': `url(${backgroundMdImage?.src || ''})`,
                      '--bg-image-mobile': `url(${backgroundSmImage?.src || ''})`,
                    } as React.CSSProperties
                  }
                >
                  {item && <GPImage item={item} params={props?.params} />}
                </div>
              </div>
            </div>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export const Two_Column_with_Price_Details = (props: ProductSpotlight): JSX.Element => (
  <ProductSpotlightComponent {...props} variant="with-price-details" />
);

export const Two_Column = (props: ProductSpotlight): JSX.Element => (
  <ProductSpotlightComponent {...props} variant="basic" />
);

export const Default = Two_Column_with_Price_Details;
