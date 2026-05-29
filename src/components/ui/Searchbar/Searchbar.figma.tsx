import React from 'react';
import figma from '@figma/code-connect';
import { Searchbar } from './Searchbar';

figma.connect(Searchbar, 'https://www.figma.com/design/vUqgV0DOEvExQaaoGH6HgL/?node-id=19-5449', {
  example: () => <Searchbar label="어떤 도움이 필요하세요?" />,
});
