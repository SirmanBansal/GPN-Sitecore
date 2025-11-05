import { Meta, StoryObj } from "@storybook/react";
import TabsComponent from '@components/layout/TabsComponent/TabsComponent';
import { TabsProps } from '@components/layout/TabsComponent/TabsComponent.types';
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS
} from "@storybook-options";

const Tabs_Style_Options = [
  'bar-slider',
  'pill-heading',
];
interface StoryArgs {
  Title: string;
  Details: string;
  Tab1Heading: string;
  Tab1Content: string;
  Tab2Heading: string;
  Tab2Content: string;
  Tab3Heading: string;
  Tab3Content: string;
  TitleHeadingLevel: string;
  TitleFontSize: string;
  DescriptionFontSize: string;
  BackgroundColor: string;
  TabStyle: string;
}

const meta: Meta<StoryArgs> = {
  title: 'Components/Tabs',
  component: TabsComponent,
  argTypes: {
    Title: { control: 'text', table: { category: 'Tabs' } },
    Details: { control: 'text', table: { category: 'Tabs' } },
    Tab1Heading: { control: 'text', table: { category: 'Tabs' } },
    Tab1Content: { control: 'text', table: { category: 'Tabs' } },
    Tab2Heading: { control: 'text', table: { category: 'Tabs' } },
    Tab2Content: { control: 'text', table: { category: 'Tabs' } },
    Tab3Heading: { control: 'text', table: { category: 'Tabs' } },
    Tab3Content: { control: 'text', table: { category: 'Tabs' } },
    TitleHeadingLevel: {
      control: 'select',
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: 'Typography' },
    },
    TitleFontSize: {
      control: 'select',
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: 'Typography' },
    },
    DescriptionFontSize: {
      control: 'select',
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: 'Typography' },
    },
    BackgroundColor: {
      control: 'select',
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: 'Layout' },
    },
    TabStyle: {
      control: 'select',
      options: Tabs_Style_Options,
      table: { category: 'Layout' },
    },
  },
  parameters: {
    controls: {
      exclude: ['rendering', 'params'],
    },
  },
};

export default meta;

type Story = StoryObj<StoryArgs>;

const createTabsStructure = (args: StoryArgs) => ([
  {
    id: '1',
    Heading: { jsonValue: { value: args.Tab1Heading } },
    Content: { jsonValue: { value: args.Tab1Content } },
    placeholderIndex: { jsonValue: { value: 0 } },
  },
  {
    id: '2',
    Heading: { jsonValue: { value: args.Tab2Heading } },
    Content: { jsonValue: { value: args.Tab2Content } },
    placeholderIndex: { jsonValue: { value: 1 } },
  },
  {
    id: '3',
    Heading: { jsonValue: { value: args.Tab3Heading } },
    Content: { jsonValue: { value: args.Tab3Content } },
    placeholderIndex: { jsonValue: { value: 2 } },
  },
]);

export const DynamicTabs: Story = {
  args: {
    Title: 'Connection selection pixel fill community variant',
    Details: '<p>Mask duplicate flatten star flatten font group. Inspect stroke content team font create figjam follower align. Frame rotate fill resizing prototype follower ipsum selection link. Bullet inspect background scale list vector ipsum move edit star duplicate.</p>',
    Tab1Heading: 'Tab 1',
    Tab1Content: '<h3>Unmatched scale - Tab Item 1</h3><p>We provide a unique end-to-end global commerce platform — in 170 countries. So you can grow and reach new markets, without managing multiple vendors. We provide a unique end-to-end global commerce platform — in 170 countries. So you can grow and reach new markets, without managing multiple vendors.</p>',
    Tab2Heading: 'Tab 2',
    Tab2Content: '<h3>Unmatched scale - Tab Item 2</h3><p>We provide a unique end-to-end global commerce platform — in 170 countries. So you can grow and reach new markets, without managing multiple vendors. We provide a unique end-to-end global commerce platform — in 170 countries. So you can grow and reach new markets, without managing multiple vendors. We provide a unique end-to-end global commerce platform — in 170 countries. So you can grow and reach new markets, without managing multiple vendors. We provide a unique end-to-end global commerce platform — in 170 countries. So you can grow and reach new markets, without managing multiple vendors.</p>',
    Tab3Heading: 'Tab 3',
    Tab3Content: '<h3>Unmatched scale - Tab Item 3</h3><p>We provide a unique end-to-end global commerce platform — in 170 countries. So you can grow and reach new markets, without managing multiple vendors. We provide a unique end-to-end global commerce platform — in 170 countries. So you can grow and reach new markets, without managing multiple vendors. We provide a unique end-to-end global commerce platform — in 170 countries. So you can grow and reach new markets, without managing multiple vendors. </p>',
    TitleHeadingLevel: '',
    TitleFontSize: '',
    DescriptionFontSize: '',
    BackgroundColor: '',
    TabStyle: '',
  },
  render: (args: StoryArgs) => {
    const mockProps: TabsProps = {
      rendering: {
        fields: {
          data: {
            item: {
              Title: { jsonValue: { value: args.Title } },
              Details: { jsonValue: { value: args.Details } },
              children: {
                results: createTabsStructure(args),
              },
            },
          },
        },
      } as any,
      params: {
        titleHeadingLevel: args.TitleHeadingLevel
          ? JSON.stringify({ Value: { value: args.TitleHeadingLevel } })
          : '',
        titleFontSize: args.TitleFontSize
          ? JSON.stringify({ Value: { value: args.TitleFontSize } })
          : '',
        descriptionFontSize: args.DescriptionFontSize
          ? JSON.stringify({ Value: { value: args.DescriptionFontSize } })
          : '',
        backgroundColorVariant: args.BackgroundColor
          ? JSON.stringify({ Value: { value: args.BackgroundColor } })
          : '',
        Styles: args.TabStyle,
        browFontSize: '',
      },
    };
    return <TabsComponent {...mockProps} />;
  },
};

