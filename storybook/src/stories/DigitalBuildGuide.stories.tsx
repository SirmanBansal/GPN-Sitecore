import React, { useState } from "react";
import "./DigitalBuildGuide.css";

export default {
  title: "🧭 Digital Build Guide",
};

const allComponents = [
  {
    name: "ID16 Divider",
    category: "Elements",
    image: "/Component-Icons/DividerImage.jpg",
    navigateTo: "/?path=/docs/components-dividers--docs",
  },
  {
    name: "ID36 Feature Content",
    category: "Charts",
    image: "/Component-Icons/FeatureContents.jpg",
    navigateTo: "/?path=/docs/components-featurecontent--docs",
  },
  {
    name: "ID20 Pill Link Table",
    category: "Lists",
    image: "/Component-Icons/PillLink.jpg",
    navigateTo: "/?path=/docs/components-pilllinktable--docs",
  },
  {
    name: "ID22 Content Stats",
    category: "Statistics",
    image: "/Component-Icons/conentstats.jpg",
    navigateTo: "/?path=/docs/components-content-stats--docs",
  },
  {
    name: "ID21 Content List",
    category: "Lists",
    image: "/Component-Icons/contentlist.jpg",
    navigateTo: "/?path=/docs/components-content-list--docs",
  },
  {
    name: "ID41 Case Study",
    category: "Case study",
    image: "/Component-Icons/casestudy.jpg",
    navigateTo: "/?path=/docs/components-casestudy--docs",
  },
  {
    name: "ID30 Quote Logo Frame",
    category: "Testimonial",
    image: "/Component-Icons/quotelogoframe.jpg",
    navigateTo: "/?path=/docs/components-quotelogoframecard--docs",
  },
  {
    name: "ID46 Content Logo Grid",
    category: "Content Logo Grid ",
    image: "",
    navigateTo: "/?path=/docs/components-contentlogogrid--docs",
  },
  {
    name: "ID51 Case Study Hero",
    category: "Case Study Hero",
    image: "",
    navigateTo: "/?path=/docs/components-casestudyhero--docs",
  },
  {
    name: "ID43 Image Inset Testimonial",
    category: "Image Inset Testimonial",
    image: "/Component-Icons/imageinset.jpg",
    navigateTo: "/?path=/docs/components-imageinsettestimonial--docs",
  },
  {
    name: "ID32 Featured Hero",
    category: "Featured Hero",
    image: "",
    navigateTo: "/?path=/docs/components-featuredhero--docs",
  },
  {
    name: "ID15 - Copy Banner",
    category: "Banners",
    image: "/Component-Icons/copybanner.jpg",
    navigateTo: "/?path=/docs/components-copybanner--docs",
  },
  {
    name: "ID18 - Content Card",
      category: "Cards",
    image: "/Component-Icons/contentcard.jpg",
    navigateTo: "/?path=/docs/components-content-cards--docs",
  },
  {
    name: "ID29 Quote Card Carousel",
    category: "Testimonial",
    image: "/Component-Icons/quotecardcarousel.jpg",
    navigateTo: "/?path=/docs/components-quotecardcarousel--docs",
  },
  {
    name: "ID26 Promo Hi Lo Card",
      category: "Cards",
    image: "",
    navigateTo: "/?path=/docs/components-promohilo--docs",
  },
  {
    name: "ID37 Feature Vertical Video",
    category: "Media",
    image: "/Component-Icons/FeatureVetVideo.jpg",
    navigateTo: "/?path=/docs/components-featureverticalvideo--docs",
  },
  {
    name: "ID4 L1 Hero",
    category: "Heroes",
    image: "",
    navigateTo: "/?path=/docs/components-l1hero--docs",
  },
  {
    name: "ID7 L3 Hero",
    category: "Heroes",
    image: "/Component-Icons/l3hero.jpg",
    navigateTo: "/?path=/docs/components-l3hero--docs",
  },
  {
    name: "ID13 L4 Hero",
    category: "Heroes",
    image: "/Component-Icons/l4hero.jpg",
    navigateTo: "/?path=/docs/components-l4-hero--docs",
  },
  {
    name: "ID50 Case Study Carousel",
    category: "Case Study Cards",
    image: "",
    navigateTo: "/?path=/docs/components-casestudycarousel--docs",
  },
  {
    name: "ID42 Image Parallax Text Block",
    category: "Image Parallax Text Block",
    image: "/Component-Icons/imageparallax.jpg",
    navigateTo: "/?path=/docs/components-imageparallaxtextblock--docs",
  },
  {
    name: "ID8 Media Banner",
    category: "Banners",
    image: "/Component-Icons/mediabanner.jpg",
    navigateTo: "/?path=/docs/components-mediabanner--docs",
  },
  {
    name: "ID9 Media Banner Parallax",
    category: "Banners",
    image: "/Component-Icons/mediaparallax.jpg",
    navigateTo: "/?path=/docs/components-mediabannerparallax--docs",
  },
  {
    name: "ID10 Media Banner Steps",
    category: "Banners",
    image: "/Component-Icons/mediasteps.jpg",
    navigateTo: "/?path=/docs/components-mediabannersteps--docs",
  },
  {
    name: "ID28 Quote Image",
    category: "Testimonial",
    image: "/Component-Icons/quoteimage.jpg",
    navigateTo: "/?path=/docs/components-quoteimage--docs",
  },
  {
    name: "ID31 Quote Copy Card",
    category: "Testimonial",
    image: "/Component-Icons/quotecopycard.jpg",
    navigateTo: "/?path=/docs/components-quotecopycard--docs",
  },
  {
    name: "ID45 Product Spotlight",
    category: "Product Spotlight",
    image: "/Component-Icons/productspotlight.jpg",
    navigateTo: "/?path=/docs/components-productspotlight--docs",
  },
  {
    name: "ID33 Form Banner",
    category: "Forms",
    image: "/Component-Icons/formbanner.jpg",
    navigateTo: "/?path=/docs/components-formbanner--docs",
  },
  {
    name: "ID12 Form In Page",
    category: "Forms",
    image: "/Component-Icons/formpagewide.jpg",
    navigateTo: "/?path=/docs/components-forminpage--docs",
  },
  {
    name: "ID39 RTE Sub Layouts",
    category: "Page Templates",
    image: "/Component-Icons/Center.jpg",
    navigateTo: "/?path=/docs/components-pagetemplates--pagetemplate",
  },
  {
    name: "ID14 Product Card",
      category: "Cards",
    image: "/Component-Icons/producttwocard.jpg",
    navigateTo: "/?path=/docs/components-product-card--docs",
  },
  {
    name: "ID23 Promo Card",
      category: "Cards",
    image: "/Component-Icons/promotwocard.jpg",
    navigateTo: "/?path=/docs/components-promo-card--docs",
  },
  {
    name: "ID49 Plan Selector Card",
      category: "Cards",
    image: "",
    navigateTo: "/?path=/docs/components-plan-selector-cards--docs",
  },
  {
    name: "ID19 Accordion",
    category: "Lists",
    image: "/Component-Icons/accordion.jpg",
    navigateTo: "/?path=/story/components-accordion--default",
  },
  {
    name: "ID17 Logo Carousel",
    category: "Carousel",
    image: "",
    navigateTo: "/?path=/docs/components-logocarousel--docs",
  },
  {
    name: "ID 6/7  L2 Hero",
      category: "Heroes",
    image: "",
    navigateTo: "/?path=/docs/components-l2hero--l2hero",
  },
  {
    name: "ID47 Selector Bundle Cards",
    category: "Selector Bundle Cards",
    image: "",
    navigateTo: "/?path=/docs/components-selectorbundlecards--docs",
  },
  {
    name: "ID27 Icon Card List",
      category: "Cards",
    image: "",
    navigateTo: "/?path=/docs/components-iconcardlist--docs",
  },
  {
    name: "ID2 Header",
    category: "Header",
    image: "",
    navigateTo: "/?path=/docs/components-header--docs",
  },
  {
    name: "ID3 Footer",
    category: "Footer",
    image: "",
    navigateTo: "/?path=/docs/components-footer--docs",
  },
  {
    name: "ID11 Media Banner Icon List",
    category: "Banners",
    image: "",
    navigateTo: "/?path=/docs/components-media-banner-icon-list--docs",
  },
];

const categories = [
  "All",
  ...[...new Set(allComponents.map((c) => c.category.trim()))].sort((a, b) =>
    a.localeCompare(b)
  ),
];


export const BuildGuideLandingPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = allComponents.filter(({ name, category }) => {
    const matchesCategory =
      selectedCategory === "All" || category === selectedCategory;
    const matchesSearch = name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="page-container">
      <h1 className="page-header">Digital Build Guide</h1>

      <div className="filter-search-row">
        <div className="filter-controls">
          <label className="filter-label">Filter by</label>
          <select
            className="filter-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((category, i) => (
              <option key={i} value={category}>
                {category}
              </option>
            ))}
          </select>

          <button
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="show-all-button"
          >
            Show all
          </button>
        </div>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>

      <div className="component-grid">
        {filtered.map((item, idx) => (
          <a key={idx} className="component-card" href={item.navigateTo}>
            <div className="card-top">
              <h3>{item.name}</h3>
            </div>
            {item.image && (
              <img src={item.image} alt={item.name} className="card-image" />
            )}
          </a>
        ))}
      </div>
    </div>
  );
};
