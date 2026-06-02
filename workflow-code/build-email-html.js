const LOGO_URL_DEFAULT = 'https://raw.githubusercontent.com/aniketv31/Logo-New/main/AssetCues-Logo.png';
const LOGO_GIF_DEFAULT = 'https://files.catbox.moe/nqnlnl.gif';
const HEADER_LOGO_WIDTH = 168;
const FOOTER_STATIC_LOGO_WIDTH = 196;
const FOOTER_ANIM_LOGO_WIDTH = 108;
const LOGO_IMG_STYLE = 'display:block;border:0;outline:none;background:transparent;-ms-interpolation-mode:bicubic;';
const FONT_STACK = "-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,'Helvetica Neue',Arial,sans-serif";

const THEMES = {
  light: {
    pageBg: '#eef2f7',
    pageGradient: 'linear-gradient(160deg,#eef2f6 0%,#e2e8f0 100%)',
    cardBg: '#fefefe',
    cardBorder: '#e2e8f0',
    cardShadow: '0 8px 32px rgba(15,23,42,0.10)',
    headerBg: '#fefefe',
    headerBorder: '#eef2f6',
    textPrimary: '#0f172b',
    textSecondary: '#475569',
    textMuted: '#64748b',
    textFooter: '#94a3b8',
    metricBg: '#f8fafc',
    metricBorder: '#e2e8f0',
    breachBoxBg: '#fef2f2',
    breachBoxBorder: '#fecaca',
    breachTitle: '#dc2626',
    breachText: '#1e293b',
    breachBarBg: '#fee2e2',
    timeInStatusBg: '#fef2f2',
    timeInStatusBorder: '#fecaca',
    slaLimitBg: '#f0fdf4',
    slaLimitBorder: '#bbf7d0',
    timelineBg: '#f8fafc',
    timelineBorder: '#e2e8f0',
    tableHeaderBg: '#f1f5f9',
    tableBorder: '#e2e8f0',
    tableRowBg: '#fefefe',
    tableRowCurrentBg: '#fffbeb',
    tableCellBorder: '#f1f5f9',
    footerBg: '#f8fafc',
    colorScheme: 'light only',
    reAlertBg: '#fffbeb',
    reAlertBorder: '#fde68a',
    reAlertText: '#78716c',
    reAlertStrong: '#92400e',
    badgeNew: 'background-color:#fef2f2;color:#dc2626;border:1px solid #fecaca;',
    badgeReAlert: 'background-color:#fef7e0;color:#b45309;border:1px solid #fcd34d;',
    badgeL2: 'background-color:#fffbeb;color:#b45309;border:1px solid #fcd34d;',
    badgeL3: 'background-color:#450a0a;color:#ffffff;border:1px solid #dc2626;',
    escalationL2Bg: '#fffbeb',
    escalationL2Border: '#fde68a',
    escalationL2Text: '#78716c',
    escalationL2Strong: '#92400e',
    escalationL3Bg: '#fef2f2',
    escalationL3Border: '#fecaca',
    escalationL3Text: '#7f1d1d',
    escalationL3Strong: '#dc2626',
    priorityHighest: 'background:#fef2f2;color:#dc2626;',
    priorityHigh: 'background:#fffbeb;color:#b45309;',
    priorityDefault: 'background:#eff6ff;color:#2563eb;',
    breachYes: '#dc2626',
    breachNo: '#16a34a',
    timeInStatusColor: '#dc2626',
    slaLimitColor: '#16a34a',
    ctaBg: 'linear-gradient(135deg,#2563eb 0%,#7c3aed 100%)',
    ctaShadow: '0 4px 14px rgba(37,99,235,0.35)',
    accentBar: 'linear-gradient(90deg,#f97316 0%,#c026d3 45%,#2563eb 100%)',
    brandTitle: '#64748b',
    barWithin: '#86efac',
    barOver: '#ef4444',
  },
  dark: {
    pageBg: '#09090b',
    pageGradient: 'linear-gradient(160deg,#09090b 0%,#18181b 40%,#1a1033 100%)',
    cardBg: '#18181b',
    cardBorder: '#27272a',
    cardShadow: '0 12px 40px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)',
    headerBg: '#18181b',
    headerBorder: '#27272a',
    textPrimary: '#fafafa',
    textSecondary: '#d4d4d8',
    textMuted: '#a1a1aa',
    textFooter: '#71717a',
    metricBg: '#27272a',
    metricBorder: '#3f3f46',
    breachBoxBg: '#2a1515',
    breachBoxBorder: '#7f1d1d',
    breachTitle: '#f87171',
    breachText: '#fecaca',
    breachBarBg: '#450a0a',
    timeInStatusBg: '#2a1515',
    timeInStatusBorder: '#7f1d1d',
    slaLimitBg: '#14281a',
    slaLimitBorder: '#166534',
    timelineBg: '#27272a',
    timelineBorder: '#3f3f46',
    tableHeaderBg: '#27272a',
    tableBorder: '#3f3f46',
    tableRowBg: '#18181b',
    tableRowCurrentBg: '#3b2f12',
    tableCellBorder: '#27272a',
    footerBg: '#111113',
    colorScheme: 'dark only',
    reAlertBg: '#3b2f12',
    reAlertBorder: '#854d0e',
    reAlertText: '#d4d4d8',
    reAlertStrong: '#fcd34d',
    badgeNew: 'background-color:#450a0a;color:#f87171;border:1px solid #7f1d1d;',
    badgeReAlert: 'background-color:#3b2f12;color:#fcd34d;border:1px solid #854d0e;',
    badgeL2: 'background-color:#3b2f12;color:#fcd34d;border:1px solid #854d0e;',
    badgeL3: 'background-color:#7f1d1d;color:#ffffff;border:1px solid #ef4444;',
    escalationL2Bg: '#3b2f12',
    escalationL2Border: '#854d0e',
    escalationL2Text: '#d4d4d8',
    escalationL2Strong: '#fcd34d',
    escalationL3Bg: '#450a0a',
    escalationL3Border: '#7f1d1d',
    escalationL3Text: '#fecaca',
    escalationL3Strong: '#f87171',
    priorityHighest: 'background:#450a0a;color:#f87171;',
    priorityHigh: 'background:#3b2f12;color:#fcd34d;',
    priorityDefault: 'background:#1e3a5f;color:#93c5fd;',
    breachYes: '#f87171',
    breachNo: '#4ade80',
    timeInStatusColor: '#f87171',
    slaLimitColor: '#4ade80',
    ctaBg: 'linear-gradient(135deg,#2563eb 0%,#9333ea 50%,#ec4899 100%)',
    ctaShadow: '0 4px 20px rgba(147,51,234,0.45)',
    accentBar: 'linear-gradient(90deg,#f97316 0%,#c026d3 45%,#2563eb 100%)',
    brandTitle: '#a1a1aa',
    barWithin: '#166534',
    barOver: '#dc2626',
  },
};

