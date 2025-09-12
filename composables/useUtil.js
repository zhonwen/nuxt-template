// 将对象转url参数
export function useQueryToString(query = {}) {
  let q = "";
  for (const key in query) {
    if (q == "") {
      q = `?${key}=${query[key]}`;
    } else {
      q += `&${key}=${query[key]}`;
    }
  }
  return q;
}

// 回车事件
export function useEnterEvent(event) {
  function handleEnterEvent(e) {
    if (e.key === "Enter") {
      event();
      // 取消事件的默认动作
      e.preventDefault();
    }
  }

  onBeforeMount(() => document.addEventListener("keydown", handleEnterEvent));
  onUnmounted(() => document.removeEventListener("keydown", handleEnterEvent));
}

// 时间状态判断
export function useTimeStatus(start, end) {
  start = (new Date(start)).getTime();
  end = (new Date(end)).getTime();
  const now = Date.now();

  let status = "";
  if (start < now && now < end) {
    status = "ing";
  } else if (start >= now) {
    status = "pending";
  } else {
    status = "end";
  }

  return status;
}

// 处理图片URL - 判断是否需要拼接域名
export function useImageUrl(imagePath, baseUrl = 'https://image.huoqingqing.com') {
  // 如果没有图片路径，返回空字符串
  if (!imagePath) {
    return ''
  }
  
  // 如果已经是完整的URL（包含http、https或www），直接返回
  if (imagePath.startsWith('http://') || 
      imagePath.startsWith('https://') || 
      imagePath.startsWith('www.')) {
    return imagePath
  }
  
  // 如果是相对路径，拼接基础URL
  return `${baseUrl}/${imagePath}`
}

// 处理头像URL - 专门用于处理用户头像
export function useAvatarUrl(avatarPath, defaultAvatar = '/images/logo.png') {
  // 如果没有头像路径，返回默认头像
  if (!avatarPath) {
    return defaultAvatar
  }
  
  // 如果已经是完整的URL，直接返回
  if (avatarPath.startsWith('http://') || 
      avatarPath.startsWith('https://') || 
      avatarPath.startsWith('www.')) {
    return avatarPath
  }
  
  // 如果是相对路径，拼接图片服务器URL
  return `https://image.huoqingqing.com/${avatarPath}`
}
