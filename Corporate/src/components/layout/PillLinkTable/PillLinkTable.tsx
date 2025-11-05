import {
  RichText as JssRichText,
  EditFrame,
  useSitecoreContext,
} from '@sitecore-jss/sitecore-jss-nextjs';
import { Container, Row } from 'react-bootstrap';
import { PillLinkTableProps } from './PillLinkTable.types';
import LinkItem from '@/components/ui/Link/Link';
import { defaultPillLinkColor } from '@/constants/appConstants';
import { LinkFieldValue } from '@sitecore-jss/sitecore-jss-dev-tools';
import {
  moveUpItemButton,
  moveDownItemButton,
  deleteItemButton,
  addItemToParentDatasourceButton,
} from '@/utils/ReorderingSwitcher';
import { getAosAttributes } from '@/components/ui/AOS/AOS';

import { getFontSizeClasses } from '@/utils/fontSizeUtils';
import GPMedia from '@/components/ui/GPMedia/GPMedia';

export const Offset_Center_6_by_4_Image_To_Link_Pill = (props: PillLinkTableProps): JSX.Element => {
  const { sitecoreContext } = useSitecoreContext();
  const isEditing = sitecoreContext.pageEditing;
  const propsFieldData = props?.fields?.data?.item;
  const title = propsFieldData?.title?.jsonValue || '';
  const tag = propsFieldData?.tag?.jsonValue;
  const details = propsFieldData?.details?.jsonValue;
  const layoutOption = props?.params?.Styles || props?.params?.styles || '';
  const { titleClass, tagClass, descriptionClass } = getFontSizeClasses(props?.params) || {};

  const headingsOption =
    (props?.params['headingsVisual Size'] &&
      JSON.parse(props?.params['headingsVisual Size'])?.Value?.value) ||
    '';
  const detailsOption =
    (props?.params['detailsVisual Size'] &&
      JSON.parse(props?.params['detailsVisual Size'])?.Value?.value) ||
    '';
  const titleHeadingLevel =
    (props?.params?.titleHeadingLevel &&
      JSON.parse(props?.params?.titleHeadingLevel)?.Value?.value) ||
    '';

  const backgroundColorVariant =
    (props?.params?.backgroundColorVariant &&
      JSON.parse(props?.params?.backgroundColorVariant)?.Value?.value) ||
    defaultPillLinkColor;
  const aosAttributes = getAosAttributes(props);
  const mainImage = propsFieldData?.mainImage?.src || '';
  const mainVideo = propsFieldData?.mainVideo?.jsonValue?.value?.href || '';
  const lottieJsonData = propsFieldData?.lottieJsonData?.jsonValue?.value || '';

  return (
    <div
      className={`pill-link-table offset-center-6x4 ${layoutOption} ${headingsOption} ${detailsOption} bg-${backgroundColorVariant}`}
      {...aosAttributes}
    >
      <Container>
        <Row>
          {(isEditing || mainImage || mainVideo || lottieJsonData) && (
            <div
              className={`media-section ${
                props?.params?.imageVariant && JSON.parse(props?.params?.imageVariant)?.Value?.value
              }`}
            >
              <GPMedia item={propsFieldData} params={props?.params} />
            </div>
          )}
          <div className="copy-section">
            {title && (
              <JssRichText
                className={`title ${titleClass}`}
                tag={`h${titleHeadingLevel}`}
                field={title}
              />
            )}
            {tag && <JssRichText tag="p" className={`tag ${tagClass}`} field={tag} />}
            {details && (
              <JssRichText tag="p" className={`details ${descriptionClass}`} field={details} />
            )}
            <div className="cta-wrapper">
              <ul>
                {propsFieldData?.ctas?.results?.map((ctaItem, index) => {
                  const linkField = ctaItem?.cta?.jsonValue;
                  const linkFieldValue = ctaItem?.cta?.jsonValue?.value;
                  return (
                    linkField?.value?.href && (
                      <li key={index}>
                        <div className="field-heading">
                          <EditFrame
                            title="Move CTA Item"
                            dataSource={{ itemId: ctaItem?.id + '' }}
                            buttons={[
                              moveUpItemButton,
                              moveDownItemButton,
                              deleteItemButton,
                              addItemToParentDatasourceButton,
                            ]}
                          >
                            <LinkItem
                              className={`link-glow link-glow-base`}
                              field={linkField}
                              value={linkFieldValue as LinkFieldValue}
                            />
                          </EditFrame>
                        </div>
                      </li>
                    )
                  );
                })}
              </ul>
            </div>
          </div>
        </Row>
      </Container>
    </div>
  );
};
