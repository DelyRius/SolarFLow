import { renderToString } from 'react-dom/server';
import React from 'react';
import PvCalculator from './src/pages/PvCalculator';

console.log(renderToString(React.createElement(PvCalculator, { initialData: null })));
