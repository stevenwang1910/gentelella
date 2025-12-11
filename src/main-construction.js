import './main.scss';
import './scss/construction.scss';
import * as echarts from 'echarts';
import dayjs from 'dayjs';

// 初始化ECharts主题 - 匹配项目浅色主题配色
const chartTheme = {
  color: ['#2A3F54', '#26B99A', '#F39C12', '#E74C3C', '#3498DB', '#9B59B6', '#1ABC9C'],
  backgroundColor: '#FFFFFF',
  textStyle: {
    color: '#2A3F54'
  },
  title: {
    textStyle: {
      color: '#2A3F54',
      fontSize: 16,
      fontWeight: 'bold'
    },
    subtextStyle: {
      color: '#73879C'
    }
  },
  tooltip: {
    backgroundColor: 'rgba(42, 63, 84, 0.95)',
    borderColor: '#2A3F54',
    textStyle: {
      color: '#FFFFFF'
    },
    axisPointer: {
      lineStyle: {
        color: '#3A536B'
      }
    }
  },
  legend: {
    textStyle: {
      color: '#2A3F54'
    }
  },
  grid: {
    borderColor: '#E6E9ED'
  },
  xAxis: {
    axisLine: {
      lineStyle: {
        color: '#E6E9ED'
      }
    },
    axisLabel: {
      color: '#73879C'
    },
    splitLine: {
      lineStyle: {
        color: '#F5F7FA'
      }
    }
  },
  yAxis: {
    axisLine: {
      lineStyle: {
        color: '#E6E9ED'
      }
    },
    axisLabel: {
      color: '#73879C'
    },
    splitLine: {
      lineStyle: {
        color: '#F5F7FA'
      }
    }
  }
};

// 注册主题
echarts.registerTheme('lightProject', chartTheme);

// 全局变量
let charts = {};
let currentProject = 'all';
let currentTimeRange = 'month';
let updateInterval = null;

// 初始化页面
function initPage() {
  initEventListeners();
  initCharts();
  startAutoRefresh();
}

// 初始化事件监听
function initEventListeners() {
  // 项目选择
  document.getElementById('projectSelect').addEventListener('change', function(e) {
    currentProject = e.target.value;
    refreshAllCharts();
  });
  
  // 时间范围选择
  document.getElementById('timeRange').addEventListener('change', function(e) {
    currentTimeRange = e.target.value;
    refreshAllCharts();
  });
  
  // 刷新按钮
  document.getElementById('refreshBtn').addEventListener('click', function() {
    refreshAllCharts();
    showRefreshAnimation();
  });
}

// 初始化所有图表
function initCharts() {
  // 甘特图
  charts.gantt = echarts.init(document.getElementById('ganttChart'), 'lightProject');
  // 安全隐患饼图
  charts.safetyPie = echarts.init(document.getElementById('safetyPieChart'), 'lightProject');
  // 成本趋势图
  charts.costTrend = echarts.init(document.getElementById('costTrendChart'), 'lightProject');
  // 机械利用率图
  charts.machineUtil = echarts.init(document.getElementById('machineUtilChart'), 'lightProject');
  // 人员分布图
  charts.personnel = echarts.init(document.getElementById('personnelMap'), 'lightProject');
  // 质量合格率图
  charts.qualityRate = echarts.init(document.getElementById('qualityRateChart'), 'lightProject');
  
  // 监听窗口大小变化
  window.addEventListener('resize', function() {
    Object.values(charts).forEach(chart => chart.resize());
  });
  
  refreshAllCharts();
}

// 刷新所有图表
function refreshAllCharts() {
  updateStatCards();
  updateGanttChart();
  updateSafetyPieChart();
  updateCostTrendChart();
  updateMachineUtilChart();
  updatePersonnelChart();
  updateQualityRateChart();
  
  // 更新时间
  document.getElementById('updateTime').textContent = `最后更新: ${dayjs().format('HH:mm:ss')}`;
}

