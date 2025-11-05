import { Meta, StoryObj } from "@storybook/react";
import FormBanner from "@components/layout/Forms/FormBanner/FormBanner";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
} from "@storybook-options";

interface FormBannerData {
  title: string;
  tag: string;
  details: string;
  backgroundColor: string;
  titleHeadingLevel: string;
  titleFontSize: string;
  tagFontSize: string;
}

const createFormBannerStructure = (data: FormBannerData) => ({
  title: { jsonValue: { value: data.title } },
  tag: { jsonValue: { value: data.tag } },
  details: { jsonValue: { value: data.details } },
  backgroundColorVariant: {
    targetItem: {
      value: {
        jsonValue: { value: data.backgroundColor },
      },
    },
  },
  titleHeadingLevel: {
    jsonValue: { value: data.titleHeadingLevel },
  },
  titleFontSize: {
    jsonValue: { value: data.titleFontSize },
  },
  tagFontSize: {
    jsonValue: { value: data.tagFontSize },
  },
});

interface StoryArgs {
  Title: string;
  Tag: string;
  Details: string;
  Background: string;
  TitleHeadingLevel: string;
  TitleFontSize: string;
  TagFontSize: string;
}

const meta: Meta<StoryArgs> = {
  title: "Components/FormBanner",
  argTypes: {
    Title: { control: "text", table: { category: "Banner" } },
    Tag: { control: "text", table: { category: "Banner" } },
    Details: { control: "text", table: { category: "Banner" } },
    Background: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Banner" },
    },
    TitleHeadingLevel: {
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Banner" },
    },
    TitleFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Banner" },
    },
    TagFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Banner" },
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
</p></div></div></fieldset><fieldset class="form-group"><button type="submit" class="btn btn-cta-primary" value="Submit" name="fxb.712642e6-89b5-4b96-986c-11aacfc07db6.60f41d49-9890-4fc0-98d3-1db8bd09aa0e" id="fxb_712642e6-89b5-4b96-986c-11aacfc07db6_60f41d49-9890-4fc0-98d3-1db8bd09aa0e">Submit</button></fieldset></fieldset></form>

      `,
    },
  },
};
export const DynamicFormBanner: Story = {
  args: {
    Title: "Stay ahead.<br/>Stay informed.",
    Tag: "Never miss an insight",
    Details: "Subscribe and stay ahead of the latest trends.",
    Background: "",
    TitleHeadingLevel: "",
    TitleFontSize: "",
    TagFontSize: "",
  },

  render: (args: StoryArgs) => {
    const backendData: FormBannerData = {
      title: args.Title,
      tag: args.Tag,
      details: args.Details,
      backgroundColor: args.Background,
      titleHeadingLevel: args.TitleHeadingLevel,
      titleFontSize: args.TitleFontSize,
      tagFontSize: args.TagFontSize,
    };

    return (
      <FormBanner
        params={{
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.Background },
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
        }}
        fields={{
          data: {
            item: createFormBannerStructure(backendData),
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
