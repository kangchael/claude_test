import figma from '@figma/code-connect';
import { StatusBar } from './StatusBar';

figma.connect(StatusBar, 'https://www.figma.com/design/vUqgV0DOEvExQaaoGH6HgL/?node-id=19-5746', {
  example: () => <StatusBar time="9:41" />,
});
