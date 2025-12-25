export const getLogoUrl = (url?: string) => {
  if (!url) return '';
  try {
    const domain = new URL(url).hostname;
    // 使用谷歌服务获取高质量 favicon
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
  } catch (e) {
    return '';
  }
};

export const getTimeAgo = (dateString?: string) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
  
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (isNaN(diffDays)) return '-'; // 防止日期格式错误
  return `${diffDays} days ago`;
};