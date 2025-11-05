import { Meta, StoryObj } from "@storybook/react";
import { Split, Wide } from "@components/layout/Forms/FormInPage/FormInPage";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
} from "@storybook-options";

interface FormInPageData {
  title: string;
  tag: string;
  details: string;
  logo: {
    value: {
      src: string;
      alt: string;
    };
  };
  backgroundColor: string;
  formSectionBackground: string;
  titleHeadingLevel: string;
  titleFontSize: string;
  tagFontSize: string;
  descriptionFontSize: string;
}

const createFormInPageStructure = (data: FormInPageData) => ({
  title: { jsonValue: { value: data.title } },
  tag: { jsonValue: { value: data.tag } },
  details: { jsonValue: { value: data.details } },
  logo: {
    jsonValue: {
      value: {
        src: data.logo.value.src,
        alt: data.logo.value.alt,
      },
    },
  },
});

interface StoryArgs {
  Title: string;
  Tag: string;
  Details: string;
  LogoSrc: string;
  LogoAlt: string;
  Background: string;
  FormSectionBackground: string;
  TitleHeadingLevel: string;
  TitleFontSize: string;
  TagFontSize: string;
  DescriptionFontSize: string;
}

const meta: Meta<StoryArgs> = {
  title: "Components/FormInPage",
  argTypes: {
    Title: { control: "text", table: { category: "Content" } },
    Tag: { control: "text", table: { category: "Content" } },
    Details: { control: "text", table: { category: "Content" } },
    LogoSrc: {
      control: "text",
      table: { category: "Content" },
      description: "Path to the logo image in the public/images folder",
    },
    LogoAlt: {
      control: "text",
      table: { category: "Content" },
      description: "Alt text for the logo image",
    },
    Background: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
    },
    FormSectionBackground: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
    },
    TitleHeadingLevel: {
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    TitleFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    TagFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    DescriptionFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;
const mockFormContent = {
  uid: "form-placeholder",
  componentName: "Form",
  fields: {
    Text: {
      value: `
<form class="sitecore-forms dynform-5309b0db8da24e6e9f6cda6b9cefdede" action="" method="POST" data-gpn-form-id="5309b0db8da24e6e9f6cda6b9cefdede" data-gpn-form-name="TouchnetBlogSubscribe"><div class="form-errors"></div><fieldset class="form-group"><fieldset class="form-group"><h5 class="">Tell us about you</h5></fieldset></fieldset><fieldset class="row"><fieldset class="form-group col-md-6"><label for="fxb_712642e6-89b5-4b96-986c-11aacfc07db6_Fields_8eea5a7c-cc0e-469d-ae7a-0ba53f742d02__Value" class="">First Name *</label><input type="text" class="form-control" id="fxb_712642e6-89b5-4b96-986c-11aacfc07db6_Fields_8eea5a7c-cc0e-469d-ae7a-0ba53f742d02__Value" name="fxb.712642e6-89b5-4b96-986c-11aacfc07db6.Fields[8eea5a7c-cc0e-469d-ae7a-0ba53f742d02].Value" maxlength="255" placeholder="" value=""></fieldset><fieldset class="form-group col-md-6"><label for="fxb_712642e6-89b5-4b96-986c-11aacfc07db6_Fields_b7d8c9ce-f93b-444f-abb7-e2e347eb4363__Value" class="">Last Name *</label><input type="text" class="form-control" id="fxb_712642e6-89b5-4b96-986c-11aacfc07db6_Fields_b7d8c9ce-f93b-444f-abb7-e2e347eb4363__Value" name="fxb.712642e6-89b5-4b96-986c-11aacfc07db6.Fields[b7d8c9ce-f93b-444f-abb7-e2e347eb4363].Value" maxlength="255" placeholder="" value=""></fieldset><fieldset class="form-group col-md-6"><label for="fxb_712642e6-89b5-4b96-986c-11aacfc07db6_Fields_cf9b863f-867f-41bc-8362-b640b079c7c7__Value" class="">Email *</label><input type="email" class="form-control" id="fxb_712642e6-89b5-4b96-986c-11aacfc07db6_Fields_cf9b863f-867f-41bc-8362-b640b079c7c7__Value" name="fxb.712642e6-89b5-4b96-986c-11aacfc07db6.Fields[cf9b863f-867f-41bc-8362-b640b079c7c7].Value" maxlength="255" placeholder="" value=""></fieldset><fieldset class="form-group col-md-6"><label for="fxb_712642e6-89b5-4b96-986c-11aacfc07db6_Fields_48eccba3-db61-4445-bf80-74065063ded7__Value" class="">Company Name *</label><input type="text" class="form-control" id="fxb_712642e6-89b5-4b96-986c-11aacfc07db6_Fields_48eccba3-db61-4445-bf80-74065063ded7__Value" name="fxb.712642e6-89b5-4b96-986c-11aacfc07db6.Fields[48eccba3-db61-4445-bf80-74065063ded7].Value" maxlength="255" placeholder="" value=""></fieldset><fieldset class="form-group col-md-12 has-check"><label for="fxb_712642e6-89b5-4b96-986c-11aacfc07db6_Fields_51a87e80-fcb3-439a-a0d3-b3b57070437c__Value" class=""><input type="checkbox" class="" id="fxb_712642e6-89b5-4b96-986c-11aacfc07db6_Fields_51a87e80-fcb3-439a-a0d3-b3b57070437c__Value" name="fxb.712642e6-89b5-4b96-986c-11aacfc07db6.Fields[51a87e80-fcb3-439a-a0d3-b3b57070437c].Value" value="true"> Yes, I'd like to receive marketing communications from Global Payments company.</label><div><div class="html-content"><p class="p-sm">By signing up, I agree to TouchNet's <a href="/privacy-policy" target="blank">Privacy Policy</a>.
</p></div></div></fieldset><fieldset class="form-group"><button type="submit" class="btn btn-lg btn-cta-primary" value="Submit" name="fxb.712642e6-89b5-4b96-986c-11aacfc07db6.60f41d49-9890-4fc0-98d3-1db8bd09aa0e" id="fxb_712642e6-89b5-4b96-986c-11aacfc07db6_60f41d49-9890-4fc0-98d3-1db8bd09aa0e">Submit</button></fieldset></fieldset></form>

      `,
    },
  },
};
export const SplitFormInPage: Story = {
  args: {
    Title: "Don't hesitate! The quick brown fox jumps over the lazy dog",
    Tag: "About",
    Details:
      "<p>Fusce at metus consequat, molestie enim sit amet, consequat justo. Vivamus eu mattis elit. Mauris ultrices sapien sed augue porta quis.</p><p><strong>How to:</strong><br />Quisque convallis, metus placerat dictum volutpat.</p><ul><li>Morbi fermentum suscipit quam id molestie.</li><li>Sed egestas semper sodales.</li><li>Vivamus eget ligula in augue hendrerit varius.</li></ul><p><strong>Looking for technical support?</strong><br />Get help when you need it. Our support team is available 24 hours a day, seven days a week.</p>",
    LogoSrc: "/images/Forms/logo.svg",
    LogoAlt: "Form Logo",
    Background: "",
    FormSectionBackground: "",
    TitleHeadingLevel: "",
    TitleFontSize: "",
    TagFontSize: "",
    DescriptionFontSize: "",
  },

  render: (args: StoryArgs) => {
    const backendData: FormInPageData = {
      title: args.Title,
      tag: args.Tag,
      details: args.Details,
      logo: {
        value: {
          src: args.LogoSrc,
          alt: args.LogoAlt,
        },
      },
      backgroundColor: args.Background,
      formSectionBackground: args.FormSectionBackground,
      titleHeadingLevel: args.TitleHeadingLevel,
      titleFontSize: args.TitleFontSize,
      tagFontSize: args.TagFontSize,
      descriptionFontSize: args.DescriptionFontSize,
    };

    // Mock form placeholder content

    return (
      <Split
        params={{
          FieldNames: "Split",
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.Background },
          }),
          FormSectionBackground: JSON.stringify({
            Value: { value: args.FormSectionBackground },
          }),
          titleHeadingLevel: JSON.stringify({
            Value: { value: args.TitleHeadingLevel },
          }),
          titleFontSize: JSON.stringify({
            Value: { value: args.TitleFontSize },
          }),
          tagFontSize: JSON.stringify({
            Value: { value: args.TagFontSize },
          }),
          descriptionFontSize: JSON.stringify({
            Value: { value: args.DescriptionFontSize },
          }),
        }}
        fields={{
          data: {
            item: createFormInPageStructure(backendData),
          },
        }}
        rendering={{
          componentName: "FormInPage",
          placeholders: {
            "headless-form": [mockFormContent],
          },
        }}
      />
    );
  },
};

