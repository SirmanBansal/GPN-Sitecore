import Slider from 'react-slick';
import ImageItem from '@/components/ui/Image/ImageItem';
import { CarouselProps } from './LogoCarousel.types';
import { LogoCarouselConstants } from '@/constants/appConstants';
import { Container, Row } from 'react-bootstrap';
import {
  moveUpItemButton,
  moveDownItemButton,
  deleteItemButton,
  addItemButton,
} from '@/utils/ReorderingSwitcher';
import { EditFrame, useSitecoreContext } from '@sitecore-jss/sitecore-jss-nextjs';

const CarouselComponent = ({
  fields,
  params,
  className,
  slidesToShow,
}: {
  fields: CarouselProps['fields'];
  params: CarouselProps['params'];
  className: string;
  slidesToShow: number;
}) => {
  const { sitecoreContext } = useSitecoreContext();
  const isEditing = sitecoreContext && sitecoreContext?.pageEditing;
  //params
  const isLoop = params?.Loop === '1';
  const componentBackgroundColour = JSON.parse(params?.backgroundColorVariant)?.Value?.value
    ? `bg-${JSON.parse(params?.backgroundColorVariant)?.Value?.value}`
    : '';
  const isDeferLoading = Boolean(params?.deferLoading);

  //fields
  const images = fields?.data?.item?.children?.results || [];

  const sliderSettings = {
    dots: false,
    arrows: false,
    infinite: !isEditing && isLoop,
    speed: isEditing ? 0 : LogoCarouselConstants.SPEED,
    slidesToShow: slidesToShow,
    slidesToScroll: LogoCarouselConstants.SLIDES_TO_SCROLL,
    autoplay: !isEditing && images.length > slidesToShow,
    pauseOnHover: true,
    pauseOnFocus: true,
    autoplaySpeed: LogoCarouselConstants.AUTOPLAY_SPEED,
    variableWidth: false,
    draggable: !isEditing,
    swipe: !isEditing,
    accessibility: !isEditing,
  };

  return (
    <div className={`component logo-carousel ${componentBackgroundColour} ${className}`}>
      <div className="component-content">
        <Container>
          <Row>
            <div className="disable_wrap"></div>
            {Array.isArray(images) && images.length > 0 && (
              <Slider
                {...sliderSettings}
                className="logo-carousel_container"
                data-slider-type={className}
                aria-label="carousel"
                aria-roledescription="carousel"
                aria-live="polite"
              >
                {images.map(
                  (item, index) =>
                    item?.Image?.jsonValue && (
                      <div key={index} className="slick-slide">
                        <div className="image-wrapper">
                          <EditFrame
                            key={index}
                            title="Edit Content Item"
                            dataSource={{ itemId: String(item?.id || '') }}
                            buttons={[
                              moveUpItemButton,
                              moveDownItemButton,
                              addItemButton,
                              deleteItemButton,
                            ]}
                          >
                            <ImageItem
                              className="logo-img"
                              field={item.Image.jsonValue}
                              nextImageSrc={item.Image.src}
                              deferLoading={isDeferLoading}
                            />
                          </EditFrame>
                        </div>
                      </div>
                    )
                )}
              </Slider>
            )}
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default CarouselComponent;

export function Small4x({ fields, params }: CarouselProps) {
  return (
    <CarouselComponent fields={fields} params={params} className="small-4x" slidesToShow={4} />
  );
}

export function Small6x({ fields, params }: CarouselProps) {
  return (
    <CarouselComponent fields={fields} params={params} className="small-6x" slidesToShow={6} />
  );
}

export function XtraSmall8x({ fields, params }: CarouselProps) {
  return (
    <CarouselComponent fields={fields} params={params} className="xtrasmall-8x" slidesToShow={8} />
  );
}

export function OffsetOuter({ fields, params }: CarouselProps) {
  return (
    <CarouselComponent
      fields={fields}
      params={params}
      className="offset-outer-10-1"
      slidesToShow={10}
    />
  );
}
