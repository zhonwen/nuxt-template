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

  onBeforeMount(() => {
    if (process.client && typeof document !== 'undefined') {
      document.addEventListener("keydown", handleEnterEvent);
    }
  });
  onUnmounted(() => {
    if (process.client && typeof document !== 'undefined') {
      document.removeEventListener("keydown", handleEnterEvent);
    }
  });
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

// 处理时间显示
export const fotmatTimeLongScope = (value, format) => {
	if (!value) { return '' }
	// value = value.replace('T', ' ');
	switch (typeof value) {
		case "string":
			value = new Date(value.replace(/-/g, "/"));
			break;
		case "number":
			value = new Date(value);
			break;
	}

	let Y = value.getFullYear();
	let M = ("" + (value.getMonth() + 101)).substr(1);
	let D = ("" + (value.getDate() + 100)).substr(1);
	let h = ("" + (value.getHours() + 100)).substr(1);
	let m = ("" + (value.getMinutes() + 100)).substr(1);
	let s = ("" + (value.getSeconds() + 100)).substr(1);

	let newDate = new Date();
	let Y2 = newDate.getFullYear();
	let M2 = ("" + (newDate.getMonth() + 101)).substr(1);
	let D2 = ("" + (newDate.getDate() + 100)).substr(1);
	let h2 = ("" + (newDate.getHours() + 100)).substr(1);
	let m2 = ("" + (newDate.getMinutes() + 100)).substr(1);
	let s2 = ("" + (newDate.getSeconds() + 100)).substr(1);

	// 特殊时间  4小时内  3天内
	let showTime;
	showTime = newDate.getTime() - value.getTime()

	// 刚刚(一分钟内)
	if (showTime < 1000 * 60) {
		return "刚刚"
	}
	// **分钟前 (一小时内)
	if (showTime < 1000 * 60 * 60) {
		let num = Math.floor(showTime / (1000 * 60))
		return num + "分钟前"
	}
	// x小时前 (三小时内)
	if (showTime < 1000 * 60 * 60 * 3) {
		// 小时
		let num = Math.floor(showTime / (1000 * 60 * 60));
		// 零几分钟 
		let num2 = Math.floor((showTime - (1000 * 60 * 60 * num)) / (1000 * 60))

		return num + "小时前"
	}

	// 昨天
	if (isYesterday(value.getTime())) {
		return `昨天 ${h}:${m}`;
	}

	// 前天
	if (isLastYesterday(value.getTime())) {
		return `前天 ${h}:${m}`;
	}

	if (Y2 == Y) {
		// 同年
		if (M2 == M) {
			// 同月
			if (D2 == D) {
				// 同日
				return `今天 ${h}:${m}`;
			}
		}

		return `${M}-${D} ${h}:${m}`
	} else {
		return `${Y}-${M}-${D} ${h}:${m}`
	}

}

// 判断是否是昨天
function isYesterday(time) {
	const date = new Date();
	const year = date.getFullYear();
	const month = date.getMonth() + 1;
	const day = date.getDate();
	const today = `${year}/${month}/${day}`;
	const todayTime = new Date(today).getTime(); // 当天凌晨的时间
	const yesterdayTime = new Date(todayTime - 24 * 60 * 60 * 1000).getTime(); // 昨天凌晨的时间
	return time < todayTime && yesterdayTime <= time;
}

// 判断是否是前天
function isLastYesterday(time) {
	const twentyFourHours = 24 * 60 * 60 * 1000;
	const fortyEightHours = 24 * 60 * 60 * 1000 * 2;
	const date = new Date();
	const year = date.getFullYear();
	const month = date.getMonth() + 1;
	const day = date.getDate();
	const today = `${year}/${month}/${day}`;
	const todayTime = new Date(today).getTime(); // 当天凌晨的时间
	const yesterdayTime = new Date(todayTime - twentyFourHours).getTime(); // 昨天凌晨的时间
	const lastYesterdayTime = new Date(todayTime - fortyEightHours).getTime(); // 昨天凌晨的时间
	return time < yesterdayTime && lastYesterdayTime <= time;
}