export const WideFormInPage: Story = {
  args: {
    Title: "Don't hesitate! The quick brown fox jumps over the lazy dog",
    Tag: "About",
    Details:
      "<p>Fusce at metus consequat, molestie enim sit amet, consequat justo. Vivamus eu mattis elit. Mauris ultrices sapien sed augue porta quis.</p><p><strong>How to:</strong><br />Quisque convallis, metus placerat dictum volutpat.</p><ul><li>Morbi fermentum suscipit quam id molestie.</li><li>Sed egestas semper sodales.</li><li>Vivamus eget ligula in augue hendrerit varius.</li></ul><p><strong>Looking for technical support?</strong><br />Get help when you need it. Our support team is available 24 hours a day, seven days a week.</p>",
    LogoSrc: "/images/Forms/logo.svg",
    LogoAlt: "Form Logo",
    Background: "",
    FormSectionBackground: "",
    TitleHeadingLevel: "",
    TitleFontSize: "",
    TagFontSize: "",
    DescriptionFontSize: "",
  },

  render: (args: StoryArgs) => {
    const backendData: FormInPageData = {
      title: args.Title,
      tag: args.Tag,
      details: args.Details,
      logo: {
        value: {
          src: args.LogoSrc,
          alt: args.LogoAlt,
        },
      },
      backgroundColor: args.Background,
      formSectionBackground: args.FormSectionBackground,
      titleHeadingLevel: args.TitleHeadingLevel,
      titleFontSize: args.TitleFontSize,
      tagFontSize: args.TagFontSize,
      descriptionFontSize: args.DescriptionFontSize,
    };

    return (
      <Wide
        params={{
          FieldNames: "Wide",
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.Background },
          }),
          FormSectionBackground: JSON.stringify({
            Value: { value: args.FormSectionBackground },
          }),
          titleHeadingLevel: JSON.stringify({
            Value: { value: args.TitleHeadingLevel },
          }),
          titleFontSize: JSON.stringify({
            Value: { value: args.TitleFontSize },
          }),
          tagFontSize: JSON.stringify({
            Value: { value: args.TagFontSize },
          }),
          descriptionFontSize: JSON.stringify({
            Value: { value: args.DescriptionFontSize },
          }),
        }}
        fields={{
          data: {
            item: createFormInPageStructure(backendData),
          },
        }}
        rendering={{
          componentName: "FormInPage",
          placeholders: {
            "headless-form": [mockFormContent],
          },
        }}
      />
    );
  },
};
