import React, { useEffect, useRef, useState } from 'react';
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { Form } from '@sitecore-jss/sitecore-jss-react-forms';
import { NextRouter, withRouter } from 'next/router';
import { sitecoreApiKey } from 'temp/config';
import CustomFieldFactory from './CustomFieldFactory';
import { useI18n } from 'next-localization';
import AddVwoFormTracking from 'utils/AddVwoFormTracking';
import type { Form as SitecoreFormComponent } from '@sitecore-jss/sitecore-jss-react-forms';
import type { SitecoreForm as BaseSitecoreForm } from '@sitecore-jss/sitecore-jss-forms';

interface ExtendedSitecoreForm extends BaseSitecoreForm {
  isGoogleRecaptchaRequired?: boolean;
}

const recaptchaKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '';

interface FormCompProps {
  fields: ExtendedSitecoreForm;
  router: NextRouter;
}

// 👇 Hook-using inner component
const HeadlessFormWithRecaptchaInner = (props: FormCompProps) => {
  const formRef = useRef<SitecoreFormComponent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { executeRecaptcha } = useGoogleReCaptcha();
  const { t } = useI18n();
  const propsFieldData = props?.fields || {};
  const formModel = AddVwoFormTracking(propsFieldData);
  useEffect(() => {
    // Check if we are on the client-side before accessing `document`
    if (typeof document !== 'undefined') {
      const formElement = document.querySelector(`.${formModel.class}`);
      if (formElement) {
        formElement.setAttribute('data-gpn-form-id', formModel['data-gpn-form-id']);
        formElement.setAttribute('data-gpn-form-name', formModel['data-gpn-form-name']);
      }
    }
  }, [formModel]);

  async function googleReCaptchaVerification(): Promise<boolean> {
    if (!executeRecaptcha) {
      setError(`${t('Recaptcha is not available')}`);
      return false;
    }

    let gReCaptchaToken: string;
    try {
      gReCaptchaToken = await executeRecaptcha('Form');
    } catch (error) {
      setError(`${t('Recaptcha is Failing')}`);
      return false;
    }

    let captchaVerifyResponse: Response;
    try {
      captchaVerifyResponse = await fetch('/api/recaptchaVerify', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ gReCaptchaToken: gReCaptchaToken }),
      });
    } catch (error) {
      setError(`${t('Network Error')}`);
      return false;
    }

    if (captchaVerifyResponse.status === 200) {
      const responseData = await captchaVerifyResponse.json();
      const { score, success } = responseData;

      if (score > 0.5 && success) {
        setError(null);
        return true;
      } else {
        setError(`${t('Recaptcha is Failing')}`);
        return false;
      }
    } else {
      setError(`${t('Recaptcha is Failing')}`);
      return false;
    }
  }

  useEffect(() => {
    const formInstance = formRef.current;
    if (!formInstance) return;
    const FormPrototype = Object.getPrototypeOf(formInstance);
    const originalOnSubmit = FormPrototype.onSubmit.bind(formInstance);
    formInstance.onSubmit = async function (e: React.FormEvent<HTMLFormElement>) {
      e.preventDefault();

      const isVerified = await googleReCaptchaVerification();

      if (isVerified) {
        originalOnSubmit(e);
      } else {
        return;
      }
    };
  }, [executeRecaptcha]);

  return (
    <>
      <Form
        language={props.router.locale}
        form={propsFieldData}
        sitecoreApiHost={''}
        sitecoreApiKey={sitecoreApiKey}
        onRedirect={(url) => props.router.push(url)}
        className={`sitecore-forms ${formModel?.class}`}
        fieldFactory={CustomFieldFactory}
        ref={formRef}
      />
      {error && (
        <div className="recaptcha-error">
          <span>{error}</span>
        </div>
      )}
    </>
  );
};

// 👇 Top-level component
const HeadlessForm = (props: FormCompProps) => {
  const propsFieldData = props?.fields || {};
  const formModel = AddVwoFormTracking(propsFieldData);
  useEffect(() => {
    // Check if we are on the client-side before accessing `document`
    if (typeof document !== 'undefined') {
      const formElement = document.querySelector(`.${formModel.class}`);
      if (formElement) {
        formElement.setAttribute('data-gpn-form-id', formModel['data-gpn-form-id']);
        formElement.setAttribute('data-gpn-form-name', formModel['data-gpn-form-name']);
      }
    }
  }, [formModel]);
  const shouldRunRecaptcha = props.fields?.isGoogleRecaptchaRequired === true;

  return shouldRunRecaptcha ? (
    <GoogleReCaptchaProvider
      reCaptchaKey={recaptchaKey}
      scriptProps={{
        async: false,
        defer: false,
        appendTo: 'head',
        nonce: undefined,
      }}
    >
      <HeadlessFormWithRecaptchaInner fields={propsFieldData} router={props.router} />
    </GoogleReCaptchaProvider>
  ) : (
    <Form
      language={props.router.locale}
      form={propsFieldData}
      sitecoreApiHost={''}
      sitecoreApiKey={sitecoreApiKey}
      onRedirect={(url) => props.router.push(url)}
      className={`sitecore-forms ${formModel?.class}`}
      fieldFactory={CustomFieldFactory}
    />
  );
};

export default withRouter(HeadlessForm);
