import { Close, Remove } from '@mui/icons-material';

function AnalogWindow({ isOpen, onMinimize, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="flex items-center justify-center z-50 h-full relative">
      <div className="w-4/5  h-[520px] bg-theme-window flex flex-col overflow-hidden">
        <div className="w-full h-[32px] bg-theme-header flex justify-end items-center px-1 gap-1">
          {/* 최소화 버튼 */}
          <div
            className="w-[24px] h-[24px] border border-black flex items-center justify-center bg-[#D9D9D9] cursor-pointer"
            onClick={onMinimize}
          >
            <Remove fontSize="small" />
          </div>
          {/* 닫기 버튼 */}
          <div
            className="w-[24px] h-[24px] border border-black flex items-center justify-center bg-[#D9D9D9] cursor-pointer"
            onClick={onClose}
          >
            <Close fontSize="small" />
          </div>
        </div>

        {/* 컨텐츠 영역 (Body) */}
        <div className="flex-1 p-4 overflow-y-auto">
          {/* 여기에 내용을 넣으세요 */}
        </div>
      </div>
    </div>
  );
}

export default AnalogWindow;
