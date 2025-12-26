import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { FluentProvider, webLightTheme } from '@fluentui/react-components';
import { FormProvider } from './Contexto';
import AppRoutes from './Routes';

const root = createRoot(document.getElementById('root'));

root.render(
  <BrowserRouter>
    <FormProvider>
        <FluentProvider theme={webLightTheme}>
        <AppRoutes/>
        </FluentProvider>
    </FormProvider>
  </BrowserRouter>
);