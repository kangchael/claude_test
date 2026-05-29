import figma from '@figma/code-connect';
import { Category, CategoryItem } from './Category';

figma.connect(Category, 'https://www.figma.com/design/vUqgV0DOEvExQaaoGH6HgL/?node-id=19-5426', {
  example: () => (
    <Category>
      <CategoryItem icon="id-card" label="모바일신분증" />
      <CategoryItem label="내 계좌" />
      <CategoryItem label="해외여행 예약" />
    </Category>
  ),
});
