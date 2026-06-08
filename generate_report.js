const fs = require('fs');

const TITLE = '天工考培认证模块 — 状态自动变更复杂度分析报告（v1.4→v1.6）';
const SUBTITLE = '面向角色：B端产品经理 ｜ 分析范围：v1.4-v1.5（基础版本）→ v1.6（迭代版本）｜ 核心问题：服务商/工程师考试状态自动变更逻辑为何被研发评价为"很复杂"';

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${TITLE}</title>
<style>
  :root {
    --bg: #f8f9fa;
    --card: #ffffff;
    --text: #1a1a2e;
    --text-secondary: #555;
    --border: #e5e7eb;
    --accent: #2563eb;
    --accent-light: #eff6ff;
    --tag-bg: #f0f4ff;
    --tag-text: #3b5998;
    --warn-bg: #fffbeb;
    --warn-border: #fcd34d;
    --good-bg: #f0fdf4;
    --good-border: #86efac;
    --bad-bg: #fef2f2;
    --bad-border: #fca5a5;
    --radius: 10px;
    --font: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: var(--font);
    background: var(--bg);
    color: var(--text);
    line-height: 1.7;
    font-size: 15px;
  }

  .container {
    max-width: 860px;
    margin: 0 auto;
    padding: 40px 24px 80px;
  }

  /* Header */
  .report-header {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 40px 36px;
    margin-bottom: 32px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  }
  .report-header h1 {
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.3px;
    margin-bottom: 10px;
    line-height: 1.35;
  }
  .report-header .subtitle {
    font-size: 13px;
    color: var(--text-secondary);
    line-height: 1.7;
  }
  .meta-row {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
    margin-top: 18px;
  }
  .meta-tag {
    background: var(--tag-bg);
    color: var(--tag-text);
    font-size: 12px;
    padding: 3px 10px;
    border-radius: 20px;
    font-weight: 500;
  }

  /* Section */
  .section {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 30px 36px;
    margin-bottom: 20px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.03);
  }
  .section h2 {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 16px;
    padding-bottom: 10px;
    border-bottom: 2px solid var(--accent);
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .section h3 {
    font-size: 15px;
    font-weight: 700;
    margin: 24px 0 10px;
    color: #111;
  }
  .section h4 {
    font-size: 14px;
    font-weight: 600;
    margin: 16px 0 6px;
  }

  /* Paragraph */
  .section p {
    margin-bottom: 12px;
    color: #333;
  }
  .section p:last-child { margin-bottom: 0; }

  /* Highlight box */
  .highlight {
    background: var(--accent-light);
    border-left: 3px solid var(--accent);
    padding: 14px 18px;
    border-radius: 0 6px 6px 0;
    margin: 16px 0;
    font-size: 14px;
  }

  /* Callout */
  .callout { padding: 14px 18px; border-radius: 8px; margin: 14px 0; font-size: 14px; }
  .callout.warn { background: var(--warn-bg); border: 1px solid var(--warn-border); }
  .callout.good { background: var(--good-bg); border: 1px solid var(--good-border); }
  .callout.bad  { background: var(--bad-bg);  border: 1px solid var(--bad-border); }
  .callout strong { display: block; margin-bottom: 4px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; }

  /* Steps */
  .steps {
    background: #f9fafb;
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 18px 22px;
    margin: 14px 0;
    font-size: 14px;
  }
  .steps .step {
    padding: 3px 0;
  }
  .steps .step .num {
    display: inline-block;
    width: 22px;
    height: 22px;
    line-height: 22px;
    text-align: center;
    background: var(--accent);
    color: #fff;
    border-radius: 50%;
    font-size: 11px;
    font-weight: 700;
    margin-right: 6px;
  }
  .steps .step .arrow {
    color: var(--accent);
    margin: 0 4px;
    font-weight: 700;
  }

  /* Tables */
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 14px 0;
    font-size: 13px;
  }
  thead th {
    background: #f9fafb;
    font-weight: 600;
    padding: 10px 12px;
    text-align: left;
    border-bottom: 2px solid var(--border);
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    color: #555;
  }
  tbody td {
    padding: 10px 12px;
    border-bottom: 1px solid var(--border);
    vertical-align: top;
  }
  tbody tr:last-child td { border-bottom: none; }
  tbody tr:hover { background: #fafbfc; }

  /* Tags inline */
  .tag {
    display: inline-block;
    font-size: 11px;
    padding: 2px 8px;
    border-radius: 4px;
    font-weight: 600;
  }
  .tag.patch  { background: #fef2f2; color: #dc2626; }
  .tag.new    { background: #f0fdf4; color: #16a34a; }
  .tag.enhance{ background: #eff6ff; color: #2563eb; }

  /* Score bar */
  .score-bar {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 4px 0;
  }
  .score-bar .bar-track {
    flex: 1;
    height: 6px;
    background: #e5e7eb;
    border-radius: 3px;
    overflow: hidden;
  }
  .score-bar .bar-fill {
    height: 100%;
    border-radius: 3px;
    background: var(--accent);
  }
  .score-bar .bar-label { font-size: 12px; color: #888; min-width: 60px; }

  /* PM check */
  .pm-check {
    background: #fffbeb;
    border-radius: 6px;
    padding: 10px 14px;
    margin: 8px 0;
    font-size: 13px;
  }
  .pm-check::before {
    content: '🔍 PM 自检：';
    font-weight: 700;
    font-size: 12px;
    color: #92400e;
  }

  /* Summary grid */
  .summary-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin: 16px 0;
  }
  .summary-card {
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 16px;
  }
  .summary-card h4 {
    font-size: 13px;
    font-weight: 700;
    margin-bottom: 6px;
  }
  .summary-card p {
    font-size: 13px;
    color: #555;
    margin: 0;
  }

  /* Link-like */
  .anchor {
    color: var(--accent);
    text-decoration: none;
    font-weight: 500;
  }

  /* Divider */
  hr {
    border: none;
    border-top: 1px solid var(--border);
    margin: 22px 0;
  }

  /* Responsive */
  @media (max-width: 640px) {
    .container { padding: 20px 14px; }
    .section, .report-header { padding: 22px 18px; }
    .summary-grid { grid-template-columns: 1fr; }
    table { font-size: 12px; }
    thead th, tbody td { padding: 8px 8px; }
  }

  @media print {
    body { background: #fff; }
    .section { box-shadow: none; break-inside: avoid; }
  }
</style>
</head>
<body>

<div class="container">

<!-- ====== HEADER ====== -->
<header class="report-header">
  <h1>天工考培认证模块<br>状态自动变更复杂度分析报告</h1>
  <p class="subtitle">${SUBTITLE}</p>
  <div class="meta-row">
    <span class="meta-tag">v1.4 → v1.6</span>
    <span class="meta-tag">B端产品</span>
    <span class="meta-tag">复杂度诊断</span>
    <span class="meta-tag">改善建议</span>
  </div>
</header>

<!-- ====== 1. 全局概览 ====== -->
<div class="section">
  <h2>一、全局概览：这个模块在做什么</h2>
  <p><strong>一句话总结</strong>：总部管理员配置"谁需要考什么试" → 工程师/服务商去培训系统考试 → 培训系统回传成绩 → 天工根据成绩自动决定"能不能接单"。</p>
  <table>
    <thead><tr><th>角色</th><th>操作端</th><th>做什么</th></tr></thead>
    <tbody>
      <tr><td>总部管理员</td><td>天工 WEB 后台</td><td>配置考培规则（什么考试、考谁、是否影响接单）</td></tr>
      <tr><td>服务商</td><td>天工 WEB + APP</td><td>参加考试、查看自己和旗下工程师的考试状态</td></tr>
      <tr><td>工程师</td><td>天工 APP</td><td>参加考试、查看自己的考试状态</td></tr>
      <tr><td>培训系统</td><td>外部系统</td><td>提供考试内容、回传考试成绩</td></tr>
    </tbody>
  </table>
</div>

<!-- ====== 2. 版本对比 ====== -->
<div class="section">
  <h2>二、v1.4 → v1.6：复杂度如何"长"出来</h2>

  <h3>2.1 版本变化全景</h3>
  <table>
    <thead><tr><th>模块</th><th>v1.4-v1.5（基础版）</th><th>v1.6（迭代版）变化</th><th>类型</th></tr></thead>
    <tbody>
      <tr>
        <td>入驻考试状态</td>
        <td>未通过 → 已通过（全通过后触发）</td>
        <td>新增 <strong>"首次通过后永不回退"</strong> 锁定规则</td>
        <td><span class="tag patch">打补丁</span></td>
      </tr>
      <tr>
        <td>技能考试状态</td>
        <td>未考试 / 已通过 / 未通过（3态）</td>
        <td>变为 未考试 / 考试中 / 已通过 / 未通过（4态），新增"考试中"</td>
        <td><span class="tag new">模型完善</span></td>
      </tr>
      <tr>
        <td>已通过保护</td>
        <td>无</td>
        <td>新增"原本已通过的技能不因新配置回溯"</td>
        <td><span class="tag patch">打补丁</span></td>
      </tr>
      <tr>
        <td>服务商技能状态</td>
        <td>隐含并集逻辑</td>
        <td>明确定义二值派生规则（任一通过→通过）</td>
        <td><span class="tag enhance">明确化</span></td>
      </tr>
      <tr>
        <td>接单条件</td>
        <td>考试状态 + 审核状态联合判断</td>
        <td>考试状态为条件之一（审核拆分）</td>
        <td><span class="tag enhance">拆分</span></td>
      </tr>
      <tr>
        <td>考培配置</td>
        <td>入驻/技能/常规三类全量匹配</td>
        <td>新增"关联培训"（考试+培训双通过）</td>
        <td><span class="tag patch">打补丁</span></td>
      </tr>
      <tr>
        <td>APP 提醒</td>
        <td>无</td>
        <td>新增弹窗提醒 + 影响接单红色标识</td>
        <td><span class="tag new">新功能</span></td>
      </tr>
      <tr>
        <td>WEB 首页</td>
        <td>无</td>
        <td>新增培训模块 + 工程师超期预警</td>
        <td><span class="tag new">新功能</span></td>
      </tr>
    </tbody>
  </table>

  <h3>2.2 关键发现：v1.6 的三条规则是"补丁"，不是"设计"</h3>

  <div class="callout bad">
    <strong>补丁 1："首次通过后永不回退"</strong>
    场景：工程师入驻通过了 → 后来总部新增入驻考试 → 按原逻辑状态会回退 → 不合理。<br>
    解决：加硬规则锁定状态。<br>
    <strong>本质</strong>：入驻考试有两种——初始入驻 vs 后续追加，但数据模型未区分。如果当初拆成两个子类型，不需要这条规则。
  </div>

  <div class="callout bad">
    <strong>补丁 2："已通过技能不因新配置回溯为考试中"</strong>
    场景：技能已通过 → 新考培配置上线触发全量匹配 → 按原逻辑会被拉回"考试中" → 不合理。<br>
    解决：加硬规则跳过已通过者。<br>
    <strong>本质</strong>：状态有优先级——已通过 > 考试中。如果状态机本身定义了不可逆性，这条规则就是自然的，不需要额外写。
  </div>

  <div class="callout bad">
    <strong>补丁 3："关联培训"（考试+培训双通过）</strong>
    场景：一个技能既要理论考试通过，也要实操培训通过。<br>
    解决：在配置中加"关联培训"字段，引入"与"逻辑。<br>
    <strong>本质</strong>：一条考培记录原本 = 一个考试结果，现在需要同时满足两个条件。数据模型粒度被打破。
  </div>
</div>

<!-- ====== 3. 复杂度诊断 ====== -->
<div class="section">
  <h2>三、产品经理视角的复杂度诊断</h2>

  <h3>3.1 概念数量：一个新人 PM 需要理解多少东西</h3>
  <div class="summary-grid">
    <div class="summary-card"><h4>配置层（4个概念）</h4><p>考培分类、考培配置、生成节点、关联培训</p></div>
    <div class="summary-card"><h4>记录层（3个概念）</h4><p>考培记录、入驻考培记录、技能考培记录</p></div>
    <div class="summary-card"><h4>人员层（3个概念）</h4><p>工程师、服务商、考员（抽象）</p></div>
    <div class="summary-card"><h4>状态层（4个维度）</h4><p>入驻考试状态、技能考试状态、服务商技能状态、接单状态</p></div>
    <div class="summary-card"><h4>技能层（3个概念）</h4><p>技能库、工程师技能、服务商技能（派生）</p></div>
    <div class="summary-card"><h4>操作层（4个概念）</h4><p>全量匹配、增量匹配、配置启用/禁用、申请重考</p></div>
  </div>
  <p style="margin-top: 12px;"><strong>合计约 20 个概念。</strong>一个新人 PM 接手这个模块，光理解概念就需要至少 2-3 天。</p>

  <h3>3.2 规则数量</h3>
  <table>
    <thead><tr><th>类别</th><th>数量</th><th>举例</th></tr></thead>
    <tbody>
      <tr><td>正常规则（符合直觉）</td><td>~10 条</td><td>"考试通过 → 状态变已通过"、"入驻全通过 → 入驻状态已通过"</td></tr>
      <tr><td><strong>例外规则</strong>（需特别记忆）</td><td><strong>7 条</strong></td><td>"首次锁定"、"已通过不回溯"、"禁用只删未通过"、"技能取消多条保护"、"关联培训双通过"、"重考按钮置灰"、"服务商状态=并集"</td></tr>
    </tbody>
  </table>
  <div class="highlight">
    <strong>7 条例外规则 = 研发代码中的 7 个 if-else 分支 = QA 的 7 组额外边界测试。</strong>这就是研发说"很复杂"的直接原因。
  </div>

  <h3>3.3 状态流转：从"新工程师注册"到"可以接单"</h3>
  <div class="steps">
    <div class="step"><span class="num">1</span> 工程师注册账号</div>
    <div class="step"><span class="arrow">↓</span> 触发生成节点事件</div>
    <div class="step"><span class="num">2</span> 系统全量匹配入驻考培 → 生成 N 条记录；匹配技能考培 → 生成 M 条记录</div>
    <div class="step"><span class="num">3</span> 工程师技能状态：未考试 → 考试中</div>
    <div class="step"><span class="arrow">↓</span> 工程师去培训系统考试</div>
    <div class="step"><span class="num">4</span> 培训系统回传结果 <span style="color:#dc2626;font-size:12px;">（异步，可能几天后）</span></div>
    <div class="step"><span class="num">5</span> 更新考培记录 + 更新工程师技能状态</div>
    <div class="step"><span class="num">6</span> 判断：所有入驻考培全通过？→ 入驻状态：未通过 → 已通过 <span style="color:#dc2626;font-size:12px;">（执行"首次锁定"）</span></div>
    <div class="step"><span class="num">7</span> 判断接单能力：入驻已通过 AND 技能已通过 AND 技能生效 → 可接单</div>
    <div class="step"><span class="arrow">↓</span> 触发服务商聚合</div>
    <div class="step"><span class="num">8</span> 服务商技能状态重算（扫描旗下所有工程师）→ 写入服务商记录</div>
    <div class="step"><span class="num">9</span> 服务商接单能力重算</div>
  </div>
  <p style="margin-top: 10px;"><strong>共 9 步。</strong>步骤 4 是异步等待（天工无法控制），步骤 8 是全量扫描（大服务商性能风险）。</p>

  <h3>3.4 三个角色看到的状态是否一致？</h3>
  <table>
    <thead><tr><th>状态</th><th>总部管理员看到</th><th>服务商看到</th><th>工程师看到</th><th>由谁维护</th></tr></thead>
    <tbody>
      <tr><td>入驻考试状态</td><td>工程师资料页</td><td>自己资料页</td><td>APP 个人页</td><td>系统自动</td></tr>
      <tr><td>技能考试状态</td><td>工程师技能列表</td><td>工程师管理-查看技能</td><td>服务技能页</td><td>系统自动</td></tr>
      <tr><td style="color:#dc2626;">服务商技能状态</td><td>服务商技能列表</td><td>服务技能页</td><td>不可见</td><td style="color:#dc2626;"><strong>计算后存储</strong></td></tr>
      <tr><td style="color:#dc2626;">接单能力</td><td>派单系统判断</td><td>间接感知</td><td>间接感知</td><td style="color:#dc2626;"><strong>计算后存储</strong></td></tr>
    </tbody>
  </table>
  <div class="callout warn">
    <strong>核心问题</strong>
    服务商技能状态和接单能力是从工程师数据派生出来的，但被设计为"存储值"。一旦存储值与派生源不一致，三个角色看到的就是错误数据，而且<strong>没人能直接发现</strong>——总部看不到不一致，服务商看到的"算出来的结果"不知对错，工程师根本不关心。
  </div>
</div>

<!-- ====== 4. 根因分析 ====== -->
<div class="section">
  <h2>四、根因分析：导致复杂度的 5 个产品决策</h2>

  <h3>根因 1：把"一次性认证"和"周期性认证"塞进同一套流程</h3>
  <table>
    <thead><tr><th>对比维度</th><th>一次性认证（入驻）</th><th>周期性认证（技能）</th></tr></thead>
    <tbody>
      <tr><td>有效期</td><td>永久</td><td>有期限，会过期</td></tr>
      <tr><td>通过后行为</td><td>终态，不可逆</td><td>可被新配置覆盖，可重考</td></tr>
      <tr><td>与接单关系</td><td>全局开关</td><td>按技能粒度</td></tr>
      <tr><td>重考</td><td>不需要</td><td>需要</td></tr>
    </tbody>
  </table>
  <p>两种性质完全不同的考试，却共用考培配置 → 考培记录 → 考试状态这一套流水线。为了兼容，只能用 flags（"是否包含已通过者"、"首次锁定"、"已通过不回溯"）来区分行为。</p>
  <div class="pm-check">这两种考试的"生命周期"真的是一样的吗？如果不是，为什么让它们走同一套流程？</div>

  <h3>根因 2：服务商技能状态被"存储"了而不是"计算"了</h3>
  <p>服务商技能是否具备 = "旗下任一工程师该技能已通过"。这本质上是一个查询结果，但 PRD 把它设计为需要主动写入的字段。</p>
  <p><strong>后果</strong>：每次工程师状态变更都要全量扫描服务商下所有工程师来重算 → 大服务商几十上百人 → 并发时可能写入错误值。</p>
  <div class="pm-check">这个信息是"推导出来的"还是"原生存在的"？如果是推导的，为什么不让它在查询时实时计算？</div>

  <h3>根因 3：全量匹配和增量匹配被设计成了两套逻辑</h3>
  <p>两者本质完全相同——"找到受影响的人 → 生成考培记录 → 更新状态"。但 PRD 描述为不同流程，研发需要维护两套代码。业务规则变更时（如 v1.6 加"关联培训"），两套都要改。</p>
  <div class="pm-check">这两套逻辑的"输出"是不是一样的？如果一样，能否通过统一的抽象来消化输入的差异？</div>

  <h3>根因 4：配置生命周期和数据生命周期混在一起</h3>
  <p>禁用配置 → 删除记录。启用配置 → 重新插入。而且是"选择性删除"——只删未通过的。这导致了"考试中的记录怎么办"、"已通过的保留后还能用于状态判断吗"等一系列边界问题。</p>
  <div class="pm-check">禁用配置的目的是"停止新匹配"还是"作废历史数据"？如果是前者，为什么需要删除数据？</div>

  <h3>根因 5："一条技能 vs 多条考培记录"的聚合规则未明确定义</h3>
  <p>一个工程师的"空调维修"技能可能匹配品牌 A、品牌 B、通用三条考培配置，产生 3 条考培记录。但技能考试状态只有 1 个字段。</p>
  <table>
    <thead><tr><th>可能的聚合规则</th><th>含义</th><th>PRD 是否定义</th></tr></thead>
    <tbody>
      <tr><td>全部通过才算通过</td><td>最悲观</td><td>❌ 未定义</td></tr>
      <tr><td>任一通过就算通过</td><td>最乐观</td><td>❌ 未定义</td></tr>
      <tr><td>按优先级取最高</td><td>需要优先级字段</td><td>❌ 未定义</td></tr>
    </tbody>
  </table>
  <div class="pm-check">当 N 条数据汇总成 1 个结果时，汇总规则是什么？这个规则在 PRD 里明确写了吗？</div>
</div>

<!-- ====== 5. 改善建议 ====== -->
<div class="section">
  <h2>五、改善建议</h2>

  <h3>建议 1（投入产出比最高）：区分"事实"和"看法"</h3>
  <table>
    <thead><tr><th>数据</th><th>类型</th><th>说明</th></tr></thead>
    <tbody>
      <tr><td>考培记录.考试状态</td><td><strong>事实</strong></td><td>培训系统回传结果，唯一真相来源</td></tr>
      <tr><td>工程师技能考试状态</td><td><strong>事实</strong>（聚合）</td><td>由该技能下所有考培记录汇总得出</td></tr>
      <tr><td style="color:#16a34a;">服务商技能状态</td><td style="color:#16a34a;"><strong>看法</strong>（派生）</td><td style="color:#16a34a;">由旗下工程师计算得出，<strong>不独立存储</strong></td></tr>
      <tr><td style="color:#16a34a;">接单能力</td><td style="color:#16a34a;"><strong>看法</strong>（派生）</td><td style="color:#16a34a;">由入驻状态 + 技能状态联合计算，<strong>不独立存储</strong></td></tr>
    </tbody>
  </table>
  <p>研发只需保证"事实"写正确。"看法"在查询时实时计算，天然不会不一致。</p>

  <h3>建议 2：把"一次性认证"和"周期性认证"分开建模</h3>
  <div class="steps">
    <div class="step"><strong>一次性认证（入驻类）</strong></div>
    <div class="step">特点：通过即终态、永不回退、不设有效期</div>
    <div class="step">状态机：待认证 → 认证中 → 已认证（终态）</div>
  </div>
  <div class="steps" style="margin-top:10px;">
    <div class="step"><strong>周期性认证（技能类）</strong></div>
    <div class="step">特点：有有效期、过期需重考、可被新配置覆盖</div>
    <div class="step">状态机：待认证 → 认证中 → 已认证 → 已过期 → 待重考</div>
  </div>
  <p style="margin-top:10px;">两个独立状态机各自闭环。7 条例外规则中至少 3 条（首次锁定、已通过不回溯、关联培训）会被状态机自身行为覆盖。</p>

  <h3>建议 3：统一"匹配"逻辑</h3>
  <p>在 PRD 中用"匹配策略"替代"全量匹配/增量匹配"的二分法：</p>
  <p><strong>匹配策略 = 匹配范围</strong>（全部考员 / 指定考员 / 增量考员）<strong>+ 匹配条件</strong>（品牌/品类/服务类型/已有认证状态）<strong>+ 冲突处理</strong></p>

  <h3>建议 4：配置开关和数据增删解耦</h3>
  <p>禁用配置时不删记录，改为标记 <code>关联已失效</code>。重新启用时恢复标记即可，无需重新匹配。</p>

  <h3>建议 5：补上 PRD 中缺失的关键定义</h3>
  <table>
    <thead><tr><th>缺失项</th><th>建议定义</th></tr></thead>
    <tbody>
      <tr><td>一条技能多条考培的汇总规则</td><td>乐观汇总：任一记录通过即技能通过（与"服务商并集"语义一致）</td></tr>
      <tr><td>入驻 × 技能联合判断</td><td>真值表：入驻已通过 AND 对应技能已通过 → 该技能可接单</td></tr>
      <tr><td>配置禁用的语义</td><td>只停止新匹配，不影响已有记录，已有结果仍可用于状态判断</td></tr>
      <tr><td>服务商"无工程师"的空集语义</td><td>"不适用（N/A）"，不是"未通过"，派单时该技能不可选</td></tr>
    </tbody>
  </table>
</div>

<!-- ====== 6. PM 复盘 ====== -->
<div class="section">
  <h2>六、产品经理复盘：做对了什么，可以做更好什么</h2>

  <div class="summary-grid">
    <div class="summary-card" style="border-left: 3px solid #16a34a;">
      <h4>✅ 可视化做得好</h4>
      <p>业务流程图、流程简图、UI 原型图、接口时序图——四层可视化，逻辑可追踪</p>
    </div>
    <div class="summary-card" style="border-left: 3px solid #16a34a;">
      <h4>✅ 角色视角完整</h4>
      <p>总部、服务商、工程师三个端的交互说明都有覆盖</p>
    </div>
    <div class="summary-card" style="border-left: 3px solid #16a34a;">
      <h4>✅ 功能清单清晰</h4>
      <p>每项功能标注优先级（P0/P1），迭代节奏明确</p>
    </div>
    <div class="summary-card" style="border-left: 3px solid #16a34a;">
      <h4>✅ 交互说明详细</h4>
      <p>每个 UI 元素的取值来源、展示条件、操作反馈都有描述</p>
    </div>
    <div class="summary-card" style="border-left: 3px solid #f59e0b;">
      <h4>⚠️ 规则散落在各图中</h4>
      <p>14 条规则分布在 N 张图里。建议增加一页<strong>"业务规则汇总表"</strong></p>
    </div>
    <div class="summary-card" style="border-left: 3px solid #f59e0b;">
      <h4>⚠️ 异常场景覆盖不足</h4>
      <p>并发/边界场景未提及。建议增加<strong>"异常场景处理"</strong>章节</p>
    </div>
    <div class="summary-card" style="border-left: 3px solid #f59e0b;">
      <h4>⚠️ 变更说明不够自包含</h4>
      <p>v1.6 描述需对照 v1.4 才能看出变化。建议增加<strong>"变更摘要"</strong>页</p>
    </div>
    <div class="summary-card" style="border-left: 3px solid #f59e0b;">
      <h4>⚠️ 决策理由未记录</h4>
      <p>"为什么首次锁定"的理由未写入 PRD。建议增加<strong>"设计决策记录"</strong></p>
    </div>
  </div>
</div>

<!-- ====== 7. 总结 ====== -->
<div class="section">
  <h2>七、总结</h2>
  <table>
    <thead><tr><th>维度</th><th>评价</th></tr></thead>
    <tbody>
      <tr>
        <td>业务逻辑本身</td>
        <td>确实复杂，但不是"不合理的复杂"——考试认证对接派单权限是有真实业务价值的场景</td>
      </tr>
      <tr>
        <td>PRD 质量</td>
        <td>交互层面做得好，但<strong>规则层面的抽象不够</strong>。大量规则以"描述"而非"模型"形式存在</td>
      </tr>
      <tr>
        <td>复杂度来源</td>
        <td>约 40% 来自业务本身的复杂度，<strong>约 60% 来自模型设计层面可以避免的复杂度</strong>（派生状态存储、一次性/周期性混用、全增量分家）</td>
      </tr>
      <tr>
        <td style="color:#2563eb;font-weight:700;">最值得做的事</td>
        <td style="color:#2563eb;">把派生状态从"存储"改为"计算"——不需改业务逻辑、只改技术实现方式，就能显著降低维护复杂度并消除数据不一致风险</td>
      </tr>
      <tr>
        <td>如果只能给一个建议</td>
        <td>下一版 PRD 增加一张<strong>状态流转全景图</strong>——把入驻考试状态、技能考试状态、服务商状态、接单能力四个维度的流转规则画在一张图上，标注每条流转的触发条件和例外规则。这张图会让产品、研发、测试对"系统在干什么"有一致的理解</td>
      </tr>
    </tbody>
  </table>
</div>

</div>
</body>
</html>`;

const outPath = 'C:/Users/10043/Desktop/PM-project-practice/天工考培认证模块-复杂度分析报告.html';
fs.writeFileSync(outPath, html, 'utf8');
console.log(`✅ 报告已生成: ${outPath}`);
console.log(`   文件大小: ${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)} KB`);
