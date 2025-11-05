/*Dataweavers - context. This page is a copy of the src\Head\Corporate\src\pages\[[...path]].tsx page but converted to SSR, 
as per: https://doc.sitecore.com/xmc/en/developers/jss/latest/jss-xmc/switch-the-pre-rendering-method-in-a-jss-next-js-app.html*/

import { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import NotFound from 'src/NotFound';
import Layout from 'src/Layout';
import {
  RenderingType,
  SitecoreContext,
  ComponentPropsContext,
  EditingComponentPlaceholder,
} from '@sitecore-jss/sitecore-jss-nextjs';
import { handleEditorFastRefresh } from '@sitecore-jss/sitecore-jss-nextjs/utils';
import { SitecorePageProps } from 'lib/page-props';
import { sitecorePagePropsFactory } from 'lib/page-props-factory';
import { componentBuilder } from 'temp/componentBuilder';

// Add trackingDisabled to the props interface
interface SSRPageProps extends SitecorePageProps {
  trackingDisabled?: boolean;
}

const SitecorePage = ({
  notFound,
  componentProps,
  layoutData,
  headLinks,
  trackingDisabled,
}: SSRPageProps): JSX.Element => {
  useEffect(() => {
    // Since Sitecore editors do not support Fast Refresh, need to refresh editor chromes after Fast Refresh finished
    handleEditorFastRefresh();
  }, []);

  if (notFound || !layoutData.sitecore.route) {
    // Shouldn't hit this (as long as 'notFound' is being returned below), but just to be safe
    return <NotFound />;
  }

  const isEditing = layoutData.sitecore.context.pageEditing;
  const isComponentRendering =
    layoutData.sitecore.context.renderingType === RenderingType.Component;

  return (
    <ComponentPropsContext value={componentProps}>
      <SitecoreContext
        componentFactory={componentBuilder.getComponentFactory({ isEditing })}
        layoutData={layoutData}
      >
        {/*
          Sitecore Pages supports component rendering to avoid refreshing the entire page during component editing.
          If you are using Experience Editor only, this logic can be removed, Layout can be left.
        */}
        {isComponentRendering ? (
          <EditingComponentPlaceholder rendering={layoutData.sitecore.route} />
        ) : (
          <Layout
            layoutData={layoutData}
            headLinks={headLinks}
            trackingDisabled={trackingDisabled}
          />
        )}
      </SitecoreContext>
    </ComponentPropsContext>
  );
};

// This function gets called at runtime build time on server-side.
export const getServerSideProps: GetServerSideProps = async (context) => {
  try {
    const props = await sitecorePagePropsFactory.create(context);

    return {
      props: {
        ...props,
        trackingDisabled: true, // Disable tracking in SSR pages
      },
      notFound: props.notFound, // Returns custom 404 page with a status code of 404 when true
    };
  } catch (err) {
    console.error('Error in getStaticProps:', err);
    return { notFound: true };
  }
};

export default SitecorePage;