function parseThemeName(name) {
  const key = String(name || 'light').trim().toLowerCase();
  return key === 'dark' || key === 'd' ? 'dark' : 'light';
}

function resolveTheme(name) {
  return THEMES[parseThemeName(name)];
}

/** Gmail/iOS dark mode ignores color-scheme meta and inverts colors — linear-gradient locks the bg. */
function bgLock(color) {
  return [
    `background-color:${color} !important`,
    `background:${color} !important`,
    `background-image:linear-gradient(${color},${color}) !important`,
    `-webkit-background-image:linear-gradient(${color},${color}) !important`,
  ].join(';') + ';';
}

function cellBg(t, color, padding, extra = '') {
  return `bgcolor="${color}" style="${padding}${bgLock(color)}${extra}"`;
}

function cardCell(t, padding, extra = '') {
  return cellBg(t, t.cardBg, padding, extra);
}

function buildThemeLockCss(themeKey, t) {
  const prefix = `u + .body .force-${themeKey}`;
  const lockTargets = [
    ['theme-page', t.pageBg],
    ['theme-card', t.cardBg],
    ['theme-card-wrap', t.cardBg],
    ['theme-header', t.headerBg],
    ['theme-footer', t.footerBg],
    ['theme-metric', t.metricBg],
    ['theme-breach', t.breachBoxBg],
    ['theme-breach-bar', t.breachBarBg],
    ['theme-time', t.timeInStatusBg],
    ['theme-sla', t.slaLimitBg],
    ['theme-timeline', t.timelineBg],
    ['theme-table-head', t.tableHeaderBg],
    ['theme-table-row', t.tableRowBg],
    ['theme-table-current', t.tableRowCurrentBg],
    ['theme-card-cell', t.cardBg],
  ];
  const bgRules = lockTargets
    .map(([cls, color]) => `${prefix} .${cls} { ${bgLock(color)} }`)
    .join('\n  ');
  return `
  :root { color-scheme: ${themeKey} only !important; supported-color-schemes: ${themeKey} !important; }
  .force-${themeKey} { color-scheme: ${themeKey} only !important; }
  ${bgRules}
  `.trim();
}

