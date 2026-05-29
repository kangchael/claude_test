import figma from '@figma/code-connect';
import { Bottom } from './Bottom';

figma.connect(Bottom, 'https://www.figma.com/design/vUqgV0DOEvExQaaoGH6HgL/?node-id=19-5580', {
  example: () => (
    <Bottom
      items={[
        { id: 'home', icon: 'home', label: '홈' },
        { id: 'benefit', icon: 'benefit', label: '혜택', hasNotification: true },
        { id: 'invest', icon: 'invest', label: '투자' },
        { id: 'all', icon: 'hamburger', label: '전체' },
      ]}
      activeId="home"
      onChange={() => {}}
      fabState="default"
    />
  ),
});
