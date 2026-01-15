// 问题和结局数据
const questions = [
  {
    id: 1,
    text: "你举起猎枪",
    options: [
      { text: "对准天空", type: "A", next: 2 },
      { text: "对准野鹿", type: "B", next: 3 },
      { text: "塞进喉咙", type: "C", next: 4 }
    ]
  },
  {
    id: 2,
    text: "惊起一群飞鸟",
    options: [
      { text: "放下枪", type: "A1a", next: 11 },
      { text: "将枪对准落单的幼鸟", type: "A2", next: 6 }
    ]
  },
  {
    id: 3,
    text: "秋叶破碎的脆响，鹿儿的尸体倒落在地",
    options: [
      { text: "将它扛回家", type: "B1", next: 13 },
      { text: "去看它的眼睛", type: "B2", next: 14 }
    ]
  },
  {
    id: 4,
    text: "你很少流眼泪，一时间你竟无法形容液体划过皮肤的感觉",
    options: [
      { text: "你比想象中的懦弱（放下枪）", type: "C1", next: 19 },
      { text: "你无比熟悉硫磺与硝石的味道（扣动扳机）", type: "C2", next: 10 }
    ]
  },
  {
    id: 6,
    text: "你接住了它，它的心跳牵动着整个身体在你手心轻微的跳动，你想起了第一次打猎时的场景",
    options: [
      { text: "回家", type: "A2a", next: 11 },
      { text: "深入森林", type: "A2b", next: 12 }
    ]
  },
  {
    id: 10,
    text: "你做到了",
    options: [
      { text: "结局A：解脱", type: "C2_end", next: -1 }
    ]
  },
  {
    id: 11,
    text: "孩子们还没有入睡，妻子脸上惴惴不安的表情终于消失，他们等到了你",
    options: [
      { text: "结局B：独自远去的丈夫", type: "A1a_end", next: -1 }
    ]
  },
  {
    id: 12,
    text: "起雾了，你逐渐迷失在森林中",
    options: [
      { text: "结局E：迷失", type: "A1b_1", next: -1 }
    ]
  },
  {
    id: 13,
    text: "孩子们兴高采烈地围在猎物周围，妻子露出了笑容，她靠在你的怀里",
    options: [
      { text: "结局C：猎物", type: "B1_end", next: -1 }
    ]
  },
  {
    id: 14,
    text: "它的眼睛逐渐失去光芒，死亡降临时你感觉到了神",
    options: [
      { text: "结局D：神迹", type: "B2_end", next: -1 }
    ]
  },
  {
    id: 19,
    text: "再一次，为你的懦弱恼火，永远永远你不会摆脱它",
    options: [
      { text: "结局F：轮回", type: "C1a_end", next: -1 }
    ]
  }
];

// 结局描述 - 修正：删除多余的 }
const endings = {
  C2_end: {
    title: "解脱",
    description: "硫磺的味道是你最后的感知...",
    score: 0
  },
  A1a_end: {
    title: "独自远去的丈夫",
    description: "好在，好在...",
    score: 60
  },
  B1_end: {
    title: "猎物",
    description: "你带回了食物，也带回了森林的气息...",
    score: 70
  },
  B2_end: {
    title: "神迹",
    description: "它化成了你",
    score: 85
  },
  A1b_1: {
    title: "迷失",
    description: "雾越来越浓，你再也找不到回家的路...",
    score: 30
  },
  C1a_end: {
    title: "轮回",
    description: "猎人仍在等待",
    score: 40
  }
  // 注意：这里原代码多了一个 }，已删除
};

// 游戏状态
let currentQuestionId = 1;
let gameHistory = [];

// DOM元素
const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const nextBtn = document.getElementById('nextBtn');

// 显示问题
function showQuestion(id) {
  const question = questions.find(q => q.id === id);
  
  if (!question) {
    console.error(`问题 ${id} 未找到`);
    showEnding();
    return;
  }
  
  // 更新问题文本
  questionElement.textContent = question.text;
  
  // 清空选项
  optionsElement.innerHTML = '';
  
  // 添加选项按钮
  question.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.className = 'option-btn';
    button.textContent = `${index + 1}. ${option.text}`;
    button.onclick = () => selectOption(option);
    optionsElement.appendChild(button);
  });
  
  // 隐藏下一题按钮（如果你的设计不需要）
  if (nextBtn) {
    nextBtn.style.display = 'none';
  }
}

// 选择选项
function selectOption(option) {
  // 记录选择
  gameHistory.push({
    questionId: currentQuestionId,
    selected: option.type,
    questionText: questions.find(q => q.id === currentQuestionId)?.text || "未知问题"
  });
  
  if (option.next === -1) {
    // 显示结局
    showEnding(option.type);
  } else {
    // 跳转到下一题
    currentQuestionId = option.next;
    showQuestion(currentQuestionId);
  }
}

// 显示结局
function showEnding(endingType) {
  const ending = endings[endingType] || {
    title: "未知结局",
    description: "故事在这里结束了...",
    score: 0
  };
  
  questionElement.innerHTML = `
    <h2>${ending.title}</h2>
    <p>${ending.description}</p >
    <p>分数：${ending.score}</p >
    <hr>
    <p>你的选择路径：</p >
    <ul>
      ${gameHistory.map(step => 
        `<li>${step.questionText.substring(0, 20)}... → ${step.selected}</li>`
      ).join('')}
    </ul>
  `;
  
  optionsElement.innerHTML = '<p>游戏结束</p >';
  
  // 显示重新开始按钮
  const restartBtn = document.createElement('button');
  restartBtn.className = 'option-btn';
  restartBtn.textContent = '重新开始游戏';
  restartBtn.onclick = restartGame;
  optionsElement.appendChild(restartBtn);
}

// 重新开始游戏
function restartGame() {
  currentQuestionId = 1;
  gameHistory = [];
  showQuestion(currentQuestionId);
}

// 初始化游戏
document.addEventListener('DOMContentLoaded', () => {
  if (questionElement) {
    showQuestion(currentQuestionId);
  } else {
    console.error('未找到问题元素');
  }
});