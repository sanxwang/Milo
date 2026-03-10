// 存储管理工具
export const storage = {
  getUserLevel() {
    const level = localStorage.getItem('brendon_user_level');
    return level ? parseInt(level) : 1;
  },
  
  setUserLevel(level) {
    localStorage.setItem('brendon_user_level', level);
  },
  
  incrementPlayCount() {
    const count = parseInt(localStorage.getItem('brendon_play_count') || '0');
    localStorage.setItem('brendon_play_count', count + 1);
    return count + 1;
  },
  
  getPlayCount() {
    return parseInt(localStorage.getItem('brendon_play_count') || '0');
  },
  
  recordResult(gameName, result) {
    const results = JSON.parse(localStorage.getItem('brendon_results') || '{}');
    results[gameName] = result;
    localStorage.setItem('brendon_results', JSON.stringify(results));
  },
  
  getResults() {
    return JSON.parse(localStorage.getItem('brendon_results') || '{}');
  },
  
  // 角色管理
  getSelectedCharacter() {
    const character = localStorage.getItem('brendon_selected_character');
    return character || 'brendon'; // 默认为 brendon
  },
  
  setSelectedCharacter(character) {
    if (['brendon', 'milo'].includes(character)) {
      localStorage.setItem('brendon_selected_character', character);
    }
  }
};

// 随机选择工具
export const randomUtils = {
  getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  },
  
  getRandomTea(teaList) {
    return this.getRandomItem(teaList);
  },
  
  shuffleArray(arr) {
    const newArr = [...arr];
    for (let i = newArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
  }
};

// UI动画套件
export const animations = {
  fadeIn: {
    animation: 'fadeIn 0.5s ease-in'
  },
  slideUp: {
    animation: 'slideUp 0.3s ease-out'
  },
  spin: {
    animation: 'spin 2s linear infinite'
  },
  bounce: {
    animation: 'bounce 0.6s ease-in-out'
  }
};

// 分享功能
export const shareUtils = {
  shareToWeChat(result) {
    // 由于无法直接调用微信API，这里创建分享文本
    const text = `🎰 我在Brendon AI奶茶研究所玩游戏\n${result}`;
    return text;
  },
  
  generateShareImage(data) {
    // 生成分享用的文本摘要
    return `✨ ${data.title}\n${data.content}\n来Brendon AI奶茶研究所玩`;
  }
};
