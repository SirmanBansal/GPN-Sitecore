import React, { useEffect, useState } from 'react';
import { Accordion as BootstrapAccordion, Container, Row } from 'react-bootstrap';
import { SelectorBundleCardsProps } from './SelectorBundleCards.types';
import {
  EditFrame,
  RichText as JssRichText,
  useSitecoreContext,
} from '@sitecore-jss/sitecore-jss-nextjs';
import Heading from '@/components/ui/Heading/Heading';
import Ctas from '@/components/ui/CTA/CTA';
import { GPImage } from '@/components/ui/Image/GPImage';
import { GPVideo } from '@/components/ui/Video/GPVideo';
import {
  moveUpItemButton,
  moveDownItemButton,
  deleteItemButton,
  addItemButton,
} from '@/utils/ReorderingSwitcher';
import { getAosAttributes } from '@/components/ui/AOS/AOS';
import { getFontSizeClasses } from '@/utils/fontSizeUtils';
import Link from 'next/link';
import { BREAKPOINTS } from '@/constants/appConstants';
import LinkItem from '@/components/ui/Link/Link';
import { useI18n } from 'next-localization';

interface ProductRequestLink {
  jsonValue?: {
    value?: {
      title?: string;
      text?: string;
      href?: string;
    };
  };
}

