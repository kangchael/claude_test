import React from 'react';
import figma from '@figma/code-connect';
import { Thumbnail } from './Thumbnail';

figma.connect(Thumbnail, 'https://www.figma.com/design/vUqgV0DOEvExQaaoGH6HgL/?node-id=33-261', {
  props: {
    variant: figma.enum('menu', { default: 'default' }),
  },
  example: () => <Thumbnail variant="default" />,
});

figma.connect(Thumbnail, 'https://www.figma.com/design/vUqgV0DOEvExQaaoGH6HgL/?node-id=33-278', {
  props: {
    variant: figma.enum('menu', { avatar: 'avatar' }),
  },
  example: (props) => <Thumbnail variant="avatar" src="" alt="" />,
});

figma.connect(Thumbnail, 'https://www.figma.com/design/vUqgV0DOEvExQaaoGH6HgL/?node-id=33-277', {
  props: {
    variant: figma.enum('menu', { photo: 'photo' }),
  },
  example: (props) => <Thumbnail variant="photo" src="" alt="" />,
});
