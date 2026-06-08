const fs = require('fs');
const path = require('path');

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>天工智能派单 - 原型</title>
<style>
:root {
  --primary: #1890FF;
  --primary-light: #E6F7FF;
  --success: #52C41A;
  --success-bg: #F6FFED;
  --warning: #FAAD14;
  --warning-bg: #FFFBE6;
  --error: #FF4D4F;
  --error-bg: #FFF2F0;
  --bg: #F0F2F5;
  --card-bg: #FFFFFF;
  --text: #262626;
  --text-secondary: #595959;
  --text-hint: #8C8C8C;
  --border: #E8E8E8;
  --radius: 6px;
  --shadow: 0 2px 8px rgba(0,0,0,.08);
  --sidebar-w: 220px;
  --topbar-h: 48px;
  --tab-h: 40px;
  --font: -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
}
* { box-sizing:border-box; margin:0; padding:0; }
body { font-family:var(--font); background:var(--bg); color:var(--text); font-size:14px; line-height:1.6; overflow:hidden; height:100vh; }

/* ===== TOP BAR ===== */
.topbar {
  height:var(--topbar-h); background:#001529; color:#fff; display:flex; align-items:center;
  padding:0 16px; position:fixed; top:0; left:0; right:0; z-index:100;
}
.topbar-logo { font-size:18px; font-weight:700; margin-right:24px; white-space:nowrap; }
.topbar-logo span { color:var(--primary); }
.topbar-tabs { display:flex; flex:1; overflow-x:auto; gap:2px; }
.topbar-tab {
  padding:6px 16px; border-radius:4px 4px 0 0; cursor:pointer; font-size:13px;
  white-space:nowrap; background:rgba(255,255,255,.08); color:rgba(255,255,255,.7);
  display:flex; align-items:center; gap:6px; transition:.2s;
}
.topbar-tab.active { background:var(--card-bg); color:var(--text); font-weight:500; }
.topbar-tab .close { font-size:10px; opacity:.4; margin-left:2px; }
.topbar-tab .close:hover { opacity:1; color:var(--error); }
.topbar-user { display:flex; align-items:center; gap:8px; margin-left:16px; font-size:13px; }
.topbar-user .avatar { width:28px; height:28px; border-radius:50%; background:var(--primary); display:flex; align-items:center; justify-content:center; font-size:12px; }

