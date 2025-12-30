import { useState } from 'react';
import DUMMY_DATA from '@/assets/dummy';
// Components
import AnalogWindow from '@/components/anlaogWindow';
import Minimizer from '@/components/Tabs';
import Item from '@/components/Item';

function IndexPage() {
  const [isOpen, setIsOpen] = useState(true);
  const [miniMizeList, setMinimizeList] = useState([]);

  const minimizeHandler = () => {
    // TODO: useContext를 통해서 검색어 불러오기
    setMinimizeList((prev) => [...prev, '(주)서큘러스', '(주)아이팩토리']);
    // TODO: 최소화 UI 적용
    setIsOpen(false);
  };

  const deleteMinimizer = (idx) => {
    const newList = miniMizeList.splice(idx, 1);
    setMinimizeList(newList);
  };
  return (
    <>
      <div className="bg-theme-container h-[calc(100vh-252px)]">
        <AnalogWindow
          isOpen={isOpen}
          onMinimize={() => minimizeHandler()}
          onClose={() => setIsOpen(false)}
        >
          <div className="grid grid-cols-2 gap-4 p-4">
            {DUMMY_DATA.map((item, idx) => (
              <Item key={idx} item={item} />
            ))}
          </div>
        </AnalogWindow>
        {miniMizeList && (
          <div className="fixed bottom-0 right-0">
            <Minimizer tabList={miniMizeList} onClose={deleteMinimizer} />
          </div>
        )}
      </div>
    </>
  );
}

export default IndexPage;
