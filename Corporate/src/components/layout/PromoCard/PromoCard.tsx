import { RichText } from '@sitecore-jss/sitecore-jss-nextjs';
import { PromoCardProps, ChildResult } from './PromoCard.types';
import { Container, Row, Col } from 'react-bootstrap';
import Heading from '@/components/ui/Heading/Heading';
import { PROMO_CARDS_IN_A_ROW } from '@/constants/cardConfig';
import { PROMO_CARDS_DEFAULT_HEADING_LEVEL } from '@/constants/headingConfig';
import Link from 'next/link';
import Ctas from '@/components/ui/CTA/CTA';
import { getAosAttributes } from '@/components/ui/AOS/AOS';
import { getFontSizeClasses } from '@/utils/fontSizeUtils';
import { GPVideo } from '@/components/ui/Video/GPVideo';
import { GPImage } from '@/components/ui/Image/GPImage';

const PromoCards = (props: PromoCardProps): JSX.Element | null => {
  const params = props?.params;
  const { FieldNames, backgroundColorVariant } = props?.params || {};
  const childrenResults = props?.rendering?.fields?.data?.item?.children?.results || [];

  const bgColorVariant = backgroundColorVariant && JSON.parse(backgroundColorVariant)?.Value?.value;
  const bgColorClass = bgColorVariant ? `bg-${bgColorVariant}` : '';
  const cardNumberToVariantMapping: { [key: number]: string } = {
    2: 'two-in-row',
    3: 'three-in-row',
    4: 'four-in-row',
  };
  const cardsPerRowMapping: { [key: string]: string } = {
    TwoCardInRow: 'two-in-row',
    ThreeCardInRow: 'three-in-row',
    FourCardInRow: 'four-in-row',
  };

  const cardsPerRow = FieldNames
    ? cardsPerRowMapping[FieldNames]
    : cardNumberToVariantMapping[PROMO_CARDS_IN_A_ROW] || 'three-in-row';

  const aosAttributes = getAosAttributes(props);
  const { titleClass, descriptionClass } = getFontSizeClasses(props?.params) || {};

  // Parse heading level from params (stringified JSON, like ProductSpotlight)
  const headingLevel = params?.titleHeadingLevel
    ? JSON.parse(params.titleHeadingLevel)?.Value?.value
    : PROMO_CARDS_DEFAULT_HEADING_LEVEL;

  return (
    <div className={`promo-card-component ${bgColorClass}`} {...aosAttributes}>
      <Container>
        <Row className="promo-card-row">
          {childrenResults.map((card: ChildResult, cardIndex: number) => {
            const hasVideo = card?.mainVideo?.jsonValue?.value?.href;
            const linkField = card?.ctaLink?.jsonValue;
            const linkName = card?.ctaTitle?.jsonValue?.value;
            if (linkField) linkField.value.title = linkName || linkField.value.title;
            const linkFieldValue = card?.ctaLink?.jsonValue?.value;

            const cardContent = (
              <div className="promo-card">
                <div className="card-inner">
                  <div className="media-content">
                    {hasVideo ? (
                      <GPVideo item={card} className="video" />
                    ) : (
                      <GPImage item={card} params={params} className="image" />
                    )}
                  </div>

                  <div className="text-content">
                    <Heading
                      className={`title ${titleClass}`}
                      field={card?.title?.jsonValue}
                      level={headingLevel}
                      richText={true}
                    />
                    <RichText
                      className={`description ${descriptionClass}`}
                      tag="p"
                      field={card?.tag?.jsonValue}
                    />
                    {linkFieldValue?.href && (
                      <div className="cta">
                        <Ctas {...card} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );

            return (
              <Col key={cardIndex} className={`promo-card-wrapper ${cardsPerRow}`}>
                {card?.ctaLink?.jsonValue?.value?.href ? (
                  <Link href={card.ctaLink.jsonValue.value.href} legacyBehavior>
                    <div className="ec-clickable-card">{cardContent}</div>
                  </Link>
                ) : (
                  cardContent
                )}
              </Col>
            );
          })}
        </Row>
      </Container>
    </div>
  );
};

export default PromoCards;
