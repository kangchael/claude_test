import React from 'react';
import figma from '@figma/code-connect';
import { BannerImage } from './BannerImage';

figma.connect(BannerImage, 'https://www.figma.com/design/vUqgV0DOEvExQaaoGH6HgL/?node-id=172-695', {
  example: () => <BannerImage />,
});