// 更新统计卡片
function updateStatCards() {
  const progressValues = {
    all: 78.5,
    proj1: 85.2,
    proj2: 67.8,
    proj3: 92.1,
    proj4: 56.3
  };
  
  const safetyValues = {
    all: 92.6,
    proj1: 94.3,
    proj2: 89.7,
    proj3: 95.8,
    proj4: 87.2
  };
  
  const resourceValues = {
    all: 67.3,
    proj1: 72.5,
    proj2: 61.8,
    proj3: 78.3,
    proj4: 59.2
  };
  
  const costValues = {
    all: 3.2,
    proj1: 1.8,
    proj2: 5.3,
    proj3: 2.1,
    proj4: 6.7
  };
  
  document.getElementById('projectProgressValue').textContent = `${progressValues[currentProject]}%`;
  document.getElementById('safetyScoreValue').textContent = `${safetyValues[currentProject]}`;
  document.getElementById('resourceUtilValue').textContent = `${resourceValues[currentProject]}%`;
  document.getElementById('costDeviationValue').textContent = `+${costValues[currentProject]}%`;
}

// 更新甘特图
function updateGanttChart() {
  const projectData = {
    all: [
      { name: '场地平整', start: '2025-01-01', end: '2025-01-15', progress: 100 },
      { name: '桩基工程', start: '2025-01-10', end: '2025-03-20', progress: 95 },
      { name: '主体结构', start: '2025-03-15', end: '2025-07-30', progress: 78 },
      { name: '二次结构', start: '2025-07-01', end: '2025-09-30', progress: 45 },
      { name: '装饰装修', start: '2025-09-15', end: '2025-12-20', progress: 22 },
      { name: '室外工程', start: '2025-11-01', end: '2026-01-15', progress: 10 }
    ]
  };
  
  const data = projectData[currentProject] || projectData.all;
  
  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      formatter: function(params) {
        return `${params.name}<br/>进度: ${params.value[2]}%`;
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'time',
      axisLabel: {
        color: '#73879C'
      },
      axisLine: {
        lineStyle: {
          color: '#E6E9ED'
        }
      }
    },
    yAxis: {
      type: 'category',
      data: data.map(item => item.name),
      axisLabel: {
        color: '#2A3F54'
      },
      axisLine: {
        lineStyle: {
          color: '#E6E9ED'
        }
      }
    },
    series: [
      {
        type: 'bar',
        data: data.map(item => {
          return {
            name: item.name,
            value: [item.start, item.end, item.progress],
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                { offset: 0, color: '#2c5a8f' },
                { offset: 1, color: '#4a7cb8' }
              ])
            }
          };
        }),
        barWidth: '60%',
        label: {
          show: true,
          position: 'right',
          formatter: '{c[2]}%',
          color: '#2A3F54',
          fontWeight: '500'
        }
      }
    ]
  };
  
  charts.gantt.setOption(option);
}

// 更新安全隐患饼图
function updateSafetyPieChart() {
  const safetyData = {
    all: [
      { value: 35, name: '高空作业' },
      { value: 25, name: '临时用电' },
      { value: 20, name: '起重吊装' },
      { value: 15, name: '消防安全' },
      { value: 5, name: '其他隐患' }
    ]
  };
  
  const data = safetyData[currentProject] || safetyData.all;
  
  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b} : {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      textStyle: {
        color: '#2A3F54'
      }
    },
    series: [
      {
        name: '安全隐患',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['60%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#FFFFFF',
          borderWidth: 2
        },
        label: {
          show: true,
          color: '#2A3F54'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold'
          }
        },
        data: data.map((item, index) => {
          const colors = ['#dc3545', '#ffc107', '#17a2b8', '#28a745', '#6c757d'];
          return {
            ...item,
            itemStyle: {
              color: colors[index]
            }
          };
        })
      }
    ]
  };
  
  charts.safetyPie.setOption(option);
}

// 更新成本趋势图
function updateCostTrendChart() {
  const months = ['1月', '2月', '3月', '4月', '5月', '6月'];
  const costData = {
    all: [1250, 1380, 1420, 1560, 1620, 1750],
    budget: [1200, 1300, 1400, 1500, 1600, 1700]
  };
  
  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['实际成本', '预算成本'],
      textStyle: {
        color: 'rgba(255, 255, 255, 0.7)'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: months,
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.7)'
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.3)'
        }
      }
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.7)',
        formatter: '{value}万'
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.3)'
        }
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      }
    },
    series: [
      {
        name: '实际成本',
        type: 'line',
        smooth: true,
        data: costData.all,
        itemStyle: {
          color: '#dc3545'
        },
        lineStyle: {
          width: 3
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(220, 53, 69, 0.5)' },
            { offset: 1, color: 'rgba(220, 53, 69, 0.1)' }
          ])
        }
      },
      {
        name: '预算成本',
        type: 'line',
        smooth: true,
        data: costData.budget,
        itemStyle: {
          color: '#28a745'
        },
        lineStyle: {
          width: 3,
          type: 'dashed'
        }
      }
    ]
  };
  
  charts.costTrend.setOption(option);
}

