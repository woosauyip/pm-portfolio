const fs = require('fs');
const path = require('path');

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>天工智能派单功能 PRD</title>
<script src="https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js"></script>
<style>
:root {
  --primary: #1890FF;
  --success: #52C41A;
  --warning: #FAAD14;
  --error: #FF4D4F;
  --bg: #f5f7fa;
  --card-bg: #fff;
  --text: #262626;
  --text-secondary: #595959;
  --border: #e8e8e8;
  --radius: 8px;
  --shadow: 0 1px 3px rgba(0,0,0,.08);
}
* { box-sizing:border-box; margin:0; padding:0; }
body { font-family: -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; background:var(--bg); color:var(--text); line-height:1.7; }
.container { max-width:1100px; margin:0 auto; padding:24px 20px; }

/* Cover */
.cover { background:linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); color:#fff; border-radius:12px; padding:60px 48px; margin-bottom:32px; text-align:center; }
.cover h1 { font-size:36px; margin-bottom:16px; letter-spacing:2px; }
.cover .meta { display:flex; justify-content:center; gap:40px; margin-top:32px; flex-wrap:wrap; }
.cover .meta-item { text-align:center; }
.cover .meta-item .label { font-size:12px; opacity:.7; text-transform:uppercase; }
.cover .meta-item .value { font-size:16px; margin-top:4px; font-weight:600; }
.cover .badge { display:inline-block; background:var(--error); color:#fff; padding:4px 16px; border-radius:20px; font-size:13px; margin:0 6px; }

/* TOC */
.toc { background:var(--card-bg); border-radius:var(--radius); padding:32px; margin-bottom:32px; box-shadow:var(--shadow); }
.toc h2 { font-size:20px; margin-bottom:20px; color:var(--primary); border-bottom:2px solid var(--primary); padding-bottom:8px; display:inline-block; }
.toc ol { columns:2; column-gap:40px; padding-left:20px; }
.toc li { margin-bottom:8px; break-inside:avoid; }
.toc a { color:var(--text); text-decoration:none; font-size:14px; }
.toc a:hover { color:var(--primary); }

/* Section */
.section { background:var(--card-bg); border-radius:var(--radius); padding:40px; margin-bottom:24px; box-shadow:var(--shadow); }
.section h2 { font-size:24px; margin-bottom:24px; color:#1a1a2e; border-left:4px solid var(--primary); padding-left:16px; }
.section h3 { font-size:18px; margin:28px 0 16px; color:#333; }
.section h4 { font-size:15px; margin:20px 0 12px; color:#555; }

/* Tables */
table { width:100%; border-collapse:collapse; margin:16px 0; font-size:14px; }
th { background:#fafafa; font-weight:600; text-align:left; padding:10px 12px; border:1px solid var(--border); white-space:nowrap; }
td { padding:10px 12px; border:1px solid var(--border); vertical-align:top; }
tr:hover td { background:#f5f8ff; }

/* Tags */
.tag { display:inline-block; padding:2px 10px; border-radius:12px; font-size:12px; font-weight:600; }
.tag-p0 { background:#fff1f0; color:var(--error); }
.tag-p1 { background:#fff7e6; color:#fa8c16; }
.tag-p2 { background:#e6f7ff; color:var(--primary); }
.tag-done { background:#f6ffed; color:var(--success); }
.tag-todo { background:#fff7e6; color:#fa8c16; }

/* Callouts */
.callout { border-radius:6px; padding:16px 20px; margin:16px 0; font-size:14px; }
.callout-tip { background:#e6f7ff; border-left:4px solid var(--primary); }
.callout-warn { background:#fff7e6; border-left:4px solid var(--warning); }
.callout-danger { background:#fff1f0; border-left:4px solid var(--error); }
.callout-success { background:#f6ffed; border-left:4px solid var(--success); }
.callout-method { background:#f9f0ff; border-left:4px solid #722ed1; }

/* Stats */
.stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:16px; margin:20px 0; }
.stat-card { background:linear-gradient(135deg, #f0f5ff, #e6f0ff); border-radius:8px; padding:20px; text-align:center; }
.stat-card .number { font-size:32px; font-weight:700; color:var(--primary); }
.stat-card .label { font-size:13px; color:var(--text-secondary); margin-top:4px; }

/* Mermaid */
.mermaid { background:#fafbfc; border-radius:8px; padding:20px; margin:16px 0; text-align:center; overflow-x:auto; }

/* Flow steps */
.flow-steps { display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin:16px 0; }
.flow-step { background:var(--primary); color:#fff; padding:8px 16px; border-radius:20px; font-size:14px; white-space:nowrap; }
.flow-arrow { color:var(--primary); font-size:18px; }

/* Pain list */
.pain-list { list-style:none; padding:0; }
.pain-list li { padding:12px 16px; margin:8px 0; background:#fff; border-radius:6px; border:1px solid var(--border); display:flex; align-items:flex-start; gap:12px; }
.pain-list .pain-num { background:var(--error); color:#fff; width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:14px; flex-shrink:0; }
.pain-list .pain-content strong { display:block; margin-bottom:2px; }

/* Scene cards */
.scene-card { border:1px solid var(--border); border-radius:8px; padding:20px; margin:16px 0; background:#fafbfc; }
.scene-card h4 { margin-top:0; color:var(--primary); }
.scene-card .scene-item { display:grid; grid-template-columns:80px 1fr; gap:8px; margin:6px 0; font-size:14px; }
.scene-card .scene-label { font-weight:600; color:var(--text-secondary); }

/* Priority matrix */
.priority-high { color:var(--error); font-weight:700; }
.priority-mid { color:var(--warning); font-weight:700; }

/* Print */
@media print {
  body { background:#fff; }
  .section { box-shadow:none; border:1px solid #ddd; page-break-inside:avoid; }
  .cover { -webkit-print-color-adjust:exact; print-color-adjust:exact; }
}

/* Responsive */
@media (max-width:768px) {
  .container { padding:12px; }
  .cover { padding:32px 20px; }
  .cover h1 { font-size:24px; }
  .section { padding:20px; }
  .toc ol { columns:1; }
}
</style>
</head>
<body>
<div class="container">

<!-- COVER -->
<div class="cover">
  <h1>🤖 天工智能派单功能</h1>
  <p style="font-size:18px;opacity:.85;margin-bottom:8px;">壹住智能 SMART 平台 · 产品需求文档</p>
  <div style="margin:16px 0;">
    <span class="badge">企业自研系统</span>
    <span class="badge">业务型管理软件</span>
  </div>
  <div class="meta">
    <div class="meta-item"><div class="label">重要性</div><div class="value">🔴 高</div></div>
    <div class="meta-item"><div class="label">紧迫性</div><div class="value">🔴 高</div></div>
    <div class="meta-item"><div class="label">需求方</div><div class="value">总部服务运营组</div></div>
    <div class="meta-item"><div class="label">版本</div><div class="value">v1.0</div></div>
    <div class="meta-item"><div class="label">日期</div><div class="value">2026-06-08</div></div>
  </div>
</div>

<!-- TOC -->
<div class="toc">
  <h2>📑 目录</h2>
  <ol>
    <li><a href="#ch1">项目背景</a></li>
    <li><a href="#ch2">需求基本情况</a></li>
    <li><a href="#ch3">业务分析与系统调研</a></li>
    <li><a href="#ch4">项目收益目标</a></li>
    <li><a href="#ch5">项目方案概述</a></li>
    <li><a href="#ch6">项目范围</a></li>
    <li><a href="#ch7">项目风险</a></li>
    <li><a href="#ch8">术语和缩略语</a></li>
    <li><a href="#ch9">参考文献</a></li>
    <li><a href="#ch10">功能需求 ⭐</a></li>
    <li><a href="#ch11">数据埋点</a></li>
    <li><a href="#ch12">角色和权限</a></li>
    <li><a href="#ch13">运营计划</a></li>
    <li><a href="#ch14">待决事项</a></li>
  </ol>
</div>

<!-- ==================== CH1 ==================== -->
<div class="section" id="ch1">
<h2>1、项目背景</h2>

<h3>1.1 业务现状</h3>
<p>天工（壹住智能 SMART）是智能家居售后安装维修服务平台，当前承载日均 <strong>9,400+</strong> 个服务工单的履约调度。平台连接<strong>品牌方、服务商（维修网点）、工程师</strong>三类角色，通过「业务单(YWD) → 服务单(GD)」双层工单结构实现从需求发起到完工结算的全链路管理。</p>

<div class="stats">
  <div class="stat-card"><div class="number">9,414</div><div class="label">服务单总量</div></div>
  <div class="stat-card"><div class="number" style="color:#FF4D4F">4,161</div><div class="label">待指派积压 (44.2%)</div></div>
  <div class="stat-card"><div class="number">31</div><div class="label">启用服务商</div></div>
  <div class="stat-card"><div class="number">278</div><div class="label">累计服务商</div></div>
</div>

<h4>现有派单模式</h4>
<table>
<tr><th>派单方式</th><th>操作路径</th><th>核心问题</th></tr>
<tr>
  <td><strong>手动指派</strong></td>
  <td>WEB端选择服务单 → 弹出指派弹窗 → 按省市/区筛选网点 → 人工选择 → 指派</td>
  <td>依赖人工经验，效率低，<span class="priority-high">4,161个待指派单日均处理瓶颈</span></td>
</tr>
<tr>
  <td><strong>一键转派（APP）</strong></td>
  <td>服务商APP批量选择服务单 → 选择工程师 → 转派</td>
  <td>仅限已有网点的二次转派，不解决初始指派问题</td>
</tr>
</table>

<div class="callout callout-method">💡 <strong>方法论提示：</strong>《决胜B端》三层业务调研框架 — 战略层(平台定位)→战术层(调度机制)→执行层(派单操作)</div>

<h3>1.2 面临问题</h3>
<ul class="pain-list">
  <li><span class="pain-num">1</span><span class="pain-content"><strong>待指派积压严重</strong>4,161个服务单处于待指派状态（占比44.2%），手动指派效率低下。按现有规模估算，日均新增待指派量远超人工处理能力。</span></li>
  <li><span class="pain-num">2</span><span class="pain-content"><strong>派单匹配质量参差不齐</strong>依赖运营人员对「网点-服务区域-服务技能-工程师状态」的综合判断，缺乏标准化匹配规则引擎。易出现技能不匹配、忽略远程费、负载不均衡等问题。</span></li>
  <li><span class="pain-num">3</span><span class="pain-content"><strong>考培-派单联动不完整</strong>技能级别的考培联动尚未在自动派单中生效，未区分「通用技能」与「品牌专属技能」的匹配优先级。</span></li>
  <li><span class="pain-num">4</span><span class="pain-content"><strong>缺乏负载均衡机制</strong>系统不感知工程师实时工作负载，部分工程师过载、部分闲置。</span></li>
  <li><span class="pain-num">5</span><span class="pain-content"><strong>跨区派单无规则约束</strong>远程费不可控，结算时产生争议。</span></li>
  <li><span class="pain-num">6</span><span class="pain-content"><strong>无自动派单能力</strong>服务单创建后必须等待人工指派，缺乏自动匹配最佳服务商/工程师的核心能力。</span></li>
</ul>

<h3>1.3 解决思路</h3>
<ol>
  <li><strong>规则驱动的自动匹配</strong>：基于品牌、产品品类、服务类型、服务区域、服务技能、考试状态、负载情况等多维度自动匹配最佳服务商/工程师。</li>
  <li><strong>可配置的派单策略</strong>：支持总部运营根据业务需要配置派单策略（距离优先/技能优先/负载均衡/成本优先）。</li>
  <li><strong>智能负载均衡</strong>：实时计算工程师当前工单负载，避免局部过载。</li>
  <li><strong>与考培体系深度联动</strong>：自动过滤考试未通过、技能不匹配的对象，从源头保证服务质量。</li>
  <li><strong>跨区派单成本管控</strong>：将服务商经营地址纳入距离计算，派单时预估远程费并提供成本提示。</li>
</ol>

<h3>1.4 决策依据</h3>
<table>
<tr><th>数据指标</th><th>当前值</th><th>目标值</th><th>来源</th></tr>
<tr><td>待指派占比</td><td><span class="priority-high">44.2%（4161/9414）</span></td><td>&lt; 10%</td><td>真实系统截图</td></tr>
<tr><td>手动指派效率</td><td>逐单操作</td><td>批量自动</td><td>运营反馈</td></tr>
<tr><td>派单匹配准确率</td><td>依赖人工经验</td><td>&gt; 95%</td><td>业务目标</td></tr>
<tr><td>跨区远程费超标</td><td>无预估</td><td>派单前提示</td><td>V2.0.0评审结论#10</td></tr>
<tr><td>工程师负载感知</td><td>无</td><td>实时（&lt;30秒）</td><td>产品规划</td></tr>
</table>
</div>

<!-- ==================== CH2 ==================== -->
<div class="section" id="ch2">
<h2>2、需求基本情况</h2>

<table>
<tr><th style="width:140px">要素</th><th>内容</th></tr>
<tr><td><strong>需求提出人</strong></td><td>总部服务运营组（V2.0.0评审会确认"工单履约管理评审通过"）</td></tr>
<tr><td><strong>功能使用人</strong></td><td>总部运营人员（WEB端调度）、服务商（APP端转派）、工程师（APP端接单）</td></tr>
<tr><td><strong>受影响人</strong></td><td>品牌方（派单结果影响服务质量）、财务（派单距离影响远程费结算）</td></tr>
<tr><td><strong>发生频率</strong></td><td>日均新增待指派服务单约 <strong>400+</strong> 单，占总工单量 44.2%</td></tr>
<tr><td><strong>核心痛点</strong></td><td>运营人员手动指派4161个待指派服务单效率低、匹配质量不稳定</td></tr>
<tr><td><strong>需求价值</strong></td><td>将待指派占比从44.2%降至10%以下，派单匹配准确率提升至95%以上</td></tr>
</table>

<h3>核心场景描述</h3>

<div class="callout callout-tip">💡 <strong>场景六要素：</strong>人物、时间、地点、起因、经过、结果</div>

<div class="scene-card">
<h4>场景1：天选建单后自动派单</h4>
<div class="scene-item"><span class="scene-label">人物</span><span>总部运营人员小刘，负责每日服务单调度</span></div>
<div class="scene-item"><span class="scene-label">时间</span><span>工作日上午 9:00-11:00（建单高峰期）</span></div>
<div class="scene-item"><span class="scene-label">地点</span><span>天工 WEB 端「履约交付 → 服务单管理 → 待指派」</span></div>
<div class="scene-item"><span class="scene-label">起因</span><span>品牌方通过天选系统自动建了7个服务单（安装调试类：智能扫地机×2、智能灯×2、智能窗帘×2、智能马桶×2）</span></div>
<div class="scene-item"><span class="scene-label">经过</span><span>小刘需要逐个查看每个服务单的产品信息，人工判断哪个网点具备对应技能、哪个工程师考试已通过、哪个区域距离最近。7个单子分给不同网点/工程师，整个过程耗时约 30-45 分钟</span></div>
<div class="scene-item"><span class="scene-label">结果</span><span>部分服务单因人工判断失误派给不具备该品牌技能的服务商，需二次转派；跨区派单未预估远程费，结算时产生争议</span></div>
</div>

<div class="scene-card">
<h4>场景2：手动指派时的技能匹配失败</h4>
<div class="scene-item"><span class="scene-label">人物</span><span>运营人员小王、服务商李经理、工程师海绵宝宝</span></div>
<div class="scene-item"><span class="scene-label">起因</span><span>服务单 GD20251226000002 要求「安装调试智能窗帘（品牌：奥科）」</span></div>
<div class="scene-item"><span class="scene-label">经过</span><span>小王在指派弹窗中看到「佛山智能安装服务部」接单量最高(3521单)，直接指派。但该网点工程师海绵宝宝的技能是「智能面板/智能家电/空调」，并没有「智能窗帘/奥科」品牌技能</span></div>
<div class="scene-item"><span class="scene-label">结果</span><span>工单回退到待指派状态，客户期望上门时间已过，产生投诉。根本原因：指派弹窗没有实时展示该网点是否具备当前工单所需的具体技能</span></div>
</div>

<div class="scene-card">
<h4>场景3：工程师负载不均衡</h4>
<div class="scene-item"><span class="scene-label">人物</span><span>工程师海绵宝宝、派大星（同一网点）</span></div>
<div class="scene-item"><span class="scene-label">经过</span><span>运营习惯将工单指派给"接单量高"的工程师。海绵宝宝当天已被指派8个工单（含2个跨区远程单），派大星仅2个。运营不知海绵宝宝已过载，继续指派3个新单</span></div>
<div class="scene-item"><span class="scene-label">结果</span><span>海绵宝宝被迫加班或部分工单超期；派大星处于空闲状态，资源浪费</span></div>
</div>

<div class="scene-card">
<h4>场景4：服务商端批量转派（V2.0.1已有，缺少自动推荐）</h4>
<div class="scene-item"><span class="scene-label">人物</span><span>服务商李经理</span></div>
<div class="scene-item"><span class="scene-label">起因</span><span>名下收到5个待接单的服务单，需分配给团队内7名工程师</span></div>
<div class="scene-item"><span class="scene-label">经过</span><span>使用APP「一键转派」功能，全选服务单后在工程师列表里人工判断技能匹配和负载。APP只展示"服务/技能、服务区域匹配的工程师"，但不展示当前手头工单数和预约时间冲突</span></div>
<div class="scene-item"><span class="scene-label">结果</span><span>批量转派效率比逐单操作高，但仍需人工判断，偶尔出现时间冲突</span></div>
</div>
</div>

<!-- ==================== CH3 ==================== -->
<div class="section" id="ch3">
<h2>3、业务分析与系统调研</h2>

<h3>3.1 同类系统调研</h3>
<table>
<tr><th>调研对象</th><th>类型</th><th>核心能力</th><th>可借鉴点</th><th>局限性</th></tr>
<tr>
  <td><strong>天工现有手动指派</strong></td><td>内部</td><td>按省市/区筛选网点→人工选择→指派</td><td>跨区派单交互、指派弹窗筛选</td><td>无自动匹配、无负载感知</td>
</tr>
<tr>
  <td><strong>天工V2.0.1 APP批量转派</strong></td><td>内部</td><td>一键转派，技能/区域自动过滤</td><td>技能匹配过滤逻辑、批量交互</td><td>仅限二次转派，无初始自动指派</td>
</tr>
<tr>
  <td><strong>美团配送调度系统</strong></td><td>外部参考</td><td>订单-骑手实时匹配、路径规划、ETA预估</td><td>多维度匹配算法、实时调度策略</td><td>配送场景vs安装服务：时效要求、技能复杂度差异大</td>
</tr>
<tr>
  <td><strong>滴滴出行派单系统</strong></td><td>外部参考</td><td>司乘双向匹配、就近派单、热力图调度</td><td>就近匹配算法、负载热力图</td><td>标准化服务，不像安装维修需品牌/品类技能匹配</td>
</tr>
<tr>
  <td><strong>Uber 派单引擎</strong></td><td>外部参考</td><td>地理哈希供需匹配、动态定价、ETA计算</td><td>地理空间索引、供需预测</td><td>同城即时场景，与家居安装的计划性服务差异</td>
</tr>
</table>

<h3>3.2 业务痛点优先级</h3>
<table>
<tr><th>排序</th><th>痛点描述</th><th>影响范围</th><th>严重程度</th><th>紧迫度</th></tr>
<tr><td>1</td><td>待指派积压44.2%，人工指派效率低</td><td>总部运营</td><td class="priority-high">极高</td><td class="priority-high">极高</td></tr>
<tr><td>2</td><td>派单匹配无标准规则，依赖人工经验</td><td>服务商/工程师/客户</td><td class="priority-high">高</td><td class="priority-high">高</td></tr>
<tr><td>3</td><td>工程师负载不透明，忙闲不均</td><td>工程师/服务商</td><td class="priority-mid">中</td><td class="priority-mid">中</td></tr>
<tr><td>4</td><td>跨区派单成本不可控，远程费争议</td><td>财务/品牌方</td><td class="priority-mid">中</td><td>一般</td></tr>
<tr><td>5</td><td>技能-考培联动不完整</td><td>工程师/客户</td><td class="priority-mid">中</td><td class="priority-high">高</td></tr>
<tr><td>6</td><td>缺乏自动派单，被动机等人派</td><td>总部运营</td><td class="priority-high">高</td><td class="priority-high">极高</td></tr>
</table>

<h3>3.3 投入产出初步评估</h3>
<table>
<tr><th>维度</th><th>估算</th></tr>
<tr><td><strong>预计投入</strong></td><td>产品1人×3周 + 前端2人×4周 + 后端2人×4周 + 测试1人×2周 ≈ <strong>21人周</strong></td></tr>
<tr><td><strong>效率提升</strong></td><td>待指派处理时间从30-45分钟/批次降至秒级自动匹配，人力节省约<strong>80%</strong></td></tr>
<tr><td><strong>业务价值</strong></td><td>减少二次转派率（从预估15%降至&lt;3%）、降低客户投诉、控制远程费成本</td></tr>
</table>
</div>

<!-- ==================== CH4 ==================== -->
<div class="section" id="ch4">
<h2>4、项目收益目标</h2>

<h3>4.1 项目目标</h3>
<table>
<tr><th>目标类型</th><th>目标描述</th><th>衡量指标</th><th>目标值</th><th>达成时限</th></tr>
<tr><td><strong>核心业务</strong></td><td>降低待指派积压</td><td>待指派服务单占比</td><td>44.2% → <strong>&lt; 10%</strong></td><td>上线后1个月</td></tr>
<tr><td><strong>效率</strong></td><td>减少人工指派工时</td><td>日均运营派单耗时</td><td>13+ → <strong>&lt; 3 人时/天</strong></td><td>上线后1个月</td></tr>
<tr><td><strong>质量</strong></td><td>提高匹配准确率</td><td>首次派单成功率</td><td><strong>&gt; 95%</strong></td><td>上线后1个月</td></tr>
<tr><td><strong>体验</strong></td><td>工程师负载可视化</td><td>负载数据更新延迟</td><td><strong>&lt; 30秒</strong></td><td>上线即达成</td></tr>
<tr><td><strong>成本</strong></td><td>控制跨区远程费</td><td>跨区远程费超标工单占比</td><td><strong>&lt; 5%</strong></td><td>上线后2个月</td></tr>
</table>

<h3>4.2 验收标准</h3>
<ol>
  <li><strong>功能完整性</strong>：覆盖天选建单+天工建单全部场景，支持自动+半自动双模式</li>
  <li><strong>匹配规则准确性</strong>：自动过滤不匹配对象准确率 100%</li>
  <li><strong>派单速度</strong>：单次匹配 &lt; 2秒；批量（50单）&lt; 10秒</li>
  <li><strong>负载均衡</strong>：负载数据实时更新，误差 ≤ 30秒</li>
  <li><strong>策略可配置</strong>：WEB端调整派单策略权重（距离/技能/负载/成本）</li>
  <li><strong>兼容现有流程</strong>：不影响手动指派、APP批量转派等已有功能</li>
</ol>

<h3>4.3 成功标准</h3>
<div class="callout callout-success">项目上线后 <strong>1个月</strong> 内，达到以下指标视为成功：</div>
<ol>
  <li>待指派占比 <strong>&lt; 10%</strong>（4161 → &lt; 940）</li>
  <li>日均人工指派操作量 <strong>&lt; 80 次</strong>（80%由系统自动完成）</li>
  <li>二次转派率 <strong>&lt; 3%</strong></li>
  <li>运营人员 NPS <strong>≥ 8/10</strong></li>
</ol>
</div>

<!-- ==================== CH5 ==================== -->
<div class="section" id="ch5">
<h2>5、项目方案概述</h2>

<h3>5.1 核心功能概述</h3>
<table>
<tr><th>#</th><th>功能模块</th><th>简述</th><th>优先级</th></tr>
<tr><td>1</td><td>智能派单规则引擎</td><td>多维度匹配规则（品牌/品类/技能/区域/负载/考培），可配置权重策略</td><td><span class="tag tag-p0">P0</span></td></tr>
<tr><td>2</td><td>自动派单执行器</td><td>服务单创建后自动触发匹配，秒级完成指派；支持批量</td><td><span class="tag tag-p0">P0</span></td></tr>
<tr><td>3</td><td>半自动派单（推荐模式）</td><td>系统推荐Top-N最佳候选，运营一键确认；兼容人工覆盖</td><td><span class="tag tag-p0">P0</span></td></tr>
<tr><td>4</td><td>工程师实时负载计算</td><td>实时统计工程师当前手头工单数、预约时间占用、负载率</td><td><span class="tag tag-p0">P0</span></td></tr>
<tr><td>5</td><td>派单策略配置台</td><td>总部运营可调权重（距离/技能/负载/成本优先）、规则开关</td><td><span class="tag tag-p1">P1</span></td></tr>
<tr><td>6</td><td>跨区派单成本预估</td><td>基于经营地址计算距离，派单前预估远程费并给出成本提示</td><td><span class="tag tag-p1">P1</span></td></tr>
<tr><td>7</td><td>派单结果分析与报表</td><td>成功率、匹配耗时、转派率、跨区占比等监控指标</td><td><span class="tag tag-p2">P2</span></td></tr>
</table>

<h3>5.2 方案概述</h3>
<ul>
  <li><strong>产品方案</strong>：在现有调度引擎基础上新增智能派单规则引擎层，将人工判断逻辑固化为可配置自动化规则。支持「全自动派单」（天选建单）和「推荐+确认」（天工建单）两种模式。</li>
  <li><strong>技术方案</strong>：复用现有服务商/工程师数据模型和考培联动接口，新增派单规则配置表和匹配算法服务。匹配基于多条件权重打分（加权求和），不依赖外部AI/ML模型，保证确定性、可解释性。</li>
  <li><strong>运营方案</strong>：先在佛山区域试点全自动派单，1周后根据准确率逐步扩大。半自动推荐全区域同步上线作为兜底。</li>
</ul>

<h3>5.3 MVP 范围</h3>

<div class="callout callout-tip">💡 <strong>B端 MVP 原则：</strong>必须支撑核心业务流程闭环，不是"最简单的版本"</div>

<h4>MVP 包含（P0）</h4>
<ul>
  <li>✅ 智能派单规则引擎（技能+区域+考培+负载）</li>
  <li>✅ 自动派单执行器（天选建单场景）</li>
  <li>✅ 半自动推荐模式（天工建单场景）</li>
  <li>✅ 工程师实时负载计算</li>
</ul>

<h4>MVP 暂不包含</h4>
<ul>
  <li>⏸ 派单策略配置台（P1 — MVP用硬编码默认策略）</li>
  <li>⏸ 跨区成本预估（P1 — MVP先记录跨区数据）</li>
  <li>⏸ 派单结果报表（P2 — MVP用系统日志替代）</li>
</ul>

<h4>核心验证假设</h4>
<ol>
  <li>自动规则匹配准确率能达到 95%+</li>
  <li>运营对自动派单信任度 — 预期80%自动派单不需人工干预</li>
  <li>负载均衡能显著改善工程师忙闲不均（标准差下降 50%+）</li>
</ol>
</div>

<!-- ==================== CH6 ==================== -->
<div class="section" id="ch6">
<h2>6、项目范围</h2>

<h3>6.1 涉及系统</h3>
<table>
<tr><th>系统名称</th><th>关系类型</th><th>影响描述</th></tr>
<tr><td><strong>天工调度引擎</strong></td><td>主体改造</td><td>新增智能派单规则引擎模块、派单策略配置模块</td></tr>
<tr><td><strong>天工工单系统</strong></td><td>数据来源</td><td>服务单创建事件触发派单、工单状态变更更新负载</td></tr>
<tr><td><strong>天工服务力模块</strong></td><td>数据来源</td><td>读取服务商/工程师技能、服务区域、考试状态</td></tr>
<tr><td><strong>天工考培模块</strong></td><td>数据来源</td><td>读取入驻考试状态、技能考试状态，作为派单过滤条件</td></tr>
<tr><td><strong>基础资料-区域管理</strong></td><td>数据来源</td><td>读取服务商经营地址、服务区域配置</td></tr>
<tr><td><strong>培训系统（即刻学堂）</strong></td><td>间接关联</td><td>考培状态回传影响派单资格，本功能不直接对接</td></tr>
</table>

<h3>6.2 影响范围</h3>
<ul>
  <li><strong>用户影响</strong>：运营人员（手动→自动+半自动）、服务商（转派时增加系统推荐排序）</li>
  <li><strong>流程影响</strong>：天选建单跳过待指派中间状态直接指派</li>
  <li><strong>数据影响</strong>：新增派单策略配置表、匹配日志表；服务单新增匹配分数/派单模式字段</li>
</ul>

<h3>6.3 不在本期范围内</h3>
<ol>
  <li>❌ <strong>AI/ML智能派单模型</strong> — 规则引擎可解释、可调试，ML需要历史数据积累</li>
  <li>❌ <strong>ETA（预计到达时间）计算</strong> — 需地图路径规划API，非本期核心</li>
  <li>❌ <strong>动态调价/高峰期溢价</strong> — 家居安装为计划性服务（预约制）</li>
  <li>❌ <strong>服务商自主抢单模式</strong> — 需重新设计业务规则和利益分配</li>
  <li>❌ <strong>APP端策略配置</strong> — 仅在WEB端提供配置能力</li>
</ol>
</div>

<!-- ==================== CH7 ==================== -->
<div class="section" id="ch7">
<h2>7、项目风险</h2>

<h3>7.1 前提假设</h3>
<table>
<tr><th>#</th><th>假设内容</th><th>不成立的影响</th></tr>
<tr><td>A1</td><td>服务商/工程师技能数据、服务区域数据维护准确且及时更新</td><td>自动匹配结果错误，需回退手动指派</td></tr>
<tr><td>A2</td><td>考培状态回传及时（培训系统接口稳定）</td><td>考试已通过但状态未更新，合格工程师被错误过滤</td></tr>
<tr><td>A3</td><td>日均400+待指派增量是常态，不存在突发峰值</td><td>自动派单无法消化突发增量</td></tr>
<tr><td>A4</td><td>服务商经营地址已按V2.0.0要求在系统中维护</td><td>距离计算不准确，跨区成本预估失效</td></tr>
</table>

<h3>7.2 风险清单</h3>
<table>
<tr><th>#</th><th>类别</th><th>风险描述</th><th>概率</th><th>影响</th><th>应对方案</th></tr>
<tr>
  <td>R1</td><td>产品</td><td>运营不信任自动派单结果，仍手动干预</td><td class="priority-mid">中</td><td class="priority-high">高</td>
  <td>半自动推荐并行；记录自动vs手动效果对比；透明展示匹配分数和过滤原因</td>
</tr>
<tr>
  <td>R2</td><td>运营</td><td>新规则导致部分服务商接单量下降引发抵触</td><td class="priority-mid">中</td><td class="priority-mid">中</td>
  <td>按区域分批推广；监控接单量变化；设置负载均衡上限</td>
</tr>
<tr>
  <td>R3</td><td>技术</td><td>技能数据维护不完整，大量匹配0结果</td><td class="priority-high">高</td><td class="priority-high">高</td>
  <td>三级降级策略；0结果时放宽条件并告警</td>
</tr>
<tr>
  <td>R4</td><td>技术</td><td>培训系统考培状态回传延迟</td><td class="priority-mid">中</td><td class="priority-mid">中</td>
  <td>考培状态缓存5分钟TTL；提供强制指派覆盖能力</td>
</tr>
<tr>
  <td>R5</td><td>运营</td><td>负载数据计算不准确导致均衡失效</td><td>低</td><td class="priority-mid">中</td>
  <td>负载基于工单状态实时查询（非缓存），上线前离线数据校验</td>
</tr>
</table>
</div>

<!-- ==================== CH8-9 ==================== -->
<div class="section" id="ch8">
<h2>8、术语和缩略语</h2>
<table>
<tr><th>术语</th><th>全称</th><th>定义</th></tr>
<tr><td>业务单（YWD）</td><td>业务工单</td><td>天工平台业务层面工单，可包含多个服务单，编号前缀YWD</td></tr>
<tr><td>服务单（GD）</td><td>服务工单</td><td>具体服务执行单，指派给网点/工程师，编号前缀GD</td></tr>
<tr><td>天选建单</td><td>—</td><td>系统自动创建的工单来源（对接天选系统）</td></tr>
<tr><td>天工建单</td><td>—</td><td>人工手动创建的工单来源</td></tr>
<tr><td>派单</td><td>—</td><td>将服务单指派给指定服务商/工程师的操作</td></tr>
<tr><td>转派</td><td>—</td><td>将已指派的服务单重新指派（二次派单）</td></tr>
<tr><td>入驻考试</td><td>—</td><td>入驻天工平台必须通过的考试，直接影响接单权限</td></tr>
<tr><td>技能考试</td><td>—</td><td>针对特定品牌/品类的技能认证考试</td></tr>
<tr><td>服务力类型</td><td>—</td><td>V2.0.0新增的服务能力分类体系</td></tr>
<tr><td>负载</td><td>—</td><td>工程师当前承接的未完工工单数量</td></tr>
<tr><td>远程费</td><td>—</td><td>因服务商经营地址与客户地址距离产生的额外服务费用</td></tr>
<tr><td>待指派</td><td>—</td><td>工单已创建但尚未分配的状态</td></tr>
</table>
</div>

<div class="section" id="ch9">
<h2>9、参考文献</h2>
<table>
<tr><th>文档名称</th><th>版本</th><th>说明</th></tr>
<tr><td>天工平台概述</td><td>项目记忆</td><td>平台定位、角色矩阵、系统架构全景图</td></tr>
<tr><td>天工设计规范</td><td>项目记忆</td><td>布局模板、色彩方案、组件规范、交互规范</td></tr>
<tr><td>天工考培认证模块PRD</td><td>V1.6</td><td>考培分类体系、考试状态机、考培-派单联动</td></tr>
<tr><td>天工V2.0.0服务力重构PRD</td><td>V2.0.0</td><td>服务商/工程师全生命周期、四轮评审结论</td></tr>
<tr><td>天工V2.0.1工单模块重构PRD</td><td>V2.0.1</td><td>业务工单卡片化、APP批量操作、工作流引擎</td></tr>
<tr><td>天工核心数据模型</td><td>项目记忆</td><td>核心实体定义和关系</td></tr>
<tr><td>指派网点弹窗截图</td><td>真实系统</td><td>当前指派弹窗交互参考</td></tr>
</table>
</div>

<!-- ==================== CH10 ==================== -->
<div class="section" id="ch10">
<h2>10、功能需求 ⭐</h2>

<h3>10.1 产品框架概述</h3>

<h4>10.1.1 应用架构图</h4>
<div class="mermaid">
graph TB
    subgraph 用户层
        WEB[WEB端<br/>总部运营人员]
        APP_SP[APP端<br/>服务商]
        APP_ENG[APP端<br/>工程师]
    end
    subgraph 接入层
        AUTH[认证鉴权]
        PERM[权限校验 RBAC]
    end
    subgraph 业务服务层
        subgraph 智能派单引擎【本期新增】
            MATCH[规则匹配引擎<br/>多维度加权打分]
            STRATEGY[派单策略配置<br/>权重+开关管理]
            LOAD[负载计算服务<br/>实时工单统计]
            MATCH_LOG[匹配日志<br/>打分追踪+解释]
        end
        subgraph 现有调度体系【复用】
            DISPATCH[调度引擎]
            ORDER[工单系统]
        end
        subgraph 数据源
            SP_DATA[服务力模块<br/>技能/区域/考培]
            BASE[基础资料<br/>区域/品牌/品类]
        end
    end
    subgraph 数据层
        WODB[(工单数据库)]
        MATCHDB[(匹配日志库)]
    end
    subgraph 外部系统
        TRAIN[培训系统<br/>即刻学堂]
    end
    WEB --> AUTH --> PERM
    APP_SP --> AUTH
    APP_ENG --> AUTH
    PERM --> MATCH & STRATEGY
    MATCH --> DISPATCH --> ORDER --> WODB
    MATCH --> SP_DATA & BASE & LOAD
    MATCH --> MATCH_LOG --> MATCHDB
    TRAIN -.->|考培回传| SP_DATA
    LOAD --> ORDER
    style MATCH fill:#E3F2FD
    style STRATEGY fill:#E3F2FD
    style LOAD fill:#E3F2FD
    style MATCH_LOG fill:#E3F2FD
</div>

<h4>10.1.2 数据模型图</h4>
<div class="mermaid">
erDiagram
    ServiceOrder ||--|| DispatchStrategy : "按策略匹配"
    ServiceOrder }|--|{ ServiceProvider : "派单结果"
    ServiceOrder }|--|| Engineer : "派单结果"
    ServiceOrder ||--o| DispatchLog : "匹配日志"
    ServiceProvider ||--|{ Engineer : "拥有"
    ServiceProvider ||--|{ ServiceSkill_SP : "服务技能"
    Engineer ||--|{ ServiceSkill_ENG : "服务技能"
    Engineer ||--|| ExamStatus : "考试状态"
    Engineer ||--|| LoadSnapshot : "实时负载"
    DispatchStrategy ||--|{ StrategyRule : "规则配置"
    ServiceProvider ||--|| BusinessAddress : "经营地址"
    ServiceOrder {
        string gd_code PK "GD前缀"
        string ywd_code FK "业务单号"
        enum status "11个状态"
        string brand "品牌"
        string product_category "产品品类"
        string service_type "服务类型"
        enum dispatch_mode "自动/半自动/手动"
        int match_score "匹配分数"
    }
    ServiceProvider {
        string sp_code PK "FW前缀"
        string sp_name "服务商名称"
        enum exam_status "入驻考试状态"
        enum order_status "接单状态"
    }
    Engineer {
        string eng_code PK "ENG前缀"
        string name "姓名"
        string sp_code FK "所属服务商"
        enum order_permission "允许/不允许"
    }
    DispatchStrategy {
        int id PK
        string strategy_name
        int weight_skill "技能权重"
        int weight_distance "距离权重"
        int weight_load "负载权重"
        int weight_cost "成本权重"
        enum auto_dispatch "全自动/半自动/关闭"
    }
    DispatchLog {
        int id PK
        string gd_code FK
        int total_score "总分"
        json score_breakdown "各维度得分"
        json filter_reason "过滤原因"
    }
    LoadSnapshot {
        int id PK
        string eng_code FK
        int current_orders "未完工单数"
        int max_capacity "最大能力"
        float load_rate "负载率"
    }
</div>

<h4>10.1.3 核心业务流程图</h4>
<div class="mermaid">
flowchart TD
    START([服务单创建]) --> SOURCE{建单来源}
    SOURCE -->|天选建单| AUTO[触发自动派单]
    SOURCE -->|天工建单| SEMI[进入待指派池]
    AUTO --> MATCH[规则引擎匹配]
    SEMI --> RECOMMEND[系统推荐Top-N候选]
    MATCH --> F1{考培过滤}
    F1 -->|未通过| EX1[排除该候选]
    F1 -->|已通过| F2{技能匹配}
    F2 -->|不匹配| EX2[排除该候选]
    F2 -->|匹配| F3{区域匹配}
    F3 -->|不匹配| FB{启用跨区?}
    FB -->|否| EX3[排除该候选]
    FB -->|是| SCORE[多维度综合打分]
    F3 -->|匹配| SCORE
    SCORE --> SORT[按总分排序<br/>取Top-1]
    SORT --> CHECK{分数>=阈值?}
    CHECK -->|是| AA[自动指派]
    CHECK -->|否| MP[加入人工指派池]
    RECOMMEND --> OP[运营确认或手动选择]
    OP --> MA[确认指派]
    AA --> NOTIFY[通知服务商/工程师]
    MA --> NOTIFY
    NOTIFY --> UPD[更新状态:待指派→待接单]
    EX1 & EX2 & EX3 --> LOG[记录匹配日志]
    LOG --> RETRY{有剩余候选?}
    RETRY -->|是| SCORE
    RETRY -->|否| ALERT[告警:无可匹配候选<br/>降级放宽条件重试]
    ALERT --> MATCH
    style START fill:#E3F2FD
    style AA fill:#C8E6C9
    style MA fill:#C8E6C9
    style ALERT fill:#FFCDD2
</div>

<h4>10.1.4 派单匹配降级策略</h4>
<div class="mermaid">
stateDiagram-v2
    [*] --> 待匹配 : 服务单创建
    待匹配 --> 匹配中 : 触发派单
    匹配中 --> 匹配成功 : 分数>=阈值
    匹配中 --> 匹配降级 : 0结果后放宽条件
    匹配降级 --> 匹配成功 : 放宽后匹配到候选
    匹配降级 --> 匹配失败 : 放宽后仍无候选
    匹配中 --> 匹配失败 : 所有候选被过滤
    匹配成功 --> 已指派 : 自动/确认指派
    匹配失败 --> 人工指派池 : 标记需人工处理
    note right of 匹配降级 : 依次放宽：<br/>1.跨区限制<br/>2.品牌限制<br/>3.技能匹配度
</div>

<h4>10.1.5 功能清单</h4>
<table>
<tr><th>子系统</th><th>页面/功能</th><th>PC端</th><th>APP(服务商)</th><th>APP(工程师)</th><th>说明</th></tr>
<tr><td>智能派单</td><td>派单策略配置台</td><td>✓</td><td>—</td><td>—</td><td>权重配置+规则开关</td></tr>
<tr><td>智能派单</td><td>派单匹配日志</td><td>✓</td><td>—</td><td>—</td><td>每单打分详情+过滤原因</td></tr>
<tr><td>履约交付</td><td>待指派列表（增强）</td><td>✓</td><td>—</td><td>—</td><td>智能推荐列+派单状态标识</td></tr>
<tr><td>履约交付</td><td>指派弹窗（增强）</td><td>✓</td><td>—</td><td>—</td><td>推荐排序+匹配分数+过滤原因</td></tr>
<tr><td>履约交付</td><td>批量自动派单</td><td>✓</td><td>—</td><td>—</td><td>选中多个→一键自动匹配指派</td></tr>
<tr><td>履约交付</td><td>服务单详情</td><td>✓</td><td>✓</td><td>✓</td><td>新增派单模式列</td></tr>
<tr><td>APP端</td><td>批量转派（增强）</td><td>—</td><td>✓</td><td>—</td><td>工程师列表按推荐分数排序</td></tr>
<tr><td>监控报表</td><td>派单效率看板（P2）</td><td>✓</td><td>—</td><td>—</td><td>自动派单率/耗时/转派率等</td></tr>
</table>
</div>

<!-- Continue with 10.2 -->
<div class="section">
<h3>10.2 产品需求详解</h3>

<h4>10.2.1 智能派单规则引擎</h4>

<h4>过滤规则（硬约束，不满足直接排除）</h4>
<table>
<tr><th>编号</th><th>类型</th><th>规则描述</th></tr>
<tr><td>R-F1</td><td>约束</td><td>入驻考试状态必须为「已通过」才进入候选池</td></tr>
<tr><td>R-F2</td><td>约束</td><td>审核状态必须为「已通过」才进入候选池</td></tr>
<tr><td>R-F3</td><td>约束</td><td>接单状态必须为「允许」才进入候选池</td></tr>
<tr><td>R-F4</td><td>约束</td><td>账号状态必须为「启用」才进入候选池</td></tr>
<tr><td>R-F5</td><td>约束</td><td>工程师服务技能必须与工单「品牌+产品品类+服务类型」三者全部匹配</td></tr>
<tr><td>R-F6</td><td>约束</td><td>当「启用跨区派单」关闭时，服务区域必须覆盖客户地址所在区县</td></tr>
</table>

<h4>打分规则（加权求和）</h4>
<table>
<tr><th>编号</th><th>类型</th><th>规则描述</th></tr>
<tr><td>R-S1</td><td>计算</td><td>技能匹配得分 = (品牌精确×50 + 品类精确×30 + 服务类型精确×20)/100 × 技能权重</td></tr>
<tr><td>R-S2</td><td>计算</td><td>距离得分 = (1 - 派单距离/最大允许距离) × 100 × 距离权重</td></tr>
<tr><td>R-S3</td><td>计算</td><td>负载得分 = (1 - 负载率) × 100 × 负载权重。负载率 = 未完工单数/最大承接能力(默认10)</td></tr>
<tr><td>R-S4</td><td>计算</td><td>成本得分 = (1 - 预估远程费/最大允许远程费) × 100 × 成本权重</td></tr>
<tr><td>R-S5</td><td>计算</td><td><strong>总分 = 技能匹配得分 + 距离得分 + 负载得分 + 成本得分</strong></td></tr>
</table>

<h4>三级降级策略（匹配失败回退）</h4>
<table>
<tr><th>编号</th><th>类型</th><th>规则描述</th></tr>
<tr><td>R-D1</td><td>触发条件</td><td>所有候选被过滤（0结果）→ <strong>第1级</strong>：开启跨区派单</td></tr>
<tr><td>R-D2</td><td>触发条件</td><td>第1级后仍0结果 → <strong>第2级</strong>：放宽品牌限制（标记降级匹配）</td></tr>
<tr><td>R-D3</td><td>触发条件</td><td>第2级后仍0结果 → <strong>第3级</strong>：降低技能匹配度（仅需品类+服务类型匹配）</td></tr>
<tr><td>R-D4</td><td>触发条件</td><td>第3级后仍0结果 → 标记「匹配失败」，加入人工指派池，触发告警</td></tr>
</table>

<h4>10.2.2 指派弹窗增强（PC端）</h4>
<p>在现有指派弹窗基础上（省市/区筛选→网点列表），升级为<strong>智能推荐模式</strong>。</p>

<table>
<tr><th>区域</th><th>原有内容</th><th>新增内容</th></tr>
<tr><td>顶部</td><td>省市/区筛选+服务网点搜索</td><td><strong>派单模式切换</strong>（👤手动选择 / 🧑智能推荐）</td></tr>
<tr><td>智能推荐Tab</td><td>—</td><td>Top-3推荐工程师卡片（排名+分数+维度明细+一键指派）</td></tr>
<tr><td>手动选择Tab</td><td>网点列表</td><td>网点列表增加「推荐分数」排序列</td></tr>
</table>

<h5>推荐工程师卡片</h5>
<table>
<tr><th>元素</th><th>说明</th></tr>
<tr><td>排名标识</td><td>🥇/🥈/🥉 + 总分</td></tr>
<tr><td>工程师信息</td><td>姓名、所属网点、接单量</td></tr>
<tr><td>维度得分明细</td><td>技能✅28/30、距离📍22/25、负载⚖️20/25、成本💰15/20</td></tr>
<tr><td>服务区域</td><td>覆盖的省市/区</td></tr>
<tr><td>服务技能</td><td>与工单匹配的具体技能</td></tr>
<tr><td>一键指派按钮</td><td>点击即指派给该工程师</td></tr>
</table>

<h5>被过滤候选折叠区</h5>
<ul>
  <li>折叠面板："查看被过滤的 N 个工程师"</li>
  <li>每行显示：工程师姓名 — ❌ 入驻考试未通过 / ❌ 技能不匹配(缺少品牌XX) / ❌ 已达负载上限</li>
</ul>

<h4>10.2.3 工程师实时负载计算</h4>
<table>
<tr><th>编号</th><th>类型</th><th>规则描述</th></tr>
<tr><td>R-L1</td><td>计算</td><td>负载率 = 当前未完工服务单数 / 最大承接能力 × 100%</td></tr>
<tr><td>R-L2</td><td>事实</td><td>「未完工服务单」范围 = 待接单+待预约+待上门+处理中+待完工 状态</td></tr>
<tr><td>R-L3</td><td>事实</td><td>最大承接能力默认为10单/天</td></tr>
<tr><td>R-L4</td><td>约束</td><td>自动派单模式下，负载率 ≥ 100% 的工程师不进入候选池（硬过滤）</td></tr>
<tr><td>R-L6</td><td>计算</td><td>负载数据基于工单表实时查询（非缓存），延迟 ≤ 30秒</td></tr>
</table>
</div>

<div class="section">
<h3>10.3 异常情况处理方案</h3>
<table>
<tr><th>异常类型</th><th>异常场景</th><th>处理方案</th></tr>
<tr><td><strong>数据异常</strong></td><td>服务商经营地址未维护</td><td>距离得分默认0分，不排除候选；日志记录并告警</td></tr>
<tr><td><strong>数据异常</strong></td><td>工程师技能数据为空</td><td>考培-过滤阶段排除，日志标注「技能数据为空」</td></tr>
<tr><td><strong>业务异常</strong></td><td>匹配引擎返回0候选</td><td>触发三级降级策略；最终仍0结果则人工指派+企业微信告警</td></tr>
<tr><td><strong>业务异常</strong></td><td>已指派工程师在接单前请假/禁用</td><td>自动撤销指派并重新触发匹配</td></tr>
<tr><td><strong>性能异常</strong></td><td>批量自动派单导致数据库超时</td><td>单次批量上限=50单；超过分批处理；单次超时阈值=5秒</td></tr>
<tr><td><strong>并发冲突</strong></td><td>多人同时对同一服务单执行指派</td><td>乐观锁：检查状态变更，提示"已被指派"并刷新</td></tr>
<tr><td><strong>外部系统</strong></td><td>培训系统考培回传超时</td><td>使用缓存考培状态（5分钟TTL），超过TTL保守处理</td></tr>
<tr><td><strong>误操作</strong></td><td>误点击「批量自动派单」</td><td>操作前弹出确认框，支持逐单预览后再确认</td></tr>
<tr><td><strong>降级副作用</strong></td><td>降级匹配派给了不完全匹配的工程师</td><td>工单详情标记⚠️「降级匹配」；提供「申请换人」入口</td></tr>
</table>
</div>

<!-- ==================== CH11 ==================== -->
<div class="section" id="ch11">
<h2>11、数据埋点</h2>

<h3>11.1 埋点目标</h3>
<ol>
  <li>智能派单功能被使用了吗？（采纳率）</li>
  <li>自动派单的结果准确吗？（匹配成功率、转派率）</li>
  <li>派单效率提升了吗？（人工操作耗时下降幅度）</li>
</ol>

<h3>11.2 行为埋点</h3>
<table>
<tr><th>操作名称</th><th>事件名称</th><th>采集参数</th><th>用途</th></tr>
<tr><td>保存策略配置</td><td>btn_click_save_strategy</td><td>strategy_id, weights_json, auto_mode</td><td>策略变更频率</td></tr>
<tr><td>自动派单执行</td><td>flow_auto_dispatch</td><td>order_id, matched_eng, match_score, duration_ms</td><td>成功率、耗时</td></tr>
<tr><td>推荐采纳</td><td>btn_click_accept_recommend</td><td>order_id, recommended_rank, match_score</td><td>推荐采纳率</td></tr>
<tr><td>推荐拒绝</td><td>btn_click_manual_select</td><td>order_id, recommended_top3_scores</td><td>推荐质量反馈</td></tr>
<tr><td>批量自动派单</td><td>btn_click_batch_dispatch</td><td>batch_size, success_count, fail_count, duration_ms</td><td>批量使用量</td></tr>
<tr><td>撤销指派</td><td>btn_click_revoke_dispatch</td><td>order_id, original_eng, revoke_reason</td><td>自动派单质量</td></tr>
<tr><td>降级匹配</td><td>flow_degraded_match</td><td>order_id, degrade_level, final_result</td><td>降级频率</td></tr>
<tr><td>匹配失败</td><td>event_match_failed</td><td>order_id, brand, category, service_type, region</td><td>失败场景追踪</td></tr>
</table>

<h3>11.3 业务指标</h3>
<table>
<tr><th>指标名称</th><th>计算方式</th><th>统计周期</th></tr>
<tr><td>自动派单率</td><td>count(自动) / count(总派单)</td><td>日/周/月</td></tr>
<tr><td>匹配成功率</td><td>count(匹配成功) / count(匹配触发总数)</td><td>日/周/月</td></tr>
<tr><td>推荐采纳率</td><td>count(采纳推荐) / count(推荐总次数)</td><td>日/周/月</td></tr>
<tr><td>二次转派率</td><td>count(二次转派) / count(总派单)</td><td>日/周/月</td></tr>
<tr><td>降级匹配率</td><td>count(degrade_level>0) / count(匹配成功)</td><td>日/周/月</td></tr>
<tr><td>平均匹配耗时</td><td>AVG(duration_ms)</td><td>日</td></tr>
<tr><td>人工耗时节省</td><td>(基线-上线后)/基线</td><td>月</td></tr>
</table>
</div>

<!-- ==================== CH12 ==================== -->
<div class="section" id="ch12">
<h2>12、角色和权限</h2>

<h3>12.1 角色定义</h3>
<table>
<tr><th>角色名称</th><th>数据范围</th><th>本次变更</th></tr>
<tr><td><strong>总部管理员</strong></td><td>全部数据</td><td>新增：派单策略配置、批量自动派单权限</td></tr>
<tr><td><strong>服务运营人员</strong></td><td>全区域（可配置）</td><td>新增：指派弹窗智能推荐Tab查看权限</td></tr>
<tr><td><strong>服务商</strong></td><td>本服务商数据</td><td>无变更（受益于工程师推荐排序增强）</td></tr>
<tr><td><strong>工程师</strong></td><td>本人数据</td><td>无变更</td></tr>
<tr><td><strong>品牌方</strong></td><td>本品牌方数据</td><td>无变更</td></tr>
</table>

<h3>12.2 功能权限矩阵（本次新增/变更）</h3>
<table>
<tr><th>页面</th><th>页面元素</th><th>管理员</th><th>运营</th><th>服务商</th></tr>
<tr><td>派单设置→智能派单策略</td><td>页面访问</td><td>✓</td><td>—</td><td>—</td></tr>
<tr><td>派单设置→智能派单策略</td><td>保存按钮</td><td>✓</td><td>—</td><td>—</td></tr>
<tr><td>派单设置→智能派单策略</td><td>预览测试按钮</td><td>✓</td><td>—</td><td>—</td></tr>
<tr><td>待指派列表</td><td>批量自动派单</td><td>✓</td><td>✓</td><td>—</td></tr>
<tr><td>待指派列表</td><td>重新匹配</td><td>✓</td><td>✓</td><td>—</td></tr>
<tr><td>待指派列表</td><td>撤销指派</td><td>✓</td><td>✓</td><td>—</td></tr>
<tr><td>指派弹窗</td><td>智能推荐Tab</td><td>✓</td><td>✓</td><td>—</td></tr>
<tr><td>指派弹窗</td><td>被过滤候选面板</td><td>✓</td><td>✓</td><td>—</td></tr>
<tr><td>指派弹窗</td><td>一键指派</td><td>✓</td><td>✓</td><td>—</td></tr>
<tr><td>派单效率看板（P2）</td><td>页面访问</td><td>✓</td><td>✓</td><td>—</td></tr>
<tr><td>服务单详情</td><td>派单模式标签</td><td>✓</td><td>✓</td><td>✓</td></tr>
<tr><td>批量转派（APP）</td><td>推荐排序</td><td>—</td><td>—</td><td>✓(自动)</td></tr>
</table>
</div>

<!-- ==================== CH13 ==================== -->
<div class="section" id="ch13">
<h2>13、运营计划</h2>

<h3>13.1 上线发布计划</h3>
<table>
<tr><th>阶段</th><th>时间</th><th>范围</th><th>目标</th></tr>
<tr><td><strong>内测</strong></td><td>第1周</td><td>产品+研发内部</td><td>验证匹配引擎逻辑正确性</td></tr>
<tr><td><strong>试点区域</strong></td><td>第2-3周</td><td>佛山区域</td><td>真实场景匹配准确率 ≥ 95%</td></tr>
<tr><td><strong>扩大推广</strong></td><td>第4周</td><td>广东省全境</td><td>验证跨区降级策略</td></tr>
<tr><td><strong>全面推广</strong></td><td>第5-6周</td><td>全国所有区域</td><td>全量替换手动指派</td></tr>
</table>

<h3>13.2 培训计划</h3>
<table>
<tr><th>培训对象</th><th>培训内容</th><th>方式</th><th>时间</th></tr>
<tr><td>服务运营组</td><td>策略配置（权重含义、调优方法）、指派弹窗增强</td><td>线下专场+操作手册</td><td>上线前1周</td></tr>
<tr><td>服务商</td><td>APP批量转派推荐排序、推荐分数含义</td><td>线上公告+APP指引</td><td>上线前3天</td></tr>
<tr><td>管理层</td><td>派单效率看板指标解读</td><td>10分钟简报</td><td>上线周</td></tr>
</table>

<h3>13.3 采纳率目标</h3>
<ul>
  <li>上线后第1个月：自动+半自动派单占比 <strong>≥ 80%</strong></li>
  <li>全面推广后第3个月：评估是否关闭手动指派入口</li>
</ul>

<h3>13.4 运营流程</h3>
<table>
<tr><th>流程</th><th>描述</th><th>角色</th><th>频率</th></tr>
<tr><td>策略调优</td><td>根据派单效率看板优化权重</td><td>服务运营组长</td><td>月度</td></tr>
<tr><td>异常工单处理</td><td>匹配失败工单推送至企业微信群</td><td>值班运营</td><td>实时</td></tr>
<tr><td>数据校验</td><td>对比自动vs手动工单后续数据</td><td>产品+数据分析</td><td>月度</td></tr>
<tr><td>反馈收集</td><td>人工选择行为作为推荐质量反馈</td><td>系统自动</td><td>持续</td></tr>
</table>
</div>

<!-- ==================== CH14 ==================== -->
<div class="section" id="ch14">
<h2>14、待决事项</h2>

<table>
<tr><th>#</th><th>待决事项</th><th>涉及章节</th><th>状态</th></tr>
<tr><td>TBD-1</td><td>匹配失败告警通知渠道及接收人</td><td>10.2.2</td><td><span class="tag tag-todo">待讨论</span></td></tr>
<tr><td>TBD-2</td><td>工程师最大承接能力是否按服务力类型差异化配置</td><td>10.2.4</td><td><span class="tag tag-todo">待讨论</span></td></tr>
<tr><td>TBD-3</td><td>预览测试是否支持批量模拟（历史数据回放）</td><td>10.2.1</td><td><span class="tag tag-todo">待讨论</span></td></tr>
<tr><td>TBD-4</td><td>远程费单价配置的最终读取来源</td><td>10.2.5</td><td><span class="tag tag-todo">待确认</span></td></tr>
<tr><td>TBD-5</td><td>是否将自动派单采纳率纳入KPI考核</td><td>13.3</td><td><span class="tag tag-todo">待决策</span></td></tr>
<tr><td>TBD-6</td><td>派单效率看板复用现有框架还是新建</td><td>10.2.6</td><td><span class="tag tag-todo">待确认</span></td></tr>
<tr><td>TBD-7</td><td>培训系统接口SLA确认</td><td>7.2 C4</td><td><span class="tag tag-p0">高优</span></td></tr>
<tr><td>TBD-8</td><td>降级匹配工单的远程费承担方</td><td>10.2.1 R-D2</td><td><span class="tag tag-p0">高优</span></td></tr>
</table>

<div class="callout callout-warn">⚠️ 待决事项共8项，未超过10项红线。建议<strong>优先解决TBD-7（技术依赖）和TBD-8（财务影响）</strong>，这两项可能阻塞开发。</div>
</div>

<!-- ==================== FOOTER ==================== -->
<div class="section">
<h2>附：待完善清单</h2>

<h3>🔴 必须补充（影响PRD可评审性）</h3>
<ol>
  <li><strong>TBD-7 培训系统接口SLA</strong>：考培状态回传延迟直接影响自动派单过滤准确性</li>
  <li><strong>TBD-8 降级匹配财务影响</strong>：需财务确认费用承担方</li>
  <li><strong>派单量基线数据确认</strong>：第1章「日均新增约400+单」为推估值，建议与服务运营组确认精确数据</li>
</ol>

<h3>🟡 建议补充（提升PRD质量）</h3>
<ol start="4">
  <li><strong>TBD-1/TBD-5 运营流程细节</strong>：告警渠道和KPI需业务方确认</li>
  <li><strong>TBD-2 工程师能力差异化</strong>：MVP阶段统一10单可接受，V2支持差异化</li>
  <li><strong>预览测试范围</strong>：批量模拟功能MVP可先不做</li>
</ol>

<h3>🟢 可选完善（锦上添花）</h3>
<ol start="7">
  <li>TBD-4 远程费单价来源（开发阶段联调即可）</li>
  <li>TBD-6 看板框架选择（建议复用现有框架）</li>
  <li>匹配日志数据留存策略（建议保留90天）</li>
</ol>

<div class="callout callout-tip">💡 优先补充🔴类内容后，可使用 <code>/check-prd</code> 对完善后的PRD进行完整评审。</div>
</div>

</div><!-- /container -->

<script>
mermaid.initialize({
  startOnLoad: true,
  theme: 'base',
  themeVariables: {
    primaryColor: '#E3F2FD',
    primaryBorderColor: '#1890FF',
    lineColor: '#595959',
    secondaryColor: '#FFF3E0',
    tertiaryColor: '#C8E6C9'
  },
  flowchart: { useMaxWidth: true, htmlLabels: true },
  er: { useMaxWidth: true }
});
</script>

</body>
</html>`;

const outPath = path.join(__dirname, '天工智能派单功能PRD.html');
fs.writeFileSync(outPath, html, 'utf8');
const size = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`✅ 已生成: ${outPath}`);
console.log(`   文件大小: ${size} KB`);
console.log(`   用浏览器打开即可查看完整PRD（含Mermaid图表渲染）`);
