import { useEffect, useState } from 'react';
import Link from 'next/link';
import { EditFrame, RichText, useSitecoreContext } from '@sitecore-jss/sitecore-jss-nextjs';
import { IconCardListProps, ChildResult } from './IconCardList.types';
import { Container, Row, Col } from 'react-bootstrap';
import Heading from '@/components/ui/Heading/Heading';
import { IconCardConstants } from '@/constants/appConstants';
import Ctas from '@/components/ui/CTA/CTA';
import ImageItem from '@/components/ui/Image/ImageItem';
import {
  addItemButton,
  deleteItemButton,
  moveDownItemButton,
  moveUpItemButton,
} from '@/utils/ReorderingSwitcher';
import { getFontSizeClasses } from '@/utils/fontSizeUtils';
import { getAosAttributes } from '@/components/ui/AOS/AOS';
import { EditIconButtons } from '@/utils/SiteCoreCustomEditBtn';

const IconCardList = (props: IconCardListProps): JSX.Element | null => {
  const { titleHeadingLevel, backgroundColorVariant } = props?.params;
  const { item } = props?.rendering?.fields?.data;
  const { sitecoreContext } = useSitecoreContext();
  const isEditing = sitecoreContext.pageEditing;
  const cssClass = props?.cssClass;
  const childrenResults = props?.rendering?.fields?.data?.item?.children?.results || [];

  const [svgContent, setSvgContent] = useState<string[]>([]);

  useEffect(() => {
    const fetchSVGs = async () => {
      const svgPromises = childrenResults.map(async (card) => {
        const iconUrl = card?.icon?.jsonValue?.url;
        if (iconUrl) {
          const response = await fetch(iconUrl);
          if (response.ok) {
            return response.text();
          }
        }
        return '';
      });

      const svgData = await Promise.all(svgPromises);
      setSvgContent(svgData);
    };

    fetchSVGs();
  }, [childrenResults]);

  const bgColorVariant = backgroundColorVariant && JSON.parse(backgroundColorVariant)?.Value?.value;
  const bgColorClass = bgColorVariant ? `bg-${bgColorVariant}` : '';

  const showLargeIcon = cssClass?.includes('xl-icon');
  const { titleClass, descriptionClass } = getFontSizeClasses(props?.params) || {};
  const aosAttributes = getAosAttributes(props);
  const titleHeadingLevelParsed = titleHeadingLevel && JSON.parse(titleHeadingLevel)?.Value?.value;

  const getIconEditFrameProps = (dataSource?: string) => ({
    dataSource: dataSource ? { itemId: dataSource } : undefined,
    buttons: EditIconButtons,
    title: 'Edit Icon',
    tooltip: 'Modify the Icon within this section',

    cssClass: 'jss-edit-frame',
    parameters: {},
  });

  return (
    <div className={`icon-card-component  ${bgColorClass}`} {...aosAttributes}>
      <Container>
        {item?.listTitle?.jsonValue?.value && (
          <Heading
            className="list-title"
            text={item?.listTitle?.jsonValue}
            level={titleHeadingLevelParsed || IconCardConstants?.MainTitleDefaultHeadingLevel}
          />
        )}
        <Row className="icon-card-row">
          {childrenResults?.map((card: ChildResult, cardIndex: number) => {
            const hasCTA = card?.ctaLink?.jsonValue?.value?.href;
            const dataSourceId = card?.id || '';

            const CardContent = (
              <>
                <div className="media-section">
                  {showLargeIcon ? (
                    card?.mainImage && (
                      <ImageItem
                        field={card.mainImage.jsonValue}
                        nextImageSrc={card?.mainImage?.src}
                        className="icon-image"
                      />
                    )
                  ) : (
                    <EditFrame {...getIconEditFrameProps(`${dataSourceId}`)}>
                      <div className="icon">
                        <div
                          className={`svgicon ${card?.iconColourVariant?.targetItem?.value?.jsonValue?.value}`}
                        >
                          {svgContent[cardIndex] ? (
                            <span dangerouslySetInnerHTML={{ __html: svgContent[cardIndex] }} />
                          ) : (
                            isEditing && (
                              <span className="empty-icon-placeholder">[No icon in field]</span>
                            )
                          )}
                        </div>
                      </div>
                    </EditFrame>
                  )}
                </div>

                <div className="copy-section">
                  {card?.title?.jsonValue && (
                    <Heading
                      className={`title ${titleClass}`}
                      text={card?.title?.jsonValue}
                      level={
                        (titleHeadingLevel && JSON?.parse(titleHeadingLevel)?.Value?.value) ||
                        IconCardConstants?.DefaultHeadigLevel
                      }
                    />
                  )}
                  {card?.details?.jsonValue && (
                    <RichText
                      className={`details ${descriptionClass}`}
                      field={card?.details?.jsonValue}
                    />
                  )}
                  {hasCTA && (
                    <div className="cta">
                      <Ctas {...card} />
                    </div>
                  )}
                </div>
              </>
            );

            return (
              <Col key={cardIndex} className={`icon-card-wrapper ${cssClass || ''}`}>
                <EditFrame
                  key={cardIndex}
                  title="Edit Icon Card"
                  dataSource={{ itemId: card?.id + '' }}
                  buttons={[moveUpItemButton, moveDownItemButton, addItemButton, deleteItemButton]}
                >
                  {hasCTA ? (
                    <div className={`icon-card ec-clickable-card`}>
                      <Link
                        href={card.ctaLink.jsonValue.value.href || ''}
                        target={card.ctaLink?.jsonValue?.value?.target || '_self'}
                        className="ec-card-link-overlay"
                      />
                      {CardContent}
                    </div>
                  ) : (
                    <div className={`icon-card`}>{CardContent}</div>
                  )}
                </EditFrame>
              </Col>
            );
          })}
        </Row>
        <span>{item?.ctaLink?.jsonValue?.value && <Ctas {...item} />}</span>
      </Container>
    </div>
  );
};

export default IconCardList;