export const Default = (props: SelectorBundleCardsProps): JSX.Element => {
  const { t } = useI18n();
  const { sitecoreContext } = useSitecoreContext();
  const isEditing = sitecoreContext && sitecoreContext?.pageEditing;
  const [accordionStates, setAccordionStates] = useState<Record<number, string | null>>({});

  const propsFieldData = props?.fields?.data?.item || {};
  const title = propsFieldData?.title?.jsonValue || '';
  const tag = propsFieldData?.tag?.jsonValue || '';
  const details = propsFieldData?.details?.jsonValue || '';
  const cards = propsFieldData?.children?.results || [];
  const backgroundColorVariant =
    (props?.params?.backgroundColorVariant &&
      JSON.parse(props?.params?.backgroundColorVariant)?.Value?.value) ||
    '';
  const titleHeadingLevel =
    (props?.params?.titleHeadingLevel &&
      JSON.parse(props?.params?.titleHeadingLevel)?.Value?.value) ||
    '';
  const variant = props?.params?.FieldNames;
  const cardsPerRowMapping: { [key: string]: string } = {
    TwoInARow: 'cards-2-row',
    ThreeInARow: 'cards-3-row',
  };
  const cardsPerRow = cardsPerRowMapping[variant];
  const aosAttributes = getAosAttributes(props);
  const { titleClass, tagClass, descriptionClass } = getFontSizeClasses(props?.params) || {};
  const cardBackground =
    (props?.params?.cardBackground && JSON.parse(props?.params?.cardBackground)?.Value?.value) ||
    '';
  const bottomBackgroundColorVariant =
    (props?.params?.bottomBackgroundColorVariant &&
      JSON.parse(props?.params?.bottomBackgroundColorVariant)?.Value?.value) ||
    '';

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < BREAKPOINTS.md;
      if (isMobile) {
        setAccordionStates({});
      } else {
        const initialStates: Record<number, string> = {};
        cards.forEach((_, idx) => {
          initialStates[idx] = '0';
        });
        setAccordionStates(initialStates);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getRequestButtonText = (productRequestLink: ProductRequestLink): string => {
    return (
      productRequestLink?.jsonValue?.value?.title ||
      productRequestLink?.jsonValue?.value?.text ||
      t('Request')
    );
  };

  return (
    <div
      className={`component selector-bundle-cards ${cardsPerRow || `cards-2-row`} ${
        backgroundColorVariant && `bg-${backgroundColorVariant}`
      }`}
      {...aosAttributes}
    >
      <div className="component-content">
        <Container>
          <Row>
            <div className="product-card-title">
              {title?.value && (
                <Heading
                  level={titleHeadingLevel}
                  richText
                  className={`title ${titleClass}`}
                  field={title}
                />
              )}
              {tag?.value && <JssRichText className={`subtitle ${tagClass}`} field={tag} />}
            </div>
          </Row>
          <Row className="cards-row">
            {cards?.length &&
              cards?.map((card, index) => {
                const cardTitle = card?.title?.jsonValue || '';
                const cardTag = card?.tag?.jsonValue || '';
                const cardDetails = card?.details?.jsonValue || '';
                const productName = card?.productName?.jsonValue || '';
                const productPrice = card?.productPrice?.jsonValue || '';
                const featureTitle = card?.featureTitle?.jsonValue || '';
                const productFeatures = card?.productFeatures?.jsonValue || '';
                const productNotes = card?.productNotes?.jsonValue || '';
                const mainVideo = card?.mainVideo?.jsonValue?.value?.href || '';
                const cardLink = card?.ctaLink?.jsonValue?.value?.href || '';
                const showCTA = card?.showCTA?.jsonValue?.value;
                const productLink = card?.productRequestLink?.jsonValue?.value?.href || '';
                const productRequestLink = card?.productRequestLink || {};
                productRequestLink.jsonValue.value.title = getRequestButtonText(productRequestLink);

                const cardTitleContent = (
                  <>
                    {cardTitle?.value &&
                      (cardLink ? (
                        <LinkItem
                          className={`product-title`}
                          field={card?.ctaLink?.jsonValue}
                          value={{
                            text: cardTitle?.value,
                            href: cardLink,
                          }}
                        />
                      ) : (
                        <Heading className={`product-title`} richText field={cardTitle} />
                      ))}

                    {cardTag?.value && <JssRichText className={`product-tag`} field={cardTag} />}
                    {cardDetails?.value && (
                      <JssRichText
                        className={`product-details ${descriptionClass}`}
                        field={cardDetails}
                      />
                    )}
                    {showCTA && (
                      <div className="product-cta">
                        <Ctas {...card} />
                      </div>
                    )}
                  </>
                );

                const cardProductContent = (
                  <>
                    <div className="product-info">
                      {productName?.value && (
                        <JssRichText field={productName} className="product-name" />
                      )}
                      {productPrice?.value && (
                        <JssRichText field={productPrice} className="product-price" />
                      )}
                    </div>
                    {productLink && (
                      <div className="product-request">
                        <Ctas
                          ctaLink={productRequestLink}
                          overrideActionStyle={card?.productRequestLinkCtaStyle}
                        />
                      </div>
                    )}
                    {featureTitle?.value && productFeatures?.value && (
                      <div className="product-features">
                        <BootstrapAccordion
                          activeKey={accordionStates[index] || null}
                          onSelect={(key) =>
                            setAccordionStates((prev) => ({
                              ...prev,
                              [index]: typeof key === 'string' ? key : null,
                            }))
                          }
                        >
                          <BootstrapAccordion.Item eventKey="0">
                            <BootstrapAccordion.Header>
                              <JssRichText field={featureTitle} className="features" />
                            </BootstrapAccordion.Header>
                            <BootstrapAccordion.Body>
                              <div className="field-traycontent">
                                <JssRichText field={productFeatures} />
                              </div>
                            </BootstrapAccordion.Body>
                          </BootstrapAccordion.Item>
                        </BootstrapAccordion>
                      </div>
                    )}

                    {productNotes?.value && <JssRichText field={productNotes} className="notes" />}
                  </>
                );

                return (
                  <div key={index} className="product-wrapper">
                    <EditFrame
                      key={index}
                      title="Add/Remove/Move Cards"
                      dataSource={{ itemId: card?.id + '' }}
                      buttons={[
                        moveUpItemButton,
                        moveDownItemButton,
                        addItemButton,
                        deleteItemButton,
                      ]}
                    >
                      <div
                        className={`product-card ${cardBackground ? `bg-${cardBackground}` : ''}`}
                      >
                        {cardLink ? (
                          <div className={`product-title-group ${cardLink && 'ec-clickable-card'}`}>
                            <Link
                              href={cardLink}
                              className="link-overlay"
                              aria-label={cardTitle?.value || 'View details'}
                            />
                            {cardTitleContent}
                          </div>
                        ) : (
                          <div className="product-title-group">{cardTitleContent}</div>
                        )}

                        <div
                          className={`image-wrapper ${mainVideo && 'has-video'} ${
                            isEditing && `is-editing`
                          }`}
                        >
                          <GPImage item={card} />
                          {mainVideo && <GPVideo className="card-video" item={card} />}
                        </div>
                        <hr />
                        {productLink ? (
                          <div
                            className={`product-info-group ${productLink && 'ec-clickable-card'}`}
                          >
                            <Link href={productLink} className="link-overlay" />
                            {cardProductContent}
                          </div>
                        ) : (
                          <div className="product-info-group">{cardProductContent}</div>
                        )}
                      </div>
                    </EditFrame>
                  </div>
                );
              })}
          </Row>
          {(details?.value || propsFieldData?.ctaLink?.jsonValue?.value?.href) && (
            <Row>
              <div className="cta-wrapper">
                <div
                  className={`cta-box ${
                    bottomBackgroundColorVariant ? `bg-${bottomBackgroundColorVariant}` : ''
                  }`}
                >
                  {details?.value && (
                    <Heading
                      level={titleHeadingLevel}
                      richText
                      className={`title ${titleClass}`}
                      field={details}
                    />
                  )}
                  {propsFieldData?.ctaLink?.jsonValue?.value?.href && (
                    <div>
                      <Ctas {...propsFieldData} />
                    </div>
                  )}
                </div>
              </div>
            </Row>
          )}
        </Container>
      </div>
    </div>
  );
};

export const TwoInARow = (props: SelectorBundleCardsProps): JSX.Element => {
  return <Default {...props} />;
};
export const ThreeInARow = (props: SelectorBundleCardsProps): JSX.Element => {
  return <Default {...props} />;
};