/* ===== SIDEBAR ===== */
.sidebar {
  position:fixed; top:var(--topbar-h); left:0; bottom:0; width:var(--sidebar-w);
  background:#001529; color:rgba(255,255,255,.65); overflow-y:auto; z-index:99;
}
.sidebar-menu { padding:8px 0; }
.sidebar-item { padding:10px 24px; cursor:pointer; display:flex; align-items:center; gap:10px; font-size:14px; transition:.2s; white-space:nowrap; }
.sidebar-item:hover { color:#fff; background:rgba(255,255,255,.08); }
.sidebar-item.active { color:#fff; background:var(--primary); }
.sidebar-item .icon { font-size:16px; width:20px; text-align:center; }
.sidebar-item .arrow { margin-left:auto; font-size:12px; transition:.2s; }
.sidebar-item.expanded .arrow { transform:rotate(90deg); }
.sidebar-group { overflow:hidden; max-height:0; transition:max-height .3s; }
.sidebar-group.open { max-height:600px; }
.sidebar-group .sidebar-item { padding-left:48px; font-size:13px; }
.sidebar-divider { height:1px; background:rgba(255,255,255,.1); margin:8px 16px; }

/* ===== MAIN CONTENT ===== */
.main {
  margin-left:var(--sidebar-w); margin-top:var(--topbar-h); height:calc(100vh - var(--topbar-h));
  overflow-y:auto; padding:0;
}
.page { display:none; }
.page.active { display:block; }

/* ===== BREADCRUMB ===== */
.breadcrumb { padding:12px 24px; font-size:13px; color:var(--text-hint); background:#fff; border-bottom:1px solid var(--border); }
.breadcrumb span { color:var(--text); }

/* ===== CONTENT AREA ===== */
.content { padding:16px 24px; }
.content-card { background:var(--card-bg); border-radius:var(--radius); box-shadow:var(--shadow); padding:20px; margin-bottom:16px; }

/* ===== STATS ===== */
.stats-row { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:12px; margin-bottom:16px; }
.stat-card { background:var(--card-bg); border-radius:var(--radius); padding:16px 20px; box-shadow:var(--shadow); }
.stat-card .stat-num { font-size:28px; font-weight:700; }
.stat-card .stat-label { font-size:13px; color:var(--text-hint); margin-top:4px; }
.stat-card.blue .stat-num { color:var(--primary); }
.stat-card.red .stat-num { color:var(--error); }
.stat-card.green .stat-num { color:var(--success); }
.stat-card.orange .stat-num { color:var(--warning); }

/* ===== STATUS TABS ===== */
.status-tabs { display:flex; flex-wrap:wrap; gap:0; border-bottom:2px solid var(--border); margin-bottom:16px; }
.status-tab { padding:8px 16px; cursor:pointer; font-size:13px; border-bottom:2px solid transparent; margin-bottom:-2px; transition:.2s; white-space:nowrap; }
.status-tab:hover { color:var(--primary); }
.status-tab.active { color:var(--primary); border-bottom-color:var(--primary); font-weight:600; }
.status-tab .count { font-size:12px; margin-left:4px; color:var(--text-hint); }
.status-tab.active .count { color:var(--primary); }

/* ===== FILTER BAR ===== */
.filter-bar { display:flex; flex-wrap:wrap; gap:12px; align-items:center; margin-bottom:16px; padding:12px 16px; background:#fafafa; border-radius:var(--radius); }
.filter-bar label { font-size:13px; color:var(--text-secondary); white-space:nowrap; }
.filter-bar select, .filter-bar input { padding:6px 10px; border:1px solid var(--border); border-radius:4px; font-size:13px; outline:none; }
.filter-bar select:focus, .filter-bar input:focus { border-color:var(--primary); box-shadow:0 0 0 2px var(--primary-light); }

/* ===== BUTTONS ===== */
.btn { padding:6px 16px; border-radius:4px; font-size:13px; cursor:pointer; border:1px solid transparent; transition:.2s; display:inline-flex; align-items:center; gap:6px; white-space:nowrap; }
.btn-primary { background:var(--primary); color:#fff; border-color:var(--primary); }
.btn-primary:hover { background:#40A9FF; }
.btn-default { background:#fff; color:var(--text); border-color:var(--border); }
.btn-default:hover { color:var(--primary); border-color:var(--primary); }
.btn-text { background:transparent; border:none; color:var(--primary); padding:4px 8px; }
.btn-text:hover { color:#40A9FF; }
.btn-danger-text { background:transparent; border:none; color:var(--error); padding:4px 8px; }
.btn-sm { padding:2px 10px; font-size:12px; }
.btn-group { display:flex; gap:8px; }

/* ===== TABLE ===== */
.table-wrap { overflow-x:auto; }
table { width:100%; border-collapse:collapse; font-size:13px; }
th { background:#fafafa; font-weight:600; padding:10px 12px; border:1px solid var(--border); text-align:left; white-space:nowrap; }
td { padding:10px 12px; border:1px solid var(--border); }
tr:hover td { background:#f5f8ff; }
.text-right { text-align:right; }
.text-center { text-align:center; }

/* ===== TAGS ===== */
.tag { display:inline-block; padding:2px 10px; border-radius:10px; font-size:12px; }
.tag-blue { background:var(--primary-light); color:var(--primary); }
.tag-green { background:var(--success-bg); color:var(--success); }
.tag-orange { background:var(--warning-bg); color:#D48806; }
.tag-red { background:var(--error-bg); color:var(--error); }
.tag-gray { background:#f5f5f5; color:var(--text-hint); }

/* ===== PAGINATION ===== */
.pagination { display:flex; align-items:center; justify-content:space-between; margin-top:16px; font-size:13px; }
.pagination-info { color:var(--text-hint); }
.pagination-btns { display:flex; gap:4px; }
.pagination-btns button { width:32px; height:32px; border:1px solid var(--border); background:#fff; border-radius:4px; cursor:pointer; font-size:13px; }
.pagination-btns button.active { background:var(--primary); color:#fff; border-color:var(--primary); }
.pagination-btns button:hover:not(.active) { border-color:var(--primary); color:var(--primary); }

/* ===== MODAL ===== */
.modal-overlay { display:none; position:fixed; top:0;left:0;right:0;bottom:0; background:rgba(0,0,0,.45); z-index:1000; justify-content:center; align-items:center; }
.modal-overlay.show { display:flex; }
.modal { background:#fff; border-radius:8px; box-shadow:0 4px 24px rgba(0,0,0,.15); width:800px; max-width:95vw; max-height:85vh; display:flex; flex-direction:column; animation:modalIn .2s ease; }
@keyframes modalIn { from{opacity:0;transform:translateY(-10px);} to{opacity:1;transform:translateY(0);} }
.modal-header { padding:16px 24px; border-bottom:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; }
.modal-header h3 { font-size:16px; }
.modal-close { width:28px;height:28px;border:none;background:transparent;cursor:pointer;font-size:18px;color:var(--text-hint);border-radius:4px; }
.modal-close:hover { background:#f5f5f5;color:var(--text); }
.modal-body { padding:20px 24px; overflow-y:auto; flex:1; }
.modal-footer { padding:12px 24px; border-top:1px solid var(--border); display:flex; justify-content:flex-end; gap:8px; }

/* ===== TABS (in-page) ===== */
.page-tabs { display:flex; gap:0; border-bottom:1px solid var(--border); margin-bottom:20px; }
.page-tab { padding:10px 20px; cursor:pointer; font-size:14px; border-bottom:2px solid transparent; margin-bottom:-1px; transition:.2s; color:var(--text-hint); }
.page-tab:hover { color:var(--primary); }
.page-tab.active { color:var(--primary); border-bottom-color:var(--primary); font-weight:600; }

/* ===== RECOMMEND CARDS ===== */
.recommend-cards { display:grid; gap:12px; }
.reco-card { border:2px solid var(--border); border-radius:8px; padding:16px; transition:.2s; cursor:pointer; }
.reco-card:hover { border-color:var(--primary); box-shadow:0 0 0 2px var(--primary-light); }
.reco-card.top { border-color:var(--primary); background:var(--primary-light); }
.reco-card .reco-rank { font-size:24px; margin-right:8px; }
.reco-card .reco-header { display:flex; align-items:center; margin-bottom:12px; }
.reco-card .reco-name { font-size:16px; font-weight:600; }
.reco-card .reco-sp { font-size:13px; color:var(--text-hint); margin-left:8px; }
.reco-card .reco-score { margin-left:auto; font-size:24px; font-weight:700; color:var(--primary); }
.reco-card .reco-dims { display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-bottom:12px; }
.reco-card .reco-dim { text-align:center; }
.reco-card .reco-dim .dim-icon { font-size:18px; }
.reco-card .reco-dim .dim-name { font-size:12px; color:var(--text-hint); }
.reco-card .reco-dim .dim-score { font-size:16px; font-weight:600; }
.reco-card .reco-dim .dim-max { font-size:12px; color:var(--text-hint); }
.reco-card .reco-meta { font-size:13px; color:var(--text-secondary); display:flex; gap:16px; }
.reco-card .btn-assign { margin-left:auto; }

/* ===== SLIDER ===== */
.slider-group { display:flex; align-items:center; gap:12px; margin-bottom:12px; }
.slider-group label { width:120px; font-size:13px; text-align:right; flex-shrink:0; }
.slider-group input[type=range] { flex:1; accent-color:var(--primary); }
.slider-group .slider-val { width:50px; text-align:center; font-weight:600; font-size:14px; }

/* ===== COLLAPSE ===== */
.collapse-header { padding:10px 16px; background:#fafafa; border-radius:var(--radius); cursor:pointer; display:flex; align-items:center; gap:8px; margin:12px 0; user-select:none; }
.collapse-header:hover { background:#f0f0f0; }
.collapse-body { display:none; padding:0 16px; }
.collapse-body.open { display:block; }

/* ===== TOAST ===== */
.toast { position:fixed; top:60px; left:50%; transform:translateX(-50%); background:#fff; padding:10px 24px; border-radius:6px; box-shadow:0 4px 16px rgba(0,0,0,.15); z-index:2000; display:none; align-items:center; gap:8px; font-size:14px; animation:toastIn .3s ease; }
.toast.show { display:flex; }
.toast.success { border-left:4px solid var(--success); }
.toast.error { border-left:4px solid var(--error); }
.toast.warning { border-left:4px solid var(--warning); }
@keyframes toastIn { from{opacity:0;transform:translateX(-50%) translateY(-10px);} to{opacity:1;transform:translateX(-50%) translateY(0);} }

/* ===== STRATEGY PAGE ===== */
.strategy-grid { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
.strategy-left, .strategy-right { display:flex; flex-direction:column; gap:16px; }
.total-weight { font-size:24px; font-weight:700; text-align:center; padding:12px; border-radius:8px; background:#fafafa; }
.total-weight.ok { color:var(--success); }
.total-weight.err { color:var(--error); }

/* ===== DASHBOARD ===== */
.metric-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:12px; }
.metric-card { background:var(--card-bg); border-radius:var(--radius); padding:20px; box-shadow:var(--shadow); }
.metric-card .metric-title { font-size:13px; color:var(--text-hint); margin-bottom:8px; }
.metric-card .metric-value { font-size:32px; font-weight:700; }
.metric-card .metric-change { font-size:13px; margin-top:4px; }
.metric-card .metric-change.up { color:var(--success); }
.metric-card .metric-change.down { color:var(--error); }

/* Progress bar */
.progress-bar { height:8px; background:#f0f0f0; border-radius:4px; overflow:hidden; margin:8px 0; }
.progress-bar .progress-fill { height:100%; border-radius:4px; transition:width .5s; }
.progress-fill.blue { background:var(--primary); }
.progress-fill.green { background:var(--success); }
.progress-fill.orange { background:var(--warning); }
.progress-fill.red { background:var(--error); }

/* responsive */
@media (max-width:768px) {
  .sidebar { width:60px; }
  .sidebar-item span { display:none; }
  .sidebar-item .arrow { display:none; }
  .main { margin-left:60px; }
  .strategy-grid { grid-template-columns:1fr; }
  .reco-card .reco-dims { grid-template-columns:repeat(2,1fr); }
}
</style>
</head>
<body>

<!-- ===== TOAST ===== -->
<div class="toast" id="toast"></div>

<!-- ===== TOP BAR ===== -->
<div class="topbar">
  <div class="topbar-logo">🏠 <span>壹住智能</span> SMART</div>
  <div class="topbar-tabs" id="topbarTabs">
    <div class="topbar-tab active" data-page="pending">服务单<span class="close">×</span></div>
    <div class="topbar-tab" data-page="strategy">智能派单策略<span class="close">×</span></div>
    <div class="topbar-tab" data-page="dashboard">派单效率看板<span class="close">×</span></div>
  </div>
  <div class="topbar-user">
    <div class="avatar">A</div>
    <span>admin</span>
  </div>
</div>

<!-- ===== SIDEBAR ===== -->
<div class="sidebar">
  <div class="sidebar-menu">
    <div class="sidebar-item"><span class="icon">🔧</span><span>智能调试</span><span class="arrow">▶</span></div>
    <div class="sidebar-item active expanded">
      <span class="icon">📋</span><span>履约交付</span><span class="arrow">▶</span>
    </div>
    <div class="sidebar-group open">
      <div class="sidebar-item"><span>业务单管理</span></div>
      <div class="sidebar-item"><span>业务单</span></div>
      <div class="sidebar-item active"><span>服务单管理</span></div>
      <div class="sidebar-item"><span>服务单</span></div>
      <div class="sidebar-item" style="background:rgba(24,144,255,.3)"><span>待指派</span></div>
      <div class="sidebar-item"><span>任务模版</span></div>
      <div class="sidebar-item"><span>移交</span></div>
    </div>
    <div class="sidebar-item"><span class="icon">💰</span><span>财务账单</span><span class="arrow">▶</span></div>
    <div class="sidebar-item expanded">
      <span class="icon">⚡</span><span>服务力</span><span class="arrow">▶</span>
    </div>
    <div class="sidebar-group open">
      <div class="sidebar-item"><span>服务商注册</span></div>
      <div class="sidebar-item"><span>服务商审核</span></div>
      <div class="sidebar-item"><span>服务商管理</span></div>
      <div class="sidebar-item"><span>工程师注册</span></div>
      <div class="sidebar-item"><span>工程师审核</span></div>
      <div class="sidebar-item"><span>工程师管理</span></div>
      <div class="sidebar-item"><span>考培管理</span></div>
    </div>
    <div class="sidebar-item"><span class="icon">🏢</span><span>品牌方</span><span class="arrow">▶</span></div>
    <div class="sidebar-item"><span class="icon">📁</span><span>基础资料</span><span class="arrow">▶</span></div>
    <div class="sidebar-item"><span class="icon">👥</span><span>用户运营</span></div>
    <div class="sidebar-item"><span class="icon">⚙️</span><span>系统设置</span><span class="arrow">▶</span></div>
    <div class="sidebar-item"><span class="icon">📊</span><span>监控报表</span><span class="arrow">▶</span></div>
  </div>
</div>

<!-- ===== MAIN CONTENT ===== -->
<div class="main">

<!-- ============== PAGE 1: 待指派列表 ============== -->
<div class="page active" id="page-pending">
  <div class="breadcrumb">履约交付 / <span>待指派</span></div>
  <div class="content">

    <!-- Stats -->
    <div class="stats-row">
      <div class="stat-card red"><div class="stat-num">4,161</div><div class="stat-label">待指派服务单</div></div>
      <div class="stat-card blue"><div class="stat-num">1,247</div><div class="stat-label">今日自动指派 ✅</div></div>
      <div class="stat-card orange"><div class="stat-num">312</div><div class="stat-label">待人工确认 🧑</div></div>
      <div class="stat-card green"><div class="stat-num">87.3%</div><div class="stat-label">自动派单率</div></div>
    </div>

    <!-- Status Tabs -->
    <div class="content-card">
      <div class="status-tabs">
        <div class="status-tab"><span>全部</span><span class="count">9,414</span></div>
        <div class="status-tab active"><span>待指派</span><span class="count">4,161</span></div>
        <div class="status-tab"><span>待接单</span><span class="count">572</span></div>
        <div class="status-tab"><span>待预约</span><span class="count">266</span></div>
        <div class="status-tab"><span>待上门</span><span class="count">67</span></div>
        <div class="status-tab"><span>处理中</span><span class="count">1</span></div>
        <div class="status-tab"><span>待完工</span><span class="count">858</span></div>
        <div class="status-tab"><span>待回访</span><span class="count">603</span></div>
        <div class="status-tab"><span>已关闭</span><span class="count">1,951</span></div>
        <div class="status-tab"><span>已取消</span><span class="count">883</span></div>
      </div>

      <!-- Filter Bar -->
      <div class="filter-bar">
        <label>建单来源</label>
        <select><option>全部</option><option>天选建单</option><option>天工建单</option></select>
        <label>派单模式</label>
        <select id="filterMode">
          <option value="all">全部</option>
          <option value="auto">🤖 自动指派</option>
          <option value="semi">🧑 半自动推荐</option>
          <option value="manual">👤 手动指派</option>
          <option value="failed">❌ 匹配失败</option>
        </select>
        <label>品牌方</label>
        <select><option>全部</option><option>壹住智能总部1号店</option><option>毛尖小店</option></select>
        <label>创建日期</label>
        <input type="date" value="2025-12-26"> ~ <input type="date" value="2025-12-26">
        <button class="btn btn-default" onclick="showToast('已重置筛选条件','')">重置</button>
        <button class="btn btn-primary" onclick="batchAutoDispatch()">⚡ 批量自动派单</button>
      </div>

      <!-- Table -->
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th style="width:40px"><input type="checkbox" id="selectAll"></th>
              <th>服务单号</th>
              <th>状态</th>
              <th>服务产品名称</th>
              <th>服务类型</th>
              <th>品牌方</th>
              <th>应完工</th>
              <th>客户地址</th>
              <th>派单模式</th>
              <th>匹配分数</th>
              <th>推荐工程师</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><input type="checkbox" class="row-check"></td>
              <td><a href="#" style="color:var(--primary)">GD20251226000001</a></td>
              <td><span class="tag tag-orange">待指派</span></td>
              <td>安装调试 智能扫地机</td>
              <td>安装调试类</td>
              <td>壹住智能总部1号店</td>
              <td class="text-center">2</td>
              <td>广东省佛山市顺德区北滘镇美的总部</td>
              <td><span class="tag tag-blue">🤖 自动</span></td>
              <td><div class="progress-bar" style="width:80px;display:inline-block;vertical-align:middle;margin-right:4px"><div class="progress-fill green" style="width:88%"></div></div>88</td>
              <td>海绵宝宝</td>
              <td>
                <button class="btn btn-text btn-sm" onclick="openAssignModal('GD20251226000001')">👤 指派</button>
                <button class="btn btn-text btn-sm">👁 查看</button>
              </td>
            </tr>
            <tr>
              <td><input type="checkbox" class="row-check"></td>
              <td><a href="#" style="color:var(--primary)">GD20251226000002</a></td>
              <td><span class="tag tag-orange">待指派</span></td>
              <td>安装调试 智能窗帘（品牌：奥科）</td>
              <td>安装调试类</td>
              <td>壹住智能总部1号店</td>
              <td class="text-center">2</td>
              <td>广东省佛山市顺德区北滘镇怡和路88号</td>
              <td><span class="tag tag-blue">🤖 自动</span></td>
              <td><div class="progress-bar" style="width:80px;display:inline-block;vertical-align:middle;margin-right:4px"><div class="progress-fill green" style="width:92%"></div></div>92</td>
              <td>派大星</td>
              <td>
                <button class="btn btn-text btn-sm" onclick="openAssignModal('GD20251226000002')">👤 指派</button>
                <button class="btn btn-text btn-sm">👁 查看</button>
              </td>
            </tr>
            <tr>
              <td><input type="checkbox" class="row-check"></td>
              <td><a href="#" style="color:var(--primary)">GD20251226000003</a></td>
              <td><span class="tag tag-orange">待指派</span></td>
              <td>调试 智能家居设备</td>
              <td>调试类</td>
              <td>壹住智能总部1号店</td>
              <td class="text-center">1</td>
              <td>北京市东城区东华门街道</td>
              <td><span class="tag tag-orange">🧑 推荐</span></td>
              <td><div class="progress-bar" style="width:80px;display:inline-block;vertical-align:middle;margin-right:4px"><div class="progress-fill orange" style="width:65%"></div></div>65</td>
              <td>—</td>
              <td>
                <button class="btn btn-text btn-sm" onclick="openAssignModal('GD20251226000003')">👤 指派</button>
                <button class="btn btn-text btn-sm">👁 查看</button>
                <button class="btn btn-text btn-sm" onclick="showToast('已重新匹配','success')">🔄 重新匹配</button>
              </td>
            </tr>
            <tr style="background:#FFF2F0">
              <td><input type="checkbox" class="row-check"></td>
              <td><a href="#" style="color:var(--primary)">GD20251226000004</a></td>
              <td><span class="tag tag-orange">待指派</span></td>
              <td>安装 智能马桶（品牌：TOTO）</td>
              <td>安装类</td>
              <td>毛尖小店</td>
              <td class="text-center">1</td>
              <td>上海市浦东新区陆家嘴</td>
              <td><span class="tag tag-red">❌ 匹配失败</span></td>
              <td>—</td>
              <td>—</td>
              <td>
                <button class="btn btn-primary btn-sm" onclick="openAssignModal('GD20251226000004')">🚨 人工处理</button>
                <button class="btn btn-text btn-sm">👁 查看</button>
              </td>
            </tr>
            <tr>
              <td><input type="checkbox" class="row-check"></td>
              <td><a href="#" style="color:var(--primary)">GD20251226000005</a></td>
              <td><span class="tag tag-orange">待指派</span></td>
              <td>安装调试 智能灯</td>
              <td>安装调试类</td>
              <td>壹住智能总部1号店</td>
              <td class="text-center">12</td>
              <td>广东省佛山市顺德区北滘镇诚德路1号</td>
              <td><span class="tag tag-blue">🤖 自动</span></td>
              <td><div class="progress-bar" style="width:80px;display:inline-block;vertical-align:middle;margin-right:4px"><div class="progress-fill green" style="width:85%"></div></div>85</td>
              <td>海绵宝宝</td>
              <td>
                <button class="btn btn-text btn-sm" onclick="openAssignModal('GD20251226000005')">👤 指派</button>
                <button class="btn btn-text btn-sm">👁 查看</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="pagination">
        <div class="pagination-info">今日新增服务工单: <strong>0</strong> &nbsp;|&nbsp; 累计新增服务工单: <strong>9,417</strong> &nbsp;|&nbsp; 共 <strong>429</strong> 页 · <strong>4,285</strong> 条数据</div>
        <div class="pagination-btns">
          <button>&lt;</button>
          <button class="active">1</button>
          <button>2</button>
          <button>3</button>
          <button>…</button>
          <button>429</button>
          <button>&gt;</button>
          <select style="margin-left:8px;padding:4px 8px;border:1px solid var(--border);border-radius:4px"><option>10条/页</option></select>
          <span style="margin-left:8px;font-size:13px">跳至 <input style="width:50px;padding:4px;border:1px solid var(--border);border-radius:4px;text-align:center"> 页</span>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- ============== PAGE 2: 派单策略配置台 ============== -->
<div class="page" id="page-strategy">
  <div class="breadcrumb">履约交付 / 派单设置 / <span>智能派单策略</span></div>
  <div class="content">
    <div class="strategy-grid">
      <!-- Left: Strategy Config -->
      <div class="strategy-left">
        <div class="content-card">
          <h3 style="margin-bottom:16px">📐 派单策略配置</h3>

          <div class="filter-bar" style="margin-bottom:20px">
            <label>策略名称</label>
            <input type="text" value="默认策略" style="width:150px">
            <label>派单模式</label>
            <select id="strategyMode" onchange="updateStrategyPreview()">
              <option value="semi">半自动推荐</option>
              <option value="auto">全自动派单</option>
              <option value="off">关闭</option>
            </select>
            <label>适用来源</label>
            <select>
              <option>全部</option>
              <option>仅天选建单</option>
              <option>仅天工建单</option>
            </select>
          </div>

          <h4 style="margin-bottom:12px">匹配维度权重</h4>
          <div class="slider-group">
            <label>🔧 技能匹配</label>
            <input type="range" min="0" max="100" value="30" id="wSkill" oninput="updateWeights()">
            <span class="slider-val" id="vSkill">30</span>
          </div>
          <div class="slider-group">
            <label>📍 距离远近</label>
            <input type="range" min="0" max="100" value="25" id="wDist" oninput="updateWeights()">
            <span class="slider-val" id="vDist">25</span>
          </div>
          <div class="slider-group">
            <label>⚖️ 负载均衡</label>
            <input type="range" min="0" max="100" value="25" id="wLoad" oninput="updateWeights()">
            <span class="slider-val" id="vLoad">25</span>
          </div>
          <div class="slider-group">
            <label>💰 成本预估</label>
            <input type="range" min="0" max="100" value="20" id="wCost" oninput="updateWeights()">
            <span class="slider-val" id="vCost">20</span>
          </div>

          <div class="total-weight ok" id="totalWeight">100</div>

          <div class="filter-bar" style="margin-top:16px">
            <label>自动指派最低阈值</label>
            <input type="number" value="70" min="0" max="100" style="width:80px">
            <span style="color:var(--text-hint);font-size:12px">分数 ≥ 阈值时自动指派</span>
          </div>

          <div class="filter-bar">
            <label>启用跨区派单</label>
            <select id="crossRegion">
              <option value="on">开启</option>
              <option value="off">关闭</option>
            </select>
          </div>

          <div class="btn-group" style="margin-top:16px">
            <button class="btn btn-primary" onclick="showToast('策略配置保存成功','success')">💾 保存策略</button>
            <button class="btn btn-default" onclick="showToast('已恢复至上次保存的配置','')">🔄 重置</button>
            <button class="btn btn-default" onclick="openPreviewModal()">🔍 预览测试</button>
          </div>
        </div>
      </div>

      <!-- Right: Preview & Explanation -->
      <div class="strategy-right">
        <div class="content-card">
          <h3 style="margin-bottom:12px">📊 策略效果预览</h3>
          <p style="color:var(--text-hint);font-size:13px;margin-bottom:16px">基于最近 100 单模拟匹配效果</p>

          <div class="metric-grid" style="grid-template-columns:1fr 1fr">
            <div class="metric-card">
              <div class="metric-title">预估自动派单率</div>
              <div class="metric-value" style="color:var(--primary)">84%</div>
              <div class="progress-bar"><div class="progress-fill blue" style="width:84%"></div></div>
            </div>
            <div class="metric-card">
              <div class="metric-title">预估匹配成功率</div>
              <div class="metric-value" style="color:var(--success)">97%</div>
              <div class="progress-bar"><div class="progress-fill green" style="width:97%"></div></div>
            </div>
            <div class="metric-card">
              <div class="metric-title">预估降级匹配率</div>
              <div class="metric-value" style="color:var(--warning)">8%</div>
              <div class="progress-bar"><div class="progress-fill orange" style="width:8%"></div></div>
            </div>
            <div class="metric-card">
              <div class="metric-title">平均匹配耗时</div>
              <div class="metric-value" style="font-size:24px">1.2<span style="font-size:14px">秒</span></div>
              <div class="metric-change up" style="font-size:12px">vs 手动30-45分钟</div>
            </div>
          </div>
        </div>

        <div class="content-card">
          <h3 style="margin-bottom:12px">📋 过滤规则说明</h3>
          <div style="font-size:13px;color:var(--text-secondary);line-height:2">
            <div>✅ <strong>入驻考试</strong> — 必须「已通过」</div>
            <div>✅ <strong>审核状态</strong> — 必须「已通过」</div>
            <div>✅ <strong>接单状态</strong> — 必须「允许」</div>
            <div>✅ <strong>账号状态</strong> — 必须「启用」</div>
            <div>✅ <strong>技能匹配</strong> — 品牌+品类+服务类型 三者全匹配</div>
            <div id="crossRule">✅ <strong>区域匹配</strong> — 服务区域必须覆盖客户区县</div>
            <div style="margin-top:8px;color:var(--text-hint)">💡 匹配失败时自动触发<strong>三级降级</strong>：跨区→放宽品牌→降低技能匹配度</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- ============== PAGE 3: 派单效率看板 ============== -->
<div class="page" id="page-dashboard">
  <div class="breadcrumb">监控报表 / 监控台 / <span>派单效率看板</span></div>
  <div class="content">

    <!-- KPI Cards -->
    <div class="metric-grid" style="margin-bottom:16px">
      <div class="metric-card">
        <div class="metric-title">🤖 自动派单率</div>
        <div class="metric-value">87.3%</div>
        <div class="metric-change up">↑ 12.5% 较上周</div>
        <div class="progress-bar" style="margin-top:8px"><div class="progress-fill blue" style="width:87%"></div></div>
      </div>
      <div class="metric-card">
        <div class="metric-title">✅ 匹配成功率</div>
        <div class="metric-value" style="color:var(--success)">96.8%</div>
        <div class="metric-change up">↑ 3.2% 较上周</div>
        <div class="progress-bar" style="margin-top:8px"><div class="progress-fill green" style="width:97%"></div></div>
      </div>
      <div class="metric-card">
        <div class="metric-title">🔄 二次转派率</div>
        <div class="metric-value" style="color:var(--warning)">2.1%</div>
        <div class="metric-change down">↓ 5.8% 较上周</div>
        <div class="progress-bar" style="margin-top:8px"><div class="progress-fill orange" style="width:2%"></div></div>
      </div>
      <div class="metric-card">
        <div class="metric-title">⚡ 平均匹配耗时</div>
        <div class="metric-value">1.3<span style="font-size:16px"> 秒</span></div>
        <div class="metric-change up" style="color:var(--text-hint)">目标: &lt;2秒</div>
        <div class="progress-bar" style="margin-top:8px"><div class="progress-fill green" style="width:65%"></div></div>
      </div>
      <div class="metric-card">
        <div class="metric-title">⚠️ 降级匹配率</div>
        <div class="metric-value" style="color:var(--error)">7.4%</div>
        <div class="metric-change down">↓ 2.1% 较上周</div>
        <div class="progress-bar" style="margin-top:8px"><div class="progress-fill orange" style="width:7%"></div></div>
      </div>
      <div class="metric-card">
        <div class="metric-title">🗺️ 跨区派单占比</div>
        <div class="metric-value">12.3%</div>
        <div class="metric-change down">↓ 1.5% 较上周</div>
        <div class="progress-bar" style="margin-top:8px"><div class="progress-fill blue" style="width:12%"></div></div>
      </div>
    </div>

    <!-- Detail Table -->
    <div class="content-card">
      <h3 style="margin-bottom:12px">📋 今日派单明细</h3>
      <div class="filter-bar">
        <label>日期</label>
        <input type="date" value="2025-12-26">
        <label>派单模式</label>
        <select><option>全部</option><option>自动</option><option>半自动</option><option>手动</option></select>
        <label>结果</label>
        <select><option>全部</option><option>成功</option><option>降级</option><option>失败</option></select>
        <button class="btn btn-default">查询</button>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>服务单号</th>
              <th>匹配时间</th>
              <th>来源</th>
              <th>模式</th>
              <th>结果</th>
              <th>匹配工程师</th>
              <th>总分</th>
              <th>技能</th>
              <th>距离</th>
              <th>负载</th>
              <th>耗时(ms)</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>GD20251226000001</td>
              <td>09:07:26</td>
              <td>天选</td>
              <td><span class="tag tag-blue">自动</span></td>
              <td><span class="tag tag-green">成功</span></td>
              <td>海绵宝宝</td>
              <td><strong>88</strong></td>
              <td>28</td><td>23</td><td>22</td><td>15</td>
              <td>1,245</td>
              <td><button class="btn btn-text btn-sm">详情</button></td>
            </tr>
            <tr>
              <td>GD20251226000002</td>
              <td>09:07:27</td>
              <td>天选</td>
              <td><span class="tag tag-blue">自动</span></td>
              <td><span class="tag tag-green">成功</span></td>
              <td>派大星</td>
              <td><strong>92</strong></td>
              <td>30</td><td>24</td><td>23</td><td>15</td>
              <td>987</td>
              <td><button class="btn btn-text btn-sm">详情</button></td>
            </tr>
            <tr>
              <td>GD20251226000006</td>
              <td>10:15:03</td>
              <td>天工</td>
              <td><span class="tag tag-orange">半自动</span></td>
              <td><span class="tag tag-green">成功</span></td>
              <td>蟹老板</td>
              <td><strong>78</strong></td>
              <td>25</td><td>18</td><td>20</td><td>15</td>
              <td>1,523</td>
              <td><button class="btn btn-text btn-sm">详情</button></td>
            </tr>
            <tr style="background:#FFFBE6">
              <td>GD20251226000007</td>
              <td>11:22:18</td>
              <td>天选</td>
              <td><span class="tag tag-blue">自动</span></td>
              <td><span class="tag tag-orange">降级L1</span></td>
              <td>章鱼哥</td>
              <td><strong>58</strong></td>
              <td>18</td><td>10</td><td>20</td><td>10</td>
              <td>2,340</td>
              <td><button class="btn btn-text btn-sm">详情</button></td>
            </tr>
            <tr style="background:#FFF2F0">
              <td>GD20251226000008</td>
              <td>14:05:42</td>
              <td>天工</td>
              <td><span class="tag tag-blue">自动</span></td>
              <td><span class="tag tag-red">失败</span></td>
              <td>—</td>
              <td>—</td>
              <td>—</td><td>—</td><td>—</td><td>—</td>
              <td>3,891</td>
              <td><button class="btn btn-text btn-sm">详情</button></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="pagination">
        <div class="pagination-info">共 <strong>8</strong> 页 · <strong>72</strong> 条数据</div>
        <div class="pagination-btns"><button>&lt;</button><button class="active">1</button><button>2</button><button>3</button><button>&gt;</button></div>
      </div>
    </div>
  </div>
</div>

</div><!-- /main -->

<!-- ============== ASSIGN MODAL ============== -->
<div class="modal-overlay" id="assignModal">
  <div class="modal" style="width:900px">
    <div class="modal-header">
      <h3>指派服务单 <span style="color:var(--primary)">GD20251226000001</span></h3>
      <button class="modal-close" onclick="closeAssignModal()">✕</button>
    </div>
    <div class="modal-body">
      <!-- Mode Switch -->
      <div class="filter-bar" style="margin-bottom:16px">
        <label>派单模式</label>
        <select id="modalMode" onchange="switchModalMode()">
          <option value="recommend">🧑 智能推荐</option>
          <option value="manual">👤 手动选择</option>
        </select>
        <span style="color:var(--text-hint);font-size:12px;margin-left:12px">
          服务单: 安装调试 智能扫地机 | 品牌: 美的 | 客户: 顺德区北滘镇
        </span>
      </div>

      <!-- Recommend View -->
      <div id="modalRecommend">
        <div class="recommend-cards">
          <!-- Card 1 -->
          <div class="reco-card top" onclick="quickAssign('海绵宝宝',88)">
            <div class="reco-header">
              <span class="reco-rank">🥇</span>
              <span class="reco-name">海绵宝宝</span>
              <span class="reco-sp">佛山智能安装服务部</span>
              <span class="reco-score">88</span>
            </div>
            <div class="reco-dims">
              <div class="reco-dim"><div class="dim-icon">🔧</div><div class="dim-name">技能匹配</div><div class="dim-score">28</div><div class="dim-max">/30</div></div>
              <div class="reco-dim"><div class="dim-icon">📍</div><div class="dim-name">距离远近</div><div class="dim-score">23</div><div class="dim-max">/25</div></div>
              <div class="reco-dim"><div class="dim-icon">⚖️</div><div class="dim-name">负载均衡</div><div class="dim-score">22</div><div class="dim-max">/25</div></div>
              <div class="reco-dim"><div class="dim-icon">💰</div><div class="dim-name">成本预估</div><div class="dim-score">15</div><div class="dim-max">/20</div></div>
            </div>
            <div class="reco-meta">
              <span>📍 广东省佛山市顺德区</span>
              <span>🔧 美的·智能家电·安装调试</span>
              <span>📦 接单量: 3,521</span>
              <span>⚖️ 当前负载: 2/10 (20%)</span>
              <button class="btn btn-primary btn-sm btn-assign" onclick="quickAssign('海绵宝宝',88)">⚡ 一键指派</button>
            </div>
          </div>

          <!-- Card 2 -->
          <div class="reco-card" onclick="quickAssign('派大星',85)">
            <div class="reco-header">
              <span class="reco-rank">🥈</span>
              <span class="reco-name">派大星</span>
              <span class="reco-sp">佛山智能安装服务部</span>
              <span class="reco-score">85</span>
            </div>
            <div class="reco-dims">
              <div class="reco-dim"><div class="dim-icon">🔧</div><div class="dim-name">技能匹配</div><div class="dim-score">28</div><div class="dim-max">/30</div></div>
              <div class="reco-dim"><div class="dim-icon">📍</div><div class="dim-name">距离远近</div><div class="dim-score">23</div><div class="dim-max">/25</div></div>
              <div class="reco-dim"><div class="dim-icon">⚖️</div><div class="dim-name">负载均衡</div><div class="dim-score">20</div><div class="dim-max">/25</div></div>
              <div class="reco-dim"><div class="dim-icon">💰</div><div class="dim-name">成本预估</div><div class="dim-score">14</div><div class="dim-max">/20</div></div>
            </div>
            <div class="reco-meta">
              <span>📍 广东省佛山市顺德区</span>
              <span>🔧 美的·智能家电·安装调试</span>
              <span>📦 接单量: 1,028</span>
              <span>⚖️ 当前负载: 5/10 (50%)</span>
              <button class="btn btn-primary btn-sm btn-assign">⚡ 一键指派</button>
            </div>
          </div>

          <!-- Card 3 -->
          <div class="reco-card" onclick="quickAssign('蟹老板',72)">
            <div class="reco-header">
              <span class="reco-rank">🥉</span>
              <span class="reco-name">蟹老板</span>
              <span class="reco-sp">广州智能维修中心</span>
              <span class="reco-score">72</span>
            </div>
            <div class="reco-dims">
              <div class="reco-dim"><div class="dim-icon">🔧</div><div class="dim-name">技能匹配</div><div class="dim-score">25</div><div class="dim-max">/30</div></div>
              <div class="reco-dim"><div class="dim-icon">📍</div><div class="dim-name">距离远近</div><div class="dim-score">15</div><div class="dim-max">/25</div></div>
              <div class="reco-dim"><div class="dim-icon">⚖️</div><div class="dim-name">负载均衡</div><div class="dim-score">22</div><div class="dim-max">/25</div></div>
              <div class="reco-dim"><div class="dim-icon">💰</div><div class="dim-name">成本预估</div><div class="dim-score">10</div><div class="dim-max">/20</div></div>
            </div>
            <div class="reco-meta">
              <span>📍 广东省广州市天河区（⚠️跨区）</span>
              <span>🔧 美的·智能家电·安装调试</span>
              <span>📦 接单量: 856</span>
              <span>⚖️ 当前负载: 1/10 (10%)</span>
              <span style="color:var(--warning);margin-left:8px">⚠️ 预估远程费 ¥35.50</span>
              <button class="btn btn-primary btn-sm btn-assign">⚡ 一键指派</button>
            </div>
          </div>
        </div>

        <!-- Filtered candidates -->
        <div class="collapse-header" onclick="toggleCollapse(this)" style="margin-top:16px">
          <span id="collapseArrow">▶</span> 查看被过滤的 5 个工程师
        </div>
        <div class="collapse-body" id="collapseBody">
          <table>
            <thead><tr><th>工程师</th><th>所属网点</th><th>过滤原因</th></tr></thead>
            <tbody>
              <tr><td>章鱼哥</td><td>佛山智能安装服务部</td><td>❌ 入驻考试未通过</td></tr>
              <tr><td>珊迪</td><td>佛山智能安装服务部</td><td>❌ 技能不匹配 — 缺少品牌「美的」</td></tr>
              <tr><td>珍珍</td><td>广州智能维修中心</td><td>❌ 技能不匹配 — 缺少品类「智能家电」</td></tr>
              <tr><td>泡芙老师</td><td>深圳智能安装有限公司</td><td>❌ 已达负载上限 (10/10)</td></tr>
              <tr><td>小蜗</td><td>佛山智能安装服务部</td><td>❌ 审核状态未通过</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Manual View (hidden by default) -->
      <div id="modalManual" style="display:none">
        <div class="filter-bar">
          <label>省</label><select><option>广东省</option></select>
          <label>市/区</label><select><option>佛山市</option><option>广州市</option></select>
          <label>搜索</label><input type="text" placeholder="输入服务网点名称">
          <label style="margin-left:auto">🏳️ 跨区派单</label>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>序号</th><th>网点名称</th><th>接单量</th><th>联系人</th><th>服务区域</th><th>服务技能</th><th>工程师人数</th><th>推荐分数</th><th>操作</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>佛山智能安装服务部</td><td>3,521</td><td>哈哈</td><td>6</td><td>36</td><td>7</td><td><span class="tag tag-blue">88分 🥇</span></td><td><button class="btn btn-primary btn-sm">选择</button></td></tr>
              <tr><td>2</td><td>广州智能维修中心</td><td>856</td><td>蟹老板</td><td>3</td><td>18</td><td>5</td><td><span class="tag tag-blue">72分 🥉</span></td><td><button class="btn btn-primary btn-sm">选择</button></td></tr>
              <tr><td>3</td><td>深圳智能安装有限公司</td><td>42</td><td>1</td><td>3</td><td>8</td><td>1</td><td><span class="tag tag-orange">45分</span></td><td><button class="btn btn-default btn-sm">选择</button></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-default" onclick="closeAssignModal()">取消</button>
      <button class="btn btn-primary" onclick="quickAssign('海绵宝宝',88)">⚡ 一键指派（推荐 Top-1）</button>
    </div>
  </div>
</div>

<!-- ============== PREVIEW MODAL ============== -->
<div class="modal-overlay" id="previewModal">
  <div class="modal" style="width:700px">
    <div class="modal-header">
      <h3>🔍 策略预览测试</h3>
      <button class="modal-close" onclick="document.getElementById('previewModal').classList.remove('show')">✕</button>
    </div>
    <div class="modal-body">
      <div class="filter-bar" style="margin-bottom:16px">
        <label>测试服务单号</label>
        <input type="text" value="GD20251226000001" style="width:200px">
        <button class="btn btn-primary btn-sm" onclick="showToast('预览测试完成，查看下方匹配结果','success')">🔍 开始预览</button>
      </div>

      <div class="callout" style="background:#f0f5ff;border-left:4px solid var(--primary);padding:16px;border-radius:6px;margin-bottom:12px">
        <strong>📋 服务单信息：</strong>
        安装调试 智能扫地机 | 品牌: 美的 | 品类: 智能家电 | 客户地址: 佛山市顺德区北滘镇
      </div>

      <h4 style="margin-bottom:8px">匹配结果 Top-3</h4>
      <div class="recommend-cards">
        <div class="reco-card top" style="cursor:default">
          <div class="reco-header">
            <span class="reco-rank">🥇</span><span class="reco-name">海绵宝宝</span>
            <span class="reco-sp">佛山智能安装服务部</span><span class="reco-score">88</span>
          </div>
          <div class="reco-dims">
            <div class="reco-dim"><div class="dim-icon">🔧</div><div class="dim-name">技能</div><div class="dim-score">28/30</div></div>
            <div class="reco-dim"><div class="dim-icon">📍</div><div class="dim-name">距离</div><div class="dim-score">23/25</div></div>
            <div class="reco-dim"><div class="dim-icon">⚖️</div><div class="dim-name">负载</div><div class="dim-score">22/25</div></div>
            <div class="reco-dim"><div class="dim-icon">💰</div><div class="dim-name">成本</div><div class="dim-score">15/20</div></div>
          </div>
          <div class="reco-meta"><span>⚖️ 负载 2/10 (20%)</span><span>📍 同区</span><span>💰 预估远程费 ¥0</span></div>
        </div>
        <div class="reco-card" style="cursor:default">
          <div class="reco-header">
            <span class="reco-rank">🥈</span><span class="reco-name">派大星</span>
            <span class="reco-sp">佛山智能安装服务部</span><span class="reco-score">85</span>
          </div>
          <div class="reco-dims">
            <div class="reco-dim"><div class="dim-icon">🔧</div><div class="dim-name">技能</div><div class="dim-score">28/30</div></div>
            <div class="reco-dim"><div class="dim-icon">📍</div><div class="dim-name">距离</div><div class="dim-score">23/25</div></div>
            <div class="reco-dim"><div class="dim-icon">⚖️</div><div class="dim-name">负载</div><div class="dim-score">20/25</div></div>
            <div class="reco-dim"><div class="dim-icon">💰</div><div class="dim-name">成本</div><div class="dim-score">14/20</div></div>
          </div>
          <div class="reco-meta"><span>⚖️ 负载 5/10 (50%)</span><span>📍 同区</span></div>
        </div>
      </div>

      <div class="callout" style="background:#FFFBE6;border-left:4px solid var(--warning);padding:16px;border-radius:6px;margin-top:12px;font-size:13px">
        <strong>⚠️ 注意：</strong>此预览不会实际派单，仅供测试匹配算法效果。匹配结果基于当前策略配置和历史数据模拟。
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-default" onclick="document.getElementById('previewModal').classList.remove('show')">关闭</button>
    </div>
  </div>
</div>

<!-- ============== MATCH DETAIL MODAL ============== -->
<div class="modal-overlay" id="detailModal">
  <div class="modal" style="width:650px">
    <div class="modal-header">
      <h3>📋 匹配详情 — GD20251226000001</h3>
      <button class="modal-close" onclick="document.getElementById('detailModal').classList.remove('show')">✕</button>
    </div>
    <div class="modal-body">
      <div class="filter-bar" style="margin-bottom:16px;justify-content:space-between">
        <span><strong>结果：</strong><span class="tag tag-green">✅ 匹配成功</span></span>
        <span><strong>模式：</strong>🤖 自动指派</span>
        <span><strong>总分：</strong>88</span>
        <span><strong>耗时：</strong>1,245ms</span>
      </div>

      <h4>得分明细</h4>
      <table>
        <thead><tr><th>维度</th><th>得分</th><th>满分</th><th>权重</th><th>说明</th></tr></thead>
        <tbody>
          <tr><td>🔧 技能匹配</td><td>28</td><td>30</td><td>30%</td><td>品牌「美的」✅ | 品类「智能家电」✅ | 服务类型「安装调试」✅</td></tr>
          <tr><td>📍 距离远近</td><td>23</td><td>25</td><td>25%</td><td>服务商经营地址与客户地址同区（顺德区→北滘镇）</td></tr>
          <tr><td>⚖️ 负载均衡</td><td>22</td><td>25</td><td>25%</td><td>当前负载 2/10 (20%)，负载健康</td></tr>
          <tr><td>💰 成本预估</td><td>15</td><td>20</td><td>20%</td><td>同区派单，预估远程费 ¥0</td></tr>
          <tr style="font-weight:700"><td>📊 总分</td><td>88</td><td>100</td><td>—</td><td>≥ 阈值(70) → 自动指派</td></tr>
        </tbody>
      </table>

      <h4 style="margin-top:16px">被过滤的候选</h4>
      <table>
        <thead><tr><th>工程师</th><th>过滤原因</th><th>规则编号</th></tr></thead>
        <tbody>
          <tr><td>章鱼哥</td><td>入驻考试未通过</td><td>R-F1</td></tr>
          <tr><td>珊迪</td><td>缺少品牌「美的」</td><td>R-F5</td></tr>
          <tr><td>泡芙老师</td><td>已达负载上限 (10/10)</td><td>R-L4</td></tr>
        </tbody>
      </table>
    </div>
    <div class="modal-footer">
      <button class="btn btn-default" onclick="document.getElementById('detailModal').classList.remove('show')">关闭</button>
    </div>
  </div>
</div>

<script>
// ===== PAGE SWITCHING =====
document.querySelectorAll('.topbar-tab').forEach(tab => {
  tab.addEventListener('click', function(e) {
    if (e.target.classList.contains('close')) return;
    const pageId = this.dataset.page;
    switchPage(pageId);
  });
  tab.querySelector('.close').addEventListener('click', function(e) {
    e.stopPropagation();
    this.parentElement.remove();
  });
});

function switchPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.topbar-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('page-' + pageId).classList.add('active');
  document.querySelector('.topbar-tab[data-page="' + pageId + '"]').classList.add('active');
}

// ===== SIDEBAR =====
document.querySelectorAll('.sidebar-item').forEach(item => {
  item.addEventListener('click', function() {
    if (this.querySelector('.arrow')) {
      this.classList.toggle('expanded');
      const group = this.nextElementSibling;
      if (group && group.classList.contains('sidebar-group')) {
        group.classList.toggle('open');
      }
    }
  });
});

// ===== ASSIGN MODAL =====
function openAssignModal(orderId) {
  document.getElementById('assignModal').classList.add('show');
}
function closeAssignModal() {
  document.getElementById('assignModal').classList.remove('show');
}
function quickAssign(name, score) {
  showToast('✅ 已将工单指派给 ' + name + '（匹配分数: ' + score + '）', 'success');
  closeAssignModal();
}
function switchModalMode() {
  const mode = document.getElementById('modalMode').value;
  document.getElementById('modalRecommend').style.display = mode === 'recommend' ? 'block' : 'none';
  document.getElementById('modalManual').style.display = mode === 'manual' ? 'block' : 'none';
}

// ===== COLLAPSE =====
function toggleCollapse(header) {
  const body = header.nextElementSibling;
  const arrow = header.querySelector('#collapseArrow');
  body.classList.toggle('open');
  arrow.textContent = body.classList.contains('open') ? '▼' : '▶';
}

// ===== BATCH DISPATCH =====
function batchAutoDispatch() {
  const checked = document.querySelectorAll('.row-check:checked').length;
  if (checked === 0) { showToast('请先勾选需要批量派单的服务单', 'warning'); return; }
  if (confirm('确定对已选的 ' + checked + ' 个服务单执行自动派单？')) {
    showToast('✅ 批量自动派单完成！成功: ' + checked + ' 单', 'success');
  }
}

// ===== STRATEGY WEIGHTS =====
function updateWeights() {
  const w = [
    parseInt(document.getElementById('wSkill').value),
    parseInt(document.getElementById('wDist').value),
    parseInt(document.getElementById('wLoad').value),
    parseInt(document.getElementById('wCost').value)
  ];
  document.getElementById('vSkill').textContent = w[0];
  document.getElementById('vDist').textContent = w[1];
  document.getElementById('vLoad').textContent = w[2];
  document.getElementById('vCost').textContent = w[3];
  const total = w[0] + w[1] + w[2] + w[3];
  const el = document.getElementById('totalWeight');
  el.textContent = total;
  el.className = 'total-weight ' + (total === 100 ? 'ok' : 'err');
  updateStrategyPreview();
}

function updateStrategyPreview() {
  // Visual feedback when weights change
  const mode = document.getElementById('strategyMode').value;
  const cross = document.getElementById('crossRegion').value;
  document.getElementById('crossRule').innerHTML = cross === 'on'
    ? '✅ <strong>区域匹配</strong> — 优先匹配，跨区时降低距离得分'
    : '✅ <strong>区域匹配</strong> — 服务区域必须覆盖客户区县';
}

// ===== MODALS =====
function openPreviewModal() {
  document.getElementById('previewModal').classList.add('show');
}
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('show');
  });
});

// ===== TOAST =====
function showToast(msg, type) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast show ' + type;
  setTimeout(() => { toast.classList.remove('show'); }, 2500);
}

// ===== SELECT ALL =====
document.getElementById('selectAll').addEventListener('change', function() {
  document.querySelectorAll('.row-check').forEach(cb => cb.checked = this.checked);
});

// ===== INIT =====
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.show').forEach(m => m.classList.remove('show'));
  }
});
</script>
</body>
</html>`;

const outPath = path.join(__dirname, '天工智能派单-原型.html');
fs.writeFileSync(outPath, html, 'utf8');
const size = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`✅ 已生成: ${outPath}`);
console.log(`   文件大小: ${size} KB`);
console.log(`   用浏览器打开即可交互体验原型`);
