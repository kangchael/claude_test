import figma from '@figma/code-connect';
import { Fab } from './Fab';

figma.connect(Fab, 'https://www.figma.com/design/vUqgV0DOEvExQaaoGH6HgL/?node-id=19-4946', {
  props: {
    state: figma.enum('property1', {
      default: 'default',
    }),
  },
  example: (props) => <Fab state={props.state} />,
});
