export const dateFormatter = (date) => {
  // 현재 연도 생성
  const currentYear = new Date().getFullYear();

  // 정규식을 통해서 data 숫자만 남기기
  const cleanedDate = date.replace(/[^0-9.]/g, '').replace(/\./g, '-');

  // YYYY.MM.DD로 Date 생성
  const dateObj = new Date(`${currentYear}-${cleanedDate}`);
  const formattedDate = dateObj
    .toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
    .replace(/\s/g, '')
    .replace(/\.$/, '');
  return formattedDate;
};