function priorityStyle(priority, t) {
  const p = String(priority || '').toLowerCase();
  if (p === 'highest') return t.priorityHighest;
  if (p === 'high') return t.priorityHigh;
  return t.priorityDefault;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildStatusRows(steps, t) {
  return (steps || []).map((step) => {
    const isCurrent = step.toStatus === 'CURRENT';
    const rowBg = isCurrent ? t.tableRowCurrentBg : t.tableRowBg;
    const rowClass = isCurrent ? 'theme-table-current' : 'theme-table-row';
    const breachStyle = step.slaBreached
      ? `color:${t.breachYes};font-weight:700;`
      : `color:${t.breachNo};font-weight:700;`;
    const limit = step.slaLimitMin !== null && step.slaLimitMin !== undefined
      ? `${step.slaLimitMin} min`
      : '—';
    return `<tr class="${rowClass}" style="${bgLock(rowBg)}"><td bgcolor="${rowBg}" style="padding:11px 12px;${bgLock(rowBg)}border-bottom:1px solid ${t.tableCellBorder};color:${t.textPrimary};font-size:12px;">${step.stepNumber}</td><td bgcolor="${rowBg}" style="padding:11px 8px;${bgLock(rowBg)}border-bottom:1px solid ${t.tableCellBorder};color:${t.textSecondary};font-size:12px;">${escapeHtml(step.fromStatus)}</td><td bgcolor="${rowBg}" style="padding:11px 8px;${bgLock(rowBg)}border-bottom:1px solid ${t.tableCellBorder};color:${t.textSecondary};font-size:12px;">${escapeHtml(step.toStatus)}</td><td bgcolor="${rowBg}" style="padding:11px 8px;${bgLock(rowBg)}border-bottom:1px solid ${t.tableCellBorder};color:${t.textPrimary};font-weight:700;font-size:12px;">${escapeHtml(step.durationFormatted)}</td><td bgcolor="${rowBg}" style="padding:11px 8px;${bgLock(rowBg)}border-bottom:1px solid ${t.tableCellBorder};color:${t.textMuted};font-size:12px;">${limit}</td><td bgcolor="${rowBg}" style="padding:11px 12px;${bgLock(rowBg)}border-bottom:1px solid ${t.tableCellBorder};${breachStyle}font-size:12px;">${step.slaBreached ? 'Yes' : 'No'}</td></tr>`;
  }).join('');
}

function resolveStaticLogoUrl(data) {
  const override = String(data.emailLogoUrl || data.emailVideoPosterUrl || '').trim();
  return override || LOGO_URL_DEFAULT;
}

function buildLogoImg(url, width, alt = 'AssetCues') {
  return `<img src="${escapeHtml(url)}" alt="${alt}" width="${width}" style="${LOGO_IMG_STYLE}width:${width}px;max-width:${width}px;height:auto;background:transparent;" />`;
}

function buildLogoFooterBlock(gifUrl, videoUrl, staticLogoUrl, cardBg) {
  const gif = String(gifUrl || '').trim();
  const staticLogo = buildLogoImg(staticLogoUrl, FOOTER_STATIC_LOGO_WIDTH);
  const footerCell = `class="theme-card-cell" bgcolor="${cardBg}" style="padding:12px 28px 20px 28px;${bgLock(cardBg)}"`;

  if (!gif) {
    return `<tr><td ${footerCell} align="center">
${staticLogo}
</td></tr>`;
  }

  const link = String(videoUrl || gif).trim();
  const linkHref = escapeHtml(link);
  const animLogo = buildLogoImg(gif, FOOTER_ANIM_LOGO_WIDTH, '');
  const animCell = link
    ? `<a href="${linkHref}" target="_blank" style="text-decoration:none;border:0;display:inline-block;line-height:0;background:transparent;">${animLogo}</a>`
    : animLogo;

  return `<tr><td ${footerCell} align="center">
<table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" style="border-collapse:collapse;border:0;${bgLock(cardBg)}margin:0 auto;">
<tr>
<td align="center" style="padding:0 0 16px 0;background:transparent;line-height:0;mso-line-height-rule:exactly;">
${animCell}
</td>
</tr>
<tr>
<td align="center" style="padding:0;background:transparent;line-height:0;mso-line-height-rule:exactly;">
${staticLogo}
</td>
</tr>
</table>
</td></tr>`;
}

function escalationMeta(data) {
  const level = data.escalationLevel || (data.alertType === 'ESCALATION_L2' ? 2 : data.alertType === 'ESCALATION_L3' ? 3 : 1);
  const dur = data.currentStatusDurationMin ?? data.breachDurationMin ?? 0;
  const limit = data.breachSlaLimitMin ?? 'N/A';
  const after = data.afterBreachMin ?? 0;
  const threshold = data.thresholdMin ?? (typeof limit === 'number' ? limit + after : limit);
  const status = data.breachStatus || data.currentStatus || 'Unknown';

  if (level === 3) {
    return {
      level,
      badgeStyle: 'badgeL3',
      badgeLabel: 'URGENT L3',
      pulse: true,
      callout: `Level 3 — ${dur} min in ${status} · ${after} min after breach · threshold ${threshold} min. Immediate leadership action required.`,
      calloutBg: 'escalationL3Bg',
      calloutBorder: 'escalationL3Border',
      calloutText: 'escalationL3Text',
      calloutStrong: 'escalationL3Strong',
      breachBoxBg: 'escalationL3Bg',
      breachBoxBorder: 'escalationL3Border',
      breachTitle: 'escalationL3Strong',
      breachText: 'escalationL3Text',
      breachBarBg: 'breachBarBg',
    };
  }
  if (level === 2) {
    return {
      level,
      badgeStyle: 'badgeL2',
      badgeLabel: 'ESCALATION L2',
      pulse: false,
      callout: `Level 2 — ${dur} min in ${status} · ${after} min after breach · threshold ${threshold} min. Ticket still breached — please intervene.`,
      calloutBg: 'escalationL2Bg',
      calloutBorder: 'escalationL2Border',
      calloutText: 'escalationL2Text',
      calloutStrong: 'escalationL2Strong',
      breachBoxBg: 'escalationL2Bg',
      breachBoxBorder: 'escalationL2Border',
      breachTitle: 'escalationL2Strong',
      breachText: 'breachText',
      breachBarBg: 'breachBarBg',
    };
  }
  return {
    level: 1,
    badgeStyle: 'badgeNew',
    badgeLabel: 'SLA BREACH',
    pulse: false,
    callout: '',
    breachBoxBg: 'breachBoxBg',
    breachBoxBorder: 'breachBoxBorder',
    breachTitle: 'breachTitle',
    breachText: 'breachText',
    breachBarBg: 'breachBarBg',
  };
}

/**
 * Gmail-safe SLA progress bar (option B).
 * SLA limit from SLA_Matrix (breachSlaLimitMin); elapsed from Jira status duration.
 * Escalation tick from Status_Escalation (thresholdMin = limit + afterBreachMin).
 */
function buildBreachProgressBar(data, t, breachBarBg, breachAccent) {
  const elapsed = Math.max(0, Math.round(Number(
    data.currentStatusDurationMin ?? data.breachDurationMin ?? 0,
  )));
  const limitRaw = data.breachSlaLimitMin ?? data.slaLimitMin;
  const limit = limitRaw !== null && limitRaw !== undefined && limitRaw !== ''
    ? Math.max(0, Math.round(Number(limitRaw)))
    : null;

  if (limit === null || !Number.isFinite(limit) || limit <= 0) {
    return `<div style="margin-top:16px;font-family:${FONT_STACK};font-size:12px;color:${t.textMuted};">${elapsed} min in status · SLA limit not configured for this status in SLA_Matrix</div>`;
  }

  const overMin = Math.max(0, elapsed - limit);
  const thresholdRaw = data.thresholdMin;
  const thresholdMin = thresholdRaw !== null && thresholdRaw !== undefined && thresholdRaw !== ''
    ? Math.round(Number(thresholdRaw))
    : null;
  const scaleMax = Math.max(elapsed, limit, thresholdMin || 0, 1);

  const greenPct = Math.round((Math.min(elapsed, limit) / scaleMax) * 100);
  const redPct = Math.round((overMin / scaleMax) * 100);
  const emptyPct = Math.max(0, 100 - greenPct - redPct);
  const limitPct = Math.round((limit / scaleMax) * 100);
  const thresholdPct = thresholdMin && thresholdMin > limit && thresholdMin <= scaleMax
    ? Math.round((thresholdMin / scaleMax) * 100)
    : null;

  const tierLabel = data.escalationLevel === 3 ? 'L3' : data.escalationLevel === 2 ? 'L2' : '';

  const cells = [];
  if (greenPct > 0) {
    cells.push(`<td width="${greenPct}%" bgcolor="${t.barWithin}" style="background-color:${t.barWithin};height:10px;line-height:10px;font-size:1px;mso-line-height-rule:exactly;">&nbsp;</td>`);
  }
  if (redPct > 0) {
    cells.push(`<td width="${redPct}%" bgcolor="${t.barOver}" style="background-color:${t.barOver};height:10px;line-height:10px;font-size:1px;mso-line-height-rule:exactly;">&nbsp;</td>`);
  }
  if (emptyPct > 0) {
    cells.push(`<td width="${emptyPct}%" bgcolor="${breachBarBg}" style="${bgLock(breachBarBg)}height:10px;line-height:10px;font-size:1px;mso-line-height-rule:exactly;">&nbsp;</td>`);
  }

  const overLabel = overMin > 0
    ? `<span style="color:${t.breachYes};font-weight:700;">+${overMin} min over SLA</span>`
    : `<span style="color:${t.breachNo};font-weight:600;">within SLA</span>`;

  const escalationTick = thresholdPct && tierLabel
    ? `<tr>
<td colspan="3" style="padding:4px 0 0 0;font-family:${FONT_STACK};font-size:0;line-height:0;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>
<td width="${thresholdPct}%" align="right" style="font-family:${FONT_STACK};font-size:10px;line-height:1.3;color:${t.textMuted};padding-right:2px;">▼ ${tierLabel} ${thresholdMin} min</td>
<td width="${100 - thresholdPct}%">&nbsp;</td>
</tr></table>
</td>
</tr>`
    : '';

  return `<div style="margin-top:16px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;border-radius:999px;overflow:hidden;">
<tr>${cells.join('')}</tr>
</table>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:5px;">
<tr>
<td width="${Math.max(limitPct, 8)}%" align="right" style="font-family:${FONT_STACK};font-size:10px;line-height:1.35;color:${breachAccent};font-weight:700;padding-right:4px;vertical-align:top;">▼ SLA ${limit} min</td>
<td style="font-family:${FONT_STACK};font-size:10px;line-height:1.35;color:${t.textMuted};vertical-align:top;">&nbsp;</td>
<td align="right" style="font-family:${FONT_STACK};font-size:10px;line-height:1.35;color:${t.textMuted};vertical-align:top;white-space:nowrap;">${elapsed} min · ${overLabel}</td>
</tr>
${escalationTick}
</table>
<div style="font-family:${FONT_STACK};font-size:11px;color:${t.textMuted};margin-top:8px;font-weight:500;">${elapsed} min elapsed · limit ${limit} min (from SLA_Matrix)${data.afterBreachMin ? ` · ${data.afterBreachMin} min after breach (Status_Escalation)` : ''}</div>
</div>`;
}

function buildEmailHtml(data) {
  const themeKey = parseThemeName(data.emailTheme);
  const t = resolveTheme(data.emailTheme);
  const esc = escalationMeta(data);
  const badgeStyle = t[esc.badgeStyle] || t.badgeNew;
  const badgeLabel = esc.badgeLabel;
  const badgeClass = esc.pulse ? 'animate-badge' : '';
  const escalationRow = esc.callout
    ? `<tr><td style="padding:14px 28px;${bgLock(t[esc.calloutBg])}border-bottom:1px solid ${t[esc.calloutBorder]};font-family:${FONT_STACK};font-size:13px;color:${t[esc.calloutText]};line-height:1.65;"><strong style="color:${t[esc.calloutStrong]};">Escalation notice:</strong> ${escapeHtml(esc.callout)}</td></tr>`
    : '';
  const slaLimitVal = data.breachSlaLimitMin !== null && data.breachSlaLimitMin !== undefined
    ? data.breachSlaLimitMin
    : '—';
  const slaLimitUnit = data.breachSlaLimitMin !== null && data.breachSlaLimitMin !== undefined ? 'min' : '';
  const staticLogoUrl = resolveStaticLogoUrl(data);
  const logoAnimBlock = buildLogoFooterBlock(data.emailLogoGifUrl, data.emailVideoUrl, staticLogoUrl, t.cardBg);
  const themeLockCss = buildThemeLockCss(themeKey, t);
  const cardWrapOpen = `<div class="theme-card-wrap" style="${bgLock(t.cardBg)}">`;
  const cardWrapClose = '</div>';
  const breachBg = t[esc.breachBoxBg] || t.breachBoxBg;
  const breachBorder = t[esc.breachBoxBorder] || t.breachBoxBorder;
  const breachAccent = t[esc.breachTitle] || t.breachTitle;
  const breachTextColor = t[esc.breachText] || t.breachText;
  const breachBarBg = t[esc.breachBarBg] || t.breachBarBg;
  const breachProgressBar = buildBreachProgressBar(data, t, breachBarBg, breachAccent);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="${themeKey} only">
<meta name="supported-color-schemes" content="${themeKey}">
<title>SLA Alert — ${escapeHtml(data.issueKey)}</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  ${themeLockCss}
  @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  @keyframes pulseBadge { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.88; transform:scale(1.03); } }
  @keyframes shimmer { 0% { background-position:200% center; } 100% { background-position:-200% center; } }
  @keyframes glowLine { 0%,100% { opacity:0.85; } 50% { opacity:1; } }
  .animate-card { animation:fadeUp 0.65s cubic-bezier(0.22,1,0.36,1) both; }
  .animate-badge { animation:pulseBadge 2.4s ease-in-out infinite; }
  .animate-shimmer {
    background:${t.accentBar};
    background-size:200% auto;
    animation:shimmer 3s linear infinite, glowLine 2s ease-in-out infinite;
  }
  @media (prefers-reduced-motion:reduce) {
    .animate-card,.animate-badge,.animate-shimmer { animation:none !important; }
  }
  @media only screen and (max-width:480px) {
    .metric-col { display:block !important; width:100% !important; max-width:100% !important; padding-left:0 !important; padding-right:0 !important; }
  }
</style>
</head>
<body class="body force-${themeKey}" bgcolor="${t.pageBg}" style="margin:0;padding:0;${bgLock(t.pageBg)}font-family:${FONT_STACK};color:${t.textPrimary};-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;">
<table role="presentation" class="theme-page" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="${t.pageBg}" style="${bgLock(t.pageBg)}padding:36px 16px;">
<tr><td align="center" bgcolor="${t.pageBg}" style="${bgLock(t.pageBg)}">
${cardWrapOpen}
<table role="presentation" class="animate-card theme-card" width="600" cellspacing="0" cellpadding="0" border="0" bgcolor="${t.cardBg}" style="max-width:600px;width:100%;${bgLock(t.cardBg)}border:1px solid ${t.cardBorder};border-radius:16px;overflow:hidden;box-shadow:${t.cardShadow};">

<tr><td class="theme-header" bgcolor="${t.headerBg}" style="padding:22px 28px 18px 28px;${bgLock(t.headerBg)}border-bottom:1px solid ${t.headerBorder};">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>
<td align="left" valign="middle">
<img src="${escapeHtml(staticLogoUrl)}" alt="AssetCues" width="${HEADER_LOGO_WIDTH}" style="${LOGO_IMG_STYLE}width:${HEADER_LOGO_WIDTH}px;max-width:${HEADER_LOGO_WIDTH}px;height:auto;background:transparent;" />
</td>
<td align="right" valign="middle">
<span class="${badgeClass}" style="display:inline-block;padding:7px 16px;border-radius:999px;font-family:${FONT_STACK};font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;${badgeStyle}">${badgeLabel}</span>
</td>
</tr></table>
<div class="animate-shimmer" style="margin-top:16px;height:3px;border-radius:999px;"></div>
</td></tr>

${escalationRow}

<tr><td class="theme-card-cell" bgcolor="${t.cardBg}" style="padding:26px 28px 10px 28px;${bgLock(t.cardBg)}">
<div style="font-family:${FONT_STACK};font-size:10px;font-weight:600;color:${t.textMuted};text-transform:uppercase;letter-spacing:0.12em;margin-bottom:10px;">Jira Ticket</div>
<div style="font-family:${FONT_STACK};font-size:30px;font-weight:700;color:${t.textPrimary};line-height:1.15;letter-spacing:-0.02em;margin-bottom:8px;">${escapeHtml(data.issueKey)}</div>
<div style="font-family:${FONT_STACK};font-size:15px;font-weight:400;color:${t.textSecondary};line-height:1.55;">${escapeHtml(data.summary)}</div>
</td></tr>

<tr><td class="theme-card-cell" bgcolor="${t.cardBg}" style="padding:10px 28px 22px 28px;${bgLock(t.cardBg)}">
<table role="presentation" class="theme-breach" width="100%" cellspacing="0" cellpadding="0" border="0" style="${bgLock(breachBg)}border:1px solid ${breachBorder};border-radius:12px;border-left:4px solid ${breachAccent};">
<tr><td style="padding:20px 22px;">
<div style="font-family:${FONT_STACK};font-size:10px;font-weight:700;color:${breachAccent};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:8px;">Breach Details</div>
<div style="font-family:${FONT_STACK};font-size:16px;color:${breachTextColor};line-height:1.55;font-weight:500;">${escapeHtml(data.breachReason)}</div>
<div style="font-family:${FONT_STACK};font-size:12px;color:${t.textMuted};margin-top:10px;">${escapeHtml(data.activeBreach?.breachType)} breach · ${escapeHtml(data.breachStatus)}</div>
${breachProgressBar}
</td></tr></table>
</td></tr>

<tr><td class="theme-card-cell" bgcolor="${t.cardBg}" style="padding:0 28px 20px 28px;${bgLock(t.cardBg)}">
<table role="presentation" class="metric-grid" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>
<td class="metric-col" width="50%" style="padding:0 6px 12px 0;vertical-align:top;"><table role="presentation" class="theme-metric" width="100%" style="${bgLock(t.metricBg)}border:1px solid ${t.metricBorder};border-radius:12px;"><tr><td style="padding:15px 16px;"><div style="font-family:${FONT_STACK};font-size:9px;color:${t.textMuted};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:6px;font-weight:600;">Current Status</div><div style="font-family:${FONT_STACK};font-size:15px;font-weight:600;color:${t.textPrimary};">${escapeHtml(data.currentStatus)}</div></td></tr></table></td>
<td class="metric-col" width="50%" style="padding:0 0 12px 6px;vertical-align:top;"><table role="presentation" class="theme-metric" width="100%" style="${bgLock(t.metricBg)}border:1px solid ${t.metricBorder};border-radius:12px;"><tr><td style="padding:15px 16px;"><div style="font-family:${FONT_STACK};font-size:9px;color:${t.textMuted};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:8px;font-weight:600;">Priority</div><span style="font-family:${FONT_STACK};font-size:11px;font-weight:700;display:inline-block;padding:5px 12px;border-radius:999px;letter-spacing:0.02em;${priorityStyle(data.priority, t)}">${escapeHtml(data.priority)}</span></td></tr></table></td>
</tr><tr>
<td class="metric-col" width="50%" style="padding:0 6px 12px 0;vertical-align:top;"><table role="presentation" class="theme-time" width="100%" style="${bgLock(t.timeInStatusBg)}border:1px solid ${t.timeInStatusBorder};border-radius:12px;"><tr><td style="padding:15px 16px;"><div style="font-family:${FONT_STACK};font-size:9px;color:${t.textMuted};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:6px;font-weight:600;">Time in Status</div><div style="font-family:${FONT_STACK};font-size:28px;font-weight:700;color:${t.timeInStatusColor};letter-spacing:-0.02em;">${data.currentStatusDurationMin}<span style="font-size:13px;color:${t.textMuted};font-weight:500;margin-left:4px;">min</span></div></td></tr></table></td>
<td class="metric-col" width="50%" style="padding:0 0 12px 6px;vertical-align:top;"><table role="presentation" class="theme-sla" width="100%" style="${bgLock(t.slaLimitBg)}border:1px solid ${t.slaLimitBorder};border-radius:12px;"><tr><td style="padding:15px 16px;"><div style="font-family:${FONT_STACK};font-size:9px;color:${t.textMuted};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:6px;font-weight:600;">SLA Limit</div><div style="font-family:${FONT_STACK};font-size:28px;font-weight:700;color:${t.slaLimitColor};letter-spacing:-0.02em;">${slaLimitVal}<span style="font-size:13px;color:${t.textMuted};font-weight:500;margin-left:4px;">${slaLimitUnit}</span></div></td></tr></table></td>
</tr><tr>
<td class="metric-col" width="50%" style="padding:0 6px 0 0;vertical-align:top;"><table role="presentation" class="theme-metric" width="100%" style="${bgLock(t.metricBg)}border:1px solid ${t.metricBorder};border-radius:12px;"><tr><td style="padding:15px 16px;"><div style="font-family:${FONT_STACK};font-size:9px;color:${t.textMuted};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:6px;font-weight:600;">SLA Owner</div><div style="font-family:${FONT_STACK};font-size:14px;font-weight:600;color:${t.textPrimary};">${escapeHtml(data.slaOwner || 'N/A')}</div></td></tr></table></td>
<td class="metric-col" width="50%" style="padding:0 0 0 6px;vertical-align:top;"><table role="presentation" class="theme-metric" width="100%" style="${bgLock(t.metricBg)}border:1px solid ${t.metricBorder};border-radius:12px;"><tr><td style="padding:15px 16px;"><div style="font-family:${FONT_STACK};font-size:9px;color:${t.textMuted};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:6px;font-weight:600;">Assignee</div><div style="font-family:${FONT_STACK};font-size:14px;font-weight:600;color:${t.textPrimary};">${escapeHtml(data.assignee)}</div></td></tr></table></td>
</tr></table>
</td></tr>

<tr><td class="theme-card-cell" bgcolor="${t.cardBg}" style="padding:0 28px 20px 28px;${bgLock(t.cardBg)}"><table role="presentation" class="theme-timeline" width="100%" style="${bgLock(t.timelineBg)}border:1px solid ${t.timelineBorder};border-radius:12px;"><tr><td style="padding:17px 20px;${bgLock(t.timelineBg)}font-family:${FONT_STACK};font-size:13px;color:${t.textSecondary};line-height:1.9;">
<strong style="color:${t.textPrimary};font-weight:600;">Status entered:</strong> ${escapeHtml(data.currentStatusEnteredAtIST)} IST<br>
<strong style="color:${t.textPrimary};font-weight:600;">Flow time:</strong> ${data.totalFlowTimeMin} min<br>
<strong style="color:${t.textPrimary};font-weight:600;">Due date:</strong> ${escapeHtml(data.dueDate || 'Not set')}<br>
<strong style="color:${t.textPrimary};font-weight:600;">Revised due:</strong> ${escapeHtml(data.revisedDueDate || 'Not set')}<br>
<strong style="color:${t.textPrimary};font-weight:600;">Effective due:</strong> ${escapeHtml(data.effectiveDueDate || 'Not set')}<br>
<strong style="color:${t.textPrimary};font-weight:600;">Created:</strong> ${escapeHtml(data.createdIST)} &nbsp;·&nbsp; <strong style="color:${t.textPrimary};font-weight:600;">Updated:</strong> ${escapeHtml(data.updatedIST)}
</td></tr></table></td></tr>

<tr><td class="theme-card-cell" bgcolor="${t.cardBg}" style="padding:0 28px 22px 28px;${bgLock(t.cardBg)}">
<div style="font-family:${FONT_STACK};font-size:13px;font-weight:700;color:${t.textPrimary};margin-bottom:12px;letter-spacing:0.01em;">Status journey</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="${bgLock(t.cardBg)}border:1px solid ${t.tableBorder};border-radius:12px;overflow:hidden;">
<tr class="theme-table-head" style="${bgLock(t.tableHeaderBg)}">
<th align="left" style="padding:11px 12px;font-family:${FONT_STACK};font-weight:600;color:${t.textMuted};border-bottom:1px solid ${t.tableBorder};font-size:10px;text-transform:uppercase;letter-spacing:0.08em;">#</th>
<th align="left" style="padding:11px 8px;font-family:${FONT_STACK};font-weight:600;color:${t.textMuted};border-bottom:1px solid ${t.tableBorder};font-size:10px;text-transform:uppercase;letter-spacing:0.08em;">From</th>
<th align="left" style="padding:11px 8px;font-family:${FONT_STACK};font-weight:600;color:${t.textMuted};border-bottom:1px solid ${t.tableBorder};font-size:10px;text-transform:uppercase;letter-spacing:0.08em;">To</th>
<th align="left" style="padding:11px 8px;font-family:${FONT_STACK};font-weight:600;color:${t.textMuted};border-bottom:1px solid ${t.tableBorder};font-size:10px;text-transform:uppercase;letter-spacing:0.08em;">Duration</th>
<th align="left" style="padding:11px 8px;font-family:${FONT_STACK};font-weight:600;color:${t.textMuted};border-bottom:1px solid ${t.tableBorder};font-size:10px;text-transform:uppercase;letter-spacing:0.08em;">Limit</th>
<th align="left" style="padding:11px 12px;font-family:${FONT_STACK};font-weight:600;color:${t.textMuted};border-bottom:1px solid ${t.tableBorder};font-size:10px;text-transform:uppercase;letter-spacing:0.08em;">Breach</th>
</tr>
${buildStatusRows(data.detailedStatusFlow, t)}
</table>
</td></tr>

<tr><td class="theme-card-cell" bgcolor="${t.cardBg}" style="padding:0 28px 24px 28px;${bgLock(t.cardBg)}" align="center">
<a href="https://assetcues26.atlassian.net/browse/${escapeHtml(data.issueKey)}" style="display:inline-block;background:${t.ctaBg};color:#ffffff;text-decoration:none;font-family:${FONT_STACK};font-size:14px;font-weight:600;padding:13px 32px;border-radius:10px;box-shadow:${t.ctaShadow};letter-spacing:0.01em;">Open in Jira →</a>
</td></tr>

${logoAnimBlock}

<tr><td class="theme-footer" style="padding:16px 28px 20px 28px;${bgLock(t.footerBg)}border-top:1px solid ${t.cardBorder};font-family:${FONT_STACK};font-size:11px;color:${t.textFooter};line-height:1.75;text-align:center;">
© 2026 AssetCues Solutions Private Ltd. All rights reserved.<br>
AssetCues SLA Monitor · IST timezone · Durations in minutes<br>
Automated notification — do not reply<br>
This email was sent automatically by Assetcues AI Team
</td></tr>

</table>
${cardWrapClose}
</td></tr></table>
</body></html>`;
}

const config = $('Merge Config').first().json;
const data = {
  ...$input.item.json,
  emailTheme: config.emailTheme || $input.item.json.emailTheme,
  emailLogoUrl: config.emailLogoUrl || $input.item.json.emailLogoUrl,
  emailVideoUrl: config.emailVideoUrl || $input.item.json.emailVideoUrl,
  emailLogoGifUrl: config.emailLogoGifUrl || $input.item.json.emailLogoGifUrl,
  emailVideoPosterUrl: config.emailVideoPosterUrl || $input.item.json.emailVideoPosterUrl,
};

return {
  json: {
    ...data,
    emailHtml: buildEmailHtml(data),
  },
};