// 更新机械利用率图
function updateMachineUtilChart() {
  const machines = ['塔吊', '施工电梯', '混凝土泵车', '挖掘机', '装载机', '压路机'];
  const utilData = {
    all: [85, 72, 65, 58, 78, 62]
  };
  
  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: '{b} : {c}%'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: machines,
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.7)'
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.3)'
        }
      }
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.7)',
        formatter: '{value}%'
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.3)'
        }
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      }
    },
    series: [
      {
        name: '利用率',
        type: 'bar',
        data: utilData.all,
        itemStyle: {
          color: function(params) {
            const colorList = ['#2c5a8f', '#4a7cb8', '#6699cc', '#8ab6e0', '#aed0f7', '#d2e3ff'];
            return colorList[params.dataIndex];
          },
          borderRadius: [8, 8, 0, 0]
        },
        label: {
          show: true,
          position: 'top',
          formatter: '{c}%',
          color: '#ffffff'
        }
      }
    ]
  };
  
  charts.machineUtil.setOption(option);
}

// 更新人员分布图
function updatePersonnelChart() {
  const personnelData = {
    all: [
      { name: '管理人员', value: 85 },
      { name: '施工人员', value: 245 },
      { name: '技术人员', value: 62 },
      { name: '安全人员', value: 28 },
      { name: '后勤人员', value: 36 }
    ]
  };
  
  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      formatter: '{b} : {c} 人'
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      textStyle: {
        color: 'rgba(255, 255, 255, 0.7)'
      }
    },
    series: [
      {
        name: '人员分布',
        type: 'funnel',
        left: '20%',
        top: '10%',
        bottom: '10%',
        width: '60%',
        min: 0,
        max: 100,
        minSize: '0%',
        maxSize: '100%',
        sort: 'descending',
        gap: 2,
        label: {
          show: true,
          position: 'inside',
          color: '#ffffff'
        },
        labelLine: {
          length: 10,
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.6)'
          }
        },
        itemStyle: {
          borderColor: '#0a1a2a',
          borderWidth: 1
        },
        emphasis: {
          label: {
            fontSize: 16
          }
        },
        data: personnelData.all.map((item, index) => {
          const colors = ['#2c5a8f', '#4a7cb8', '#6699cc', '#8ab6e0', '#aed0f7'];
          return {
            ...item,
            itemStyle: {
              color: colors[index]
            }
          };
        })
      }
    ]
  };
  
  charts.personnel.setOption(option);
}

// 更新质量合格率图
function updateQualityRateChart() {
  const checkPoints = ['钢筋工程', '模板工程', '混凝土工程', '砌体工程', '防水工程', '装饰工程'];
  const qualityData = {
    all: [95, 92, 98, 90, 93, 88]
  };
  
  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: '{b} : {c}%'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: checkPoints,
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.7)'
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.3)'
        }
      }
    },
    yAxis: {
      type: 'value',
      min: 80,
      max: 100,
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.7)',
        formatter: '{value}%'
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.3)'
        }
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      }
    },
    series: [
      {
        name: '合格率',
        type: 'bar',
        data: qualityData.all,
        itemStyle: {
          color: function(params) {
            return params.value >= 95 ? '#28a745' : params.value >= 90 ? '#ffc107' : '#dc3545';
          },
          borderRadius: [8, 8, 0, 0]
        },
        label: {
          show: true,
          position: 'top',
          formatter: '{c}%',
          color: '#ffffff'
        }
      }
    ]
  };
  
  charts.qualityRate.setOption(option);
}

// 刷新动画
function showRefreshAnimation() {
  const btn = document.getElementById('refreshBtn');
  btn.classList.add('loading');
  btn.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> 刷新中...';
  
  setTimeout(() => {
    btn.classList.remove('loading');
    btn.innerHTML = '<i class="fas fa-sync-alt"></i> 刷新数据';
  }, 1000);
}

// 启动自动刷新
function startAutoRefresh() {
  updateInterval = setInterval(() => {
    refreshAllCharts();
  }, 30000); // 30秒自动刷新
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPage);
} else {
  initPage();
}

// 清理函数
function cleanup() {
  if (updateInterval) {
    clearInterval(updateInterval);
  }
  Object.values(charts).forEach(chart => chart.dispose());
}

window.addEventListener('beforeunload', cleanup);