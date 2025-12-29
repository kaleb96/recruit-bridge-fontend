import { Search } from '@mui/icons-material';
import { InputAdornment, TextField } from '@mui/material';

function Header() {
  return (
    <>
      <div className="w-full h-[252px] bg-theme-header flex flex-row">
        {/** 컨텐츠 영역 */}
        <div className="flex flex-col justify-center w-3/4 items-center">
          {/** 타이틀 */}
          <h1 className="font-monoton text-[110px]">Recruit Bridge</h1>
          {/** 검색바 영역 */}
          <div>
            <TextField
              variant="outlined"
              size="small"
              className="bg-white w-[450px]"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search className="cursor-pointer" />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </div>
        </div>
        {/** 이미지 영역 */}
        <div>
          <img
            src="images/recruit_bridge.png"
            className="object-cover h-full scale-[1.62]"
          />
        </div>
      </div>
    </>
  );
}
export default Header;
