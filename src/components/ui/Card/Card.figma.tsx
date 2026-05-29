import React from 'react';
import figma from '@figma/code-connect';
import { Card } from './Card';

figma.connect(Card, 'https://www.figma.com/design/vUqgV0DOEvExQaaoGH6HgL/?node-id=19-5154', {
  props: {
    size: figma.enum('size', { lg: 'lg' }),
  },
  example: (props) => <Card variant="lg" title="지출 통장" amount="1,500,211원" />,
});

figma.connect(Card, 'https://www.figma.com/design/vUqgV0DOEvExQaaoGH6HgL/?node-id=19-5253', {
  props: {
    size: figma.enum('size', { sm: 'sm' }),
  },
  example: (props) => <Card variant="sm" title="한달 적금" amount="50,000원" />,
});
