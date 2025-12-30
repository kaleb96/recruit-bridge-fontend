import { Rating } from '@mui/material';
import { dateFormatter } from '@/utils/util';
import IconRender from '@/components/IconRender';

function Chip({ iconName, description, className }) {
  return (
    <div className={className}>
      <div className="flex items-center p-2 min-w-[160px]">
        <IconRender iconName={iconName} size={30} />
        <span>{description}</span>
      </div>
    </div>
  );
}

function Item({ item }) {
  const company = item.company || '(주)서큘러스';
  const star = item.star >= 0 ? item.star : 0;
  const career = item.career || '신입, 경력, 정규직';
  const location = item.location || '서울 종로구';
  const deadLine = dateFormatter(item.date || '01.11일');
  return (
    <div className="border-4 border-black bg-theme-item p-4 flex flex-col gap-4 rounded w-[520px]">
      {/** 타이틀 영역 */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <IconRender iconName={'Bookmark'} size={30} />
          <span className="font-bold text-xl">{company}</span>
        </div>
        <div className="flex items-center gap-2">
          <Rating name="star" defaultValue={0} precision={0.1} value={star} />
          <span className="font-bold text-sm">{star}</span>
        </div>
      </div>
      {/** Chip 영역 */}
      <div className="flex items-center gap-4">
        <Chip
          iconName={'InfoOutline'}
          description={career}
          className={'border-[3px] border-black rounded-2xl bg-white'}
        />
        <Chip
          iconName={'LocationOn'}
          description={location}
          className={'rounded-2xl bg-gray-300'}
        />
      </div>
      {/** 마감일 영역 */}
      <div className="border-t-2 border-red-500 flex pt-2 text-red-500 items-center gap-2 ">
        <IconRender iconName={'CalendarMonth'} size={30} />
        <span className="font-bold text-xl">{deadLine}</span>
      </div>
    </div>
  );
}
export default Item;
