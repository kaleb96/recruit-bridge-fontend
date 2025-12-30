import {
  CalendarMonth,
  LocationOn,
  Bookmark,
  BookmarkBorder,
  InfoOutline,
} from '@mui/icons-material';

const ICON_MAP = {
  CalendarMonth,
  LocationOn,
  Bookmark,
  BookmarkBorder,
  InfoOutline,
};
function IconRender({ iconName, size }) {
  const IconComponent = ICON_MAP[iconName];
  return (
    <div>
      <IconComponent sx={{ fontSize: size }} />
    </div>
  );
}

export default IconRender;
