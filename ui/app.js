/* Antibiotic of Choice — standalone build (offline-first, updatable) */
(function () {
  'use strict';

  // ---------- bundled data (fallback when offline) ----------
  var BUNDLED = {
    version: '1.2.0',
    checked: '18 Dec 2026',
    manifestUrl: 'https://raw.githubusercontent.com/sis-labs-eg/abx-data/main/manifest.json',
    sources: {
      cdiff:      { name: 'IDSA/SHEA 2021 focused update', href: 'https://www.idsociety.org/practice-guideline/clostridioides-difficile-2021-focused-update' },
      hapvap:     { name: 'ATS/IDSA 2016', href: 'https://www.idsociety.org/practice-guideline/hap_vap/' },
      sepsis:     { name: 'SCCM/ESICM 2026 Surviving Sepsis Campaign', href: 'https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026' },
      cuti:       { name: 'IDSA 2025 complicated UTI guideline', href: 'https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/' },
      meningitis: { name: 'WHO 2025 with IDSA 2004', href: 'https://www.ncbi.nlm.nih.gov/books/NBK614844/' },
      ie:         { name: 'AHA scientific statement, September 2026', href: 'https://www.ahajournals.org/doi/full/10.1161/CIR.0000000000001466' },
      ssti:       { name: 'IDSA 2014 skin and soft tissue guideline', href: 'https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/' },
      iai:        { name: 'IDSA/SIS 2010 with IDSA 2024', href: 'https://www.idsociety.org/practice-guideline/intra-abdominal-infections' },
      candidemia: { name: 'IDSA 2016 clinical practice guideline for candidiasis', href: 'https://www.idsociety.org/practice-guideline/candidiasis/' },
      pjp:        { name: 'NIH/CDC/HIVMA opportunistic infection guidelines, PCP section, updated 27 May 2026', href: 'https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-opportunistic-infections/pneumocystis-pneumonia' },
      influenza:  { name: 'IDSA 2018 influenza guideline', href: 'https://www.idsociety.org/practice-guideline/influenza/' },
      hsve:       { name: 'EAN/ESCMID 2026 encephalitis guideline (CMI 32:1996-2017)', href: 'https://www.clinicalmicrobiologyandinfection.org/article/S1198-743X(26)00123-0/pdf' },
      fn:         { name: 'IDSA 2010 febrile neutropenia guideline', href: 'https://www.idsociety.org/practice-guideline/neutropenic-patients-with-cancer/' },
      pji:        { name: 'IDSA 2013 prosthetic joint infection guideline', href: 'https://www.idsociety.org/practice-guideline/prosthetic-joint-infection' },
      vom:        { name: 'IDSA 2015 native vertebral osteomyelitis guideline', href: 'https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis' },
      prostatitis: { name: 'EAU guidelines on urological infections, March 2025', href: 'https://uroweb.org/guidelines/urological-infections' },
      cap:        { name: 'ATS/IDSA 2019 community-acquired pneumonia guideline', href: 'https://www.idsociety.org/practice-guideline/community-acquired-pneumonia-cap-in-adults' },
      crbsi:      { name: 'IDSA 2009 catheter-related bloodstream infection guideline', href: 'https://www.idsociety.org/practice-guideline/iv-catheter' },
      dfi:        { name: 'IWGDF/IDSA 2023 diabetes-related foot infection guideline', href: 'https://iwgdfguidelines.org/infection-guideline-2023/' },
      mould:      { name: 'IDSA 2016 aspergillosis guideline and ECMM 2019 mucormycosis guideline', href: 'https://www.ecmm.info/guidelines/mucormycosis-2019/' },
      aspiration: { name: 'SPILF 2025 aspiration pneumonia guideline', href: 'https://doi.org/10.1016/j.idnow.2025.105081' },
      obstetric:  { name: 'SOMANZ 2023 sepsis in pregnancy guideline', href: 'https://somanz.org/guidelines' },
      cmv:        { name: 'ECIL-7 2017 cytomegalovirus guideline', href: 'https://ecil-leukaemia.com/en/resources/publications' },
      amr:        { name: 'IDSA AMR guidance v4.0, 2024', href: 'https://www.idsociety.org/globalassets/idsa/practice-guidelines/amr-guidance/4.0/amr-guidance-4.0.pdf' },
      vanco:      { name: 'ASHP/IDSA 2020 vancomycin guideline — AUC-guided dosing', href: 'https://www.idsociety.org/practice-guideline/vancomycin/' }
    },
    infections: [
      { id: 'cdiff', label: 'Clostridioides difficile infection', edition: 'IDSA/SHEA 2021' },
      { id: 'hapvap', label: 'Hospital-acquired or ventilator-associated pneumonia', edition: 'ATS/IDSA 2016' },
      { id: 'sepsis', label: 'Sepsis and septic shock', edition: 'SCCM/ESICM 2026' },
      { id: 'cuti', label: 'Complicated urinary tract infection', edition: 'IDSA 2025' },
      { id: 'meningitis', label: 'Bacterial meningitis', edition: 'WHO 2025 + IDSA 2004' },
      { id: 'ie', label: 'Infective endocarditis', edition: 'AHA 2026' },
      { id: 'ssti', label: 'Skin and soft tissue infection', edition: 'IDSA 2014' },
      { id: 'iai', label: 'Complicated intra-abdominal infection', edition: 'IDSA/SIS 2010', cat: 'Bacterial' },
      { id: 'candidemia', label: 'Candidaemia and invasive candidiasis', edition: 'IDSA 2016', cat: 'Fungal' },
      { id: 'pjp', label: 'Pneumocystis pneumonia (PJP)', edition: 'OI guidelines, May 2026', cat: 'Fungal' },
      { id: 'influenza', label: 'Influenza, severe or hospitalised', edition: 'IDSA 2018', cat: 'Viral' },
      { id: 'hsve', label: 'HSV or VZV encephalitis', edition: 'EAN/ESCMID 2026', cat: 'Viral' },
      { id: 'fn', label: 'Febrile neutropenia, high risk', edition: 'IDSA 2010', cat: 'Low immunity' },
      { id: 'pji', label: 'Prosthetic joint infection', edition: 'IDSA 2013', cat: 'Bacterial' },
      { id: 'vom', label: 'Native vertebral osteomyelitis', edition: 'IDSA 2015', cat: 'Bacterial' },
      { id: 'prostatitis', label: 'Prostatitis and epididymitis', edition: 'EAU 2025', cat: 'Bacterial' },
      { id: 'cap', label: 'Community-acquired pneumonia', edition: 'ATS/IDSA 2019', cat: 'Bacterial' },
      { id: 'crbsi', label: 'Catheter-related bloodstream infection', edition: 'IDSA 2009', cat: 'Bacterial' },
      { id: 'dfi', label: 'Diabetes-related foot infection', edition: 'IWGDF/IDSA 2023', cat: 'Bacterial' },
      { id: 'mould', label: 'Mould-active antifungal therapy', edition: 'IDSA 2016 + ECMM 2019', cat: 'Fungal' },
      { id: 'aspiration', label: 'Aspiration pneumonia', edition: 'SPILF 2025', cat: 'Bacterial' },
      { id: 'obstetric', label: 'Sepsis in pregnancy', edition: 'SOMANZ 2023', cat: 'Bacterial' },
      { id: 'cmv', label: 'Cytomegalovirus', edition: 'ECIL-7 2017', cat: 'Viral' }
    ],
    notCovered: []
  };

  var BUNDLED_NOTICES = {
    version: '1.0', updated: '18 Dec 2026',
    notices: [
      { id: '2026-12-18-v210', date: '18 Dec 2026', kind: 'update', title: 'Version 2.10',
        body: 'Susceptibility safety: every agent starts at ND, any agent marked resistant in any culture is excluded from the regimen, and several cultures are compared together before an agent is offered. Fifty antibiotics are listed, image reading is improved, and the sepsis markers section folds.' }
    ]
  };
  var DATA = BUNDLED;
  var NOTICES = BUNDLED_NOTICES;

  var MDR = [
    { id: 'prior-org', label: 'Prior organisms and their susceptibilities in the last 12 months', src: 'IDSA AMR guidance v4.0, 2024' },
    { id: 'abx-3m', label: 'Antibiotic use in the last 3 months', src: 'IDSA AMR guidance v4.0, 2024' },
    { id: 'local-susc', label: 'Local susceptibility patterns', src: 'IDSA AMR guidance v4.0, 2024' },
    { id: 'severity', label: 'Severity of illness', src: 'IDSA AMR guidance v4.0, 2024' },
    { id: 'site', label: 'Site of infection', src: 'IDSA AMR guidance v4.0, 2024' },
    { id: 'pc-allergy', label: 'Severe penicillin allergy', src: 'IDSA AMR guidance v4.0, 2024' },
    { id: 'immuno', label: 'Severe immunocompromise', src: 'IDSA AMR guidance v4.0, 2024' },
    { id: 'renal', label: 'Chronic renal impairment', src: 'IDSA AMR guidance v4.0, 2024' },
    { id: 'nursing', label: 'Residence in a nursing home or long-term care facility', src: 'Tamma et al., CID 2023' },
    { id: 'device', label: 'Indwelling device or catheter', src: 'Tamma et al., CID 2023' },
    { id: 'dialysis', label: 'Chronic dialysis', src: 'Tamma et al., CID 2023' },
    { id: 'icu', label: 'Intensive care unit admission', src: 'Tamma et al., CID 2023' },
    { id: 'colonised', label: 'Previous colonisation with a multidrug-resistant organism', src: 'Tamma et al., CID 2023' },
    { id: 'travel', label: 'Travel to a high-prevalence area', src: 'Tamma et al., CID 2023' },
    { id: 'hap-ivabx', label: 'Intravenous antibiotics in the previous 90 days', src: 'ATS/IDSA 2016 HAP/VAP' },
    { id: 'hap-shock', label: 'Septic shock at the time of ventilator-associated pneumonia', src: 'ATS/IDSA 2016 HAP/VAP' },
    { id: 'hap-ards', label: 'Acute respiratory distress syndrome before ventilator-associated pneumonia', src: 'ATS/IDSA 2016 HAP/VAP' },
    { id: 'hap-rrt', label: 'Acute renal replacement therapy', src: 'ATS/IDSA 2016 HAP/VAP' },
    { id: 'hap-5d', label: 'Hospitalisation of 5 days or more before ventilator-associated pneumonia', src: 'ATS/IDSA 2016 HAP/VAP' }
  ];

  var KEY = 'abx.sources.v1';
  var NKEY = 'abx.notices.read.v1';
  var RAW = 'https://raw.githubusercontent.com/sis-labs-eg/abx-data/main/';
  var CDN = 'https://cdn.jsdelivr.net/gh/sis-labs-eg/abx-data@main/';
  var NOTICE_URLS = [RAW + 'notices.json', CDN + 'notices.json', 'notices.json'];
  var MANIFEST_URLS = [RAW + 'manifest.json', CDN + 'manifest.json', 'manifest.json'];

  // ---------- helpers ----------
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function num(v) { var n = parseFloat(v); return isNaN(n) ? null : n; }
  function mg(n) {
    var r = n >= 1000 ? Math.round(n / 50) * 50 : n >= 100 ? Math.round(n / 10) * 10 : Math.round(n / 5) * 5;
    return r + ' mg';
  }
  function newer(a, b) {
    var pa = String(a || '0').split('.').map(function (x) { return parseInt(x, 10) || 0; });
    var pb = String(b || '0').split('.').map(function (x) { return parseInt(x, 10) || 0; });
    for (var i = 0; i < Math.max(pa.length, pb.length); i++) {
      var x = pa[i] || 0, y = pb[i] || 0;
      if (x > y) return true;
      if (x < y) return false;
    }
    return false;
  }

  function src(id) { return DATA.sources[id] || { name: 'Review source', href: 'https://www.idsociety.org/guidelines/' }; }

  function crclOf(p) {
    if (p.crcl) return p.crcl;
    if (!p.scr || !p.age || !p.weight) return null;
    var base = ((140 - p.age) * p.weight) / (72 * p.scr);
    return p.sex === 'female' ? base * 0.85 : base;
  }

  function vanco(weight, crcl) {
    if (crcl >= 50) return { dose: mg(Math.min(15 * weight, 2000)) + ' IV', frequency: 'Every 12 hours, adjusted to AUC', warning: 'Aim for an AUC of 400 to 600 mg·h/L.' };
    return { dose: 'Loading dose ' + mg(Math.min(25 * weight, 3000)) + ' IV, then dose by levels', frequency: 'Interval set by AUC or trough levels', warning: 'CrCl below 50 mL/min: do not use a fixed interval.' };
  }
  function meropenem(crcl) {
    if (crcl > 50) return { dose: '1 g IV', frequency: 'Every 8 hours' };
    if (crcl >= 25) return { dose: '1 g IV', frequency: 'Every 12 hours' };
    return { dose: '500 mg IV', frequency: 'Every 24 hours' };
  }
  function pipTazo(crcl, pneumonia) {
    if (crcl > 40) return { dose: pneumonia ? '4.5 g IV' : '3.375 g IV', frequency: 'Every 6 hours' };
    if (crcl >= 20) return { dose: '3.375 g IV', frequency: 'Every 6 hours' };
    return { dose: '2.25 g IV', frequency: pneumonia ? 'Every 6 hours' : 'Every 8 hours' };
  }
  function aztreonam(crcl) {
    if (crcl > 30) return { dose: '2 g IV', frequency: 'Every 8 hours' };
    return { dose: 'Loading dose 2 g IV, then half that dose', frequency: 'Every 8 hours', warning: 'CrCl 30 mL/min or less: a half dose at the same interval, from the product label.' };
  }

  var CARBAPENEMS = ['meropenem', 'imipenem', 'ertapenem', 'doripenem'];
  function priorBarrier(p) {
    if (!p) return false;
    var agent = String(p.priorAgent || '').toLowerCase();
    return CARBAPENEMS.indexOf(agent) >= 0 && p.priorResponse === 'failed' && p.priorPipTazoSusc !== 'susceptible';
  }
  function priorDocumented(p) {
    if (!p) return false;
    var agent = String(p.priorAgent || '').toLowerCase();
    return CARBAPENEMS.indexOf(agent) >= 0 && p.priorResponse === 'failed' && p.priorPipTazoSusc === 'susceptible';
  }
  function failurePathwayCard() {
    return R('Treatment-failure pathway — no empiric step-down',
      'No piperacillin-tazobactam suggested', 'Review source', 'Review source',
      'A carbapenem has already failed and no confirmed susceptibility to piperacillin-tazobactam is recorded, so stepping down empirically is not shown. Take cultures before changing the agent, review the prior AST and colonisation history, secure source control, and follow the organism/gene resistance pathway. Empiric cover needs to be at least as broad as the failed carbapenem until results return.',
      'amr', { warning: 'De-escalation is narrowing after susceptibilities return — not an empiric move after failure.' });
  }
  var FACILITY_PROFILES = {
    'acinetobacter': 'Acinetobacter-dominant',
    'klebsiella-esbl': 'Klebsiella-ESBL dominant',
    'mrsa-high': 'MRSA prevalence high',
    'pseudomonas': 'Pseudomonas dominant'
  };
  function facilityLabel(p) { return (p && FACILITY_PROFILES[p.facility]) || ''; }
  function facilityMrsa(p) { return !!p && p.facility === 'mrsa-high'; }
  var NEPHROTOXINS = { 'pip-tazo': 'piperacillin-tazobactam', 'aminoglycoside': 'aminoglycoside', 'contrast': 'IV contrast dye', 'amphotericin': 'amphotericin B' };
  function renalRisk(p) {
    var out = { rising: false, elevated: false, nephro: [], atRisk: false };
    if (!p) return out;
    var scr = num(p.scr), base = num(p.scrBase);
    if (p.scrTrend === 'rising') out.rising = true;
    if (scr != null && base != null && base > 0 && scr >= base * 1.5 && scr - base >= 0.3) out.rising = true;
    if (scr != null && scr >= 1.2) out.elevated = true;
    (p.nephro || []).forEach(function (id) { if (NEPHROTOXINS[id]) out.nephro.push(NEPHROTOXINS[id]); });
    out.atRisk = out.rising || out.nephro.length > 0;
    return out;
  }
  function vancoWarning(p, base) {
    var risk = renalRisk(p);
    var parts = [];
    if (risk.rising) parts.push('creatinine is rising');
    else if (risk.elevated) parts.push('creatinine is elevated');
    if (risk.nephro.length) parts.push('nephrotoxic co-medication recorded: ' + risk.nephro.join(', '));
    if (!parts.length) return base;
    return (base ? base + ' ' : '') + 'Nephrotoxicity risk — ' + parts.join('; ') + ': monitor AUC (target 400–600 mg·h/L, ASHP/IDSA 2020), review levels and hydration, and prefer a site-appropriate alternative when one fits — linezolid for pneumonia; daptomycin only for non-pneumonia infection.';
  }

  function R(agent, dose, frequency, duration, why, sourceId, extra) {
    var s = src(sourceId);
    var r = { agent: agent, dose: dose, frequency: frequency, duration: duration, why: why, source: s.name, href: s.href };
    if (extra) for (var k in extra) r[k] = extra[k];
    return r;
  }

  // ---------- empiric regimens ----------
  function empiric(id, p, weight, crcl) {
    var s = src(id);

    if (id === 'cdiff') {
      if (p.severity === 'fulminant') return R('Vancomycin oral, with intravenous metronidazole',
        'Vancomycin 500 mg by mouth or nasogastric tube, plus metronidazole 500 mg IV',
        'Vancomycin four times daily, metronidazole every 8 hours', '10 days, reviewed daily',
        'Fulminant disease takes high-dose oral vancomycin plus intravenous metronidazole. Fidaxomicin was not studied in fulminant disease.', id);
      if (p.severity === 'recurrence') return R('Fidaxomicin, extended-pulsed',
        '200 mg by mouth twice daily for 5 days, then 200 mg once daily on alternate days',
        'Twice daily, then alternate days', '25 days',
        'For a recurrence fidaxomicin reduces further recurrence compared with a standard vancomycin course.', id);
      return R('Fidaxomicin', '200 mg by mouth twice daily', 'Twice daily', '10 days',
        'For an initial episode fidaxomicin is preferred (conditional recommendation). Oral vancomycin 125 mg four times daily for 10 days remains acceptable where fidaxomicin is unavailable.',
        id, { warning: 'No renal adjustment: both drugs act in the gut.' });
    }

    if (id === 'sepsis') {
      return R('Timing and coverage decision, no single regimen',
        p.sepsis ? 'Antimicrobials now, within one hour of recognition' : 'Antimicrobials within one hour if sepsis is probable; within three hours if only possible',
        p.risk ? 'Cover the resistant organism the patient is known to carry' : 'Standard cover for the source, no broad resistant-organism cover',
        'Shorter course when source control is adequate, with procalcitonin plus clinical review',
        'The 2026 guideline sets timing, coverage, de-escalation and duration but no regimen table. Pick the source card for the agent. De-escalate once susceptibility returns, and also when no pathogen is found.',
        id, { warning: 'Blood cultures before the first dose when it does not delay treatment. Prolonged beta-lactam infusion.' });
    }

    if (id === 'hapvap') {
      var v = vanco(weight, crcl), m = meropenem(crcl);
      var mrsaRisk = p.risk || facilityMrsa(p);
      if (p.allergy === 'anaphylaxis') {
        var az = aztreonam(crcl);
        return R('Aztreonam' + (mrsaRisk ? ' with vancomycin' : ''), 'Aztreonam ' + az.dose + (mrsaRisk ? ', vancomycin ' + v.dose : ''),
          'Aztreonam ' + az.frequency.toLowerCase() + (mrsaRisk ? '; vancomycin ' + v.frequency.toLowerCase() : ''),
          '7 days for VAP and HAP, extended if the response is slow',
          'With a severe penicillin reaction a beta-lactam is avoided. Aztreonam is the guideline alternative for gram-negative cover and leaves the gram-positive side to vancomycin; a carbapenem such as meropenem ' + m.dose + ' ' + m.frequency.toLowerCase() + ' is the other option once cross-reactivity has been considered.' + (facilityLabel(p) ? ' Facility profile: ' + facilityLabel(p) + ' — confirm this empiric choice against the local antibiogram.' : ''),
          id, { warning: mrsaRisk ? vancoWarning(p, v.warning) : az.warning });
      }
      if (priorBarrier(p)) return failurePathwayCard();
      var pt = pipTazo(crcl, true);
      var why = '';
      if (mrsaRisk) {
        why = (p.risk ? 'MRSA risk factors justify adding vancomycin or linezolid.' : 'The facility profile records high MRSA prevalence, so empiric MRSA cover is added — confirm against the local antibiogram before relying on it.')
          + ' Meropenem ' + m.dose + ' ' + m.frequency.toLowerCase() + ' covers resistant gram-negative organisms.';
      } else {
        why = 'Without MRSA risk factors the guideline advises against routine MRSA coverage. Meropenem is the carbapenem alternative.';
      }
      if (facilityLabel(p) && p.facility !== 'mrsa-high') why += ' Facility profile: ' + facilityLabel(p) + ' — confirm empiric gram-negative cover against the local antibiogram; a unit antibiogram (ICU-specific where possible) should drive this choice.';
      if (priorDocumented(p)) why += ' Prior carbapenem failure is recorded, but confirmed AST susceptibility to piperacillin-tazobactam is also recorded, so this is a documented AST-based de-escalation, not an empiric step-down.';
      return R('Piperacillin-tazobactam' + (mrsaRisk ? ' with vancomycin' : ''),
        pt.dose + (mrsaRisk ? ', vancomycin ' + v.dose : ''),
        pt.frequency + (mrsaRisk ? '; vancomycin ' + v.frequency.toLowerCase() : ''),
        '7 days for VAP and HAP, extended if the response is slow',
        why,
        id, { warning: mrsaRisk ? vancoWarning(p, v.warning) : undefined });
    }

    if (id === 'cuti') {
      if (p.allergy === 'anaphylaxis') {
        var a2 = aztreonam(crcl);
        return R('Aztreonam', a2.dose, a2.frequency, '7 days, longer if bacteraemic and slow to respond',
          'A severe penicillin reaction rules out a cephalosporin, so the gram-negative cover moves to aztreonam, which the guideline lists as an alternative.',
          id, { warning: a2.warning });
      }
      if (!p.sepsis && !p.risk) return R('Levofloxacin',
        crcl >= 50 ? '750 mg once daily' : crcl >= 20 ? '750 mg once, then every 48 hours' : '750 mg once, then 500 mg every 48 hours',
        crcl >= 50 ? 'Once daily' : 'Every 48 hours after the first dose', '5 to 7 days',
        'A fluoroquinolone is first-line for complicated UTI without sepsis when none was used in the past 12 months.',
        id, { warning: 'Avoid a fluoroquinolone after exposure in the past 12 months.' });
      return R('Ceftriaxone', '1 to 2 g IV once daily', 'Once daily',
        p.sepsis ? '7 days, longer if bacteraemic and slow to respond' : '7 days',
        'A third- or fourth-generation cephalosporin is first-line, with piperacillin-tazobactam, a carbapenem or a fluoroquinolone as alternatives. In septic shock cover 90 percent or more of local isolates.',
        id, { warning: 'No renal adjustment for ceftriaxone unless hepatic and renal failure coexist.' });
    }

    if (id === 'meningitis') {
      var vm = vanco(weight, crcl);
      var listeria = (p.age != null && p.age >= 50) || p.immuno;
      var anaph = p.allergy === 'anaphylaxis';
      var backbone = anaph ? 'Meropenem' : 'Ceftriaxone';
      var out = R(backbone + (p.risk ? ' and vancomycin' : ''),
        (anaph ? 'Meropenem 2 g IV every 8 hours' : 'Ceftriaxone 2 g IV every 12 hours') + (p.risk ? ', vancomycin ' + vm.dose : ''),
        p.risk ? 'Vancomycin ' + vm.frequency.toLowerCase() : (anaph ? 'Meropenem every 8 hours' : 'Ceftriaxone every 12 hours'),
        p.severity === 'pneumococcus' ? '10 to 14 days' : '7 days',
        (anaph ? 'With a severe penicillin reaction the cephalosporin is replaced by meropenem, which IDSA 2004 lists as an alternative and doses at 6 g a day in three doses; Listeria cover then moves to trimethoprim-sulfamethoxazole at 10 to 20 mg/kg a day of the trimethoprim component in divided doses. '
               : 'A third-generation cephalosporin is the backbone. ') +
        'Ampicillin is added to cover Listeria monocytogenes: IDSA 2004 names age over 50 years and cell-mediated immunodeficiency, and WHO 2025 names age over 60 years, pregnancy and immunocompromised state. Vancomycin is added where resistant pneumococcus is prevalent. Dexamethasone is given before or with the first dose in suspected pneumococcal meningitis; its regimen is not entered yet.',
        id, { warning: 'Maximum intravenous doses, higher than for other infections.' });
      out.source = s.name + ', with the IDSA 2004 dosage and duration tables';
      if (listeria) out.addOn = anaph
        ? { agent: 'Trimethoprim-sulfamethoxazole', dose: 'Trimethoprim ' + mg(5 * weight) + ' IV per dose, with sulfamethoxazole in the 1 to 5 ratio', frequency: 'Every 6 hours', duration: '21 days when Listeria is confirmed', note: crcl < 30 ? 'CrCl below 30 mL/min: half the dose, from the product label.' : undefined }
        : { agent: 'Ampicillin', dose: 'Ampicillin 2 g IV every 4 hours (12 g a day)', frequency: 'Every 4 hours', duration: '21 days when Listeria is confirmed', note: crcl < 30 ? 'No firm renal band for ampicillin is loaded here. Below CrCl 30 mL/min, extend the interval and review the product label.' : undefined };
      return out;
    }

    if (id === 'ie') {
      var vi = vanco(weight, crcl);
      if (p.allergy === 'anaphylaxis') return R('Vancomycin', mg(Math.min(30 * weight, 4000)) + ' IV per day in two doses',
        crcl >= 50 ? 'Every 12 hours' : 'Loading dose, then AUC or levels', '6 weeks',
        'With a severe penicillin reaction, vancomycin replaces the beta-lactam.', id, { warning: vi.warning });
      if (p.allergy === 'penicillin') return R('Cefazolin', '2 g IV',
        crcl > 54 ? 'Every 8 hours' : crcl >= 35 ? 'Every 8 hours or longer' : crcl >= 11 ? '1 g every 12 hours' : '1 g every 18 to 24 hours',
        '6 weeks', 'For a non-anaphylactic penicillin allergy cefazolin is the AHA alternative to nafcillin.',
        id, { warning: 'Renal bands from the product label.' });
      return R(p.valve === 'prosthetic' ? 'Nafcillin or oxacillin, with rifampicin and gentamicin' : 'Nafcillin or oxacillin',
        '2 g IV' + (p.valve === 'prosthetic' ? ', rifampicin 900 mg once daily, gentamicin ' + mg(3 * weight) + ' per day' : ''),
        p.valve === 'prosthetic' ? 'Every 4 hours; gentamicin for 2 weeks' : 'Every 4 hours', '6 weeks',
        'Empiric cover for native-valve endocarditis is an antistaphylococcal penicillin. A prosthetic valve adds rifampicin and gentamicin for the first two weeks.',
        id, { warning: crcl < 30 ? 'CrCl below 30 mL/min: dose gentamicin by levels.' : undefined });
    }

    if (id === 'ssti') {
      if (p.severity === 'abscess') return R('Trimethoprim-sulfamethoxazole after drainage', '800/160 mg by mouth',
        crcl > 30 ? 'Every 12 hours' : crcl >= 15 ? 'Every 12 hours at half the dose' : 'Not recommended below CrCl 15',
        '5 to 7 days, reviewed', 'An abscess is drained first. Antibiotics are added for systemic signs or MRSA risk.',
        id, { warning: 'Renal bands from the product label.' });
      var vs = vanco(weight, crcl);
      if (p.allergy === 'anaphylaxis') return R('Vancomycin with clindamycin',
        'Vancomycin ' + vs.dose + ', clindamycin 600 mg IV', 'Vancomycin every 12 hours; clindamycin every 8 hours',
        p.severity === 'necrotising' ? 'Until source control and clinical recovery' : '5 days for cellulitis, extended if not improving',
        'A severe penicillin reaction rules out piperacillin-tazobactam, so clindamycin is added to vancomycin for streptococcal and anaerobic cover.',
        id, { warning: 'Gram-negative cover is not included in this combination. For necrotising infection, review the source for a penicillin-free broad-spectrum regimen.' + (vs.warning ? ' ' + vs.warning : '') });
      var pt2 = pipTazo(crcl, false);
      return R('Vancomycin with piperacillin-tazobactam', 'Vancomycin ' + vs.dose + ', piperacillin-tazobactam ' + pt2.dose,
        'Vancomycin every 12 hours; piperacillin-tazobactam ' + pt2.frequency.toLowerCase(),
        p.severity === 'necrotising' ? 'Until source control and clinical recovery' : '5 days for cellulitis, extended if not improving',
        'Severe or necrotising infection takes vancomycin plus broad gram-negative cover, with urgent surgery for necrotising disease.',
        id, { warning: vs.warning });
    }

    if (id === 'iai') {
      if (p.severity === 'mild') return R('Ceftriaxone with metronidazole', 'Ceftriaxone 2 g IV once daily, metronidazole 500 mg IV',
        'Metronidazole every 8 hours', '4 to 7 days from adequate source control',
        'Community-acquired infection of mild to moderate severity takes a third-generation cephalosporin with anaerobic cover.',
        id, { warning: 'No renal adjustment for either agent.' });
      if (p.allergy !== 'none') {
        var mm = meropenem(crcl);
        return R('Meropenem', mm.dose, mm.frequency, '4 to 7 days from adequate source control',
          'A carbapenem covers gram-negative and anaerobic organisms when a penicillin cannot be used.',
          id, { warning: 'Renal bands from the product label.' });
      }
      var pt3 = pipTazo(crcl, false), v3 = vanco(weight, crcl), hca = p.severity === 'healthcare';
      return R(hca ? 'Piperacillin-tazobactam with vancomycin' : 'Piperacillin-tazobactam',
        pt3.dose + (hca ? ', vancomycin ' + v3.dose : ''),
        pt3.frequency + (hca ? '; vancomycin every 12 hours' : ''),
        '4 to 7 days from adequate source control',
        hca ? 'Healthcare-associated infection needs broad gram-negative cover plus MRSA cover until cultures return.'
            : 'Severe or high-risk community infection takes broad gram-negative and anaerobic cover.',
        id, { warning: hca ? v3.warning : undefined });
    }


    if (id === 'candidemia') {
      var cand = p.immuno
        ? 'An echinocandin is first-line in neutropenic patients too: caspofungin 70 mg loading then 50 mg daily, micafungin 100 mg daily, or anidulafungin 200 mg loading then 100 mg daily.'
        : 'An echinocandin is first-line: caspofungin 70 mg loading then 50 mg daily, micafungin 100 mg daily, or anidulafungin 200 mg loading then 100 mg daily.';
      return R('Caspofungin (echinocandin)', '70 mg IV loading dose, then 50 mg IV daily', 'Once daily',
        '2 weeks after documented clearance from blood cultures and resolution of symptoms',
        cand + ' Micafungin 100 mg daily and anidulafungin 200 mg loading then 100 mg daily are equivalent options. Fluconazole 800 mg (12 mg/kg) loading then 400 mg (6 mg/kg) daily is the step-down once the patient is stable, the isolate is susceptible and repeat blood cultures are negative. Remove a central venous catheter when it is the presumed source.',
        id, { warning: 'Follow-up blood cultures every day or every other day until clearance, and a dilated eye examination in the first week.' });
    }

    if (id === 'pjp') {
      var tmpDose = Math.round(17.5 * weight);
      var severe = p.severity === 'pjpsevere';
      var out = R('Trimethoprim-sulfamethoxazole',
        'Trimethoprim ' + tmpDose + ' mg IV per day (15 to 20 mg/kg a day of the trimethoprim component), with sulfamethoxazole in the 1 to 5 ratio',
        'Divided every 6 or 8 hours', '21 days',
        'TMP-SMX is the preferred regimen at 15 to 20 mg/kg a day of the trimethoprim component, intravenous while severe and oral after improvement. Alternatives are clindamycin plus primaquine, or atovaquone 750 mg twice daily by mouth.',
        id, { warning: 'Half the dose if CrCl is 30 to 50 mL/min; avoid if CrCl is under 15 unless the benefit outweighs the risk. Monitor potassium and renal function.' });
      if (severe) out.addOn = {
        agent: 'Prednisone (adjunctive corticosteroid)',
        dose: '40 mg by mouth twice daily for 5 days, then 40 mg once daily for 5 days, then 20 mg once daily for 11 days',
        frequency: 'Twice daily, then once daily',
        duration: '21 days, started within 72 hours of the first dose',
        note: 'Indicated when PaO2 is under 70 mmHg at room air or the alveolar-arterial gradient is 35 mmHg or more. Intravenous methylprednisolone can be given at 80 percent of the prednisone dose.'
      };
      return out;
    }

    if (id === 'influenza') {
      return R('Oseltamivir', '75 mg by mouth', 'Twice daily',
        p.immuno ? '5 days, extended when the illness is severe or the patient is immunocompromised' : '5 days',
        'Start a single neuraminidase inhibitor as soon as possible; do not use higher-than-approved doses for seasonal influenza. Longer treatment is considered in severe or immunocompromising illness. Inhaled zanamivir or intravenous peramivir are the alternatives.',
        id, { warning: 'Renal dosing: 30 mg twice daily if CrCl is 30 to 60 mL/min, 30 mg once daily if CrCl is 10 to 30 mL/min.' });
    }

    if (id === 'hsve') {
      return R('Aciclovir', mg(10 * weight) + ' IV per dose (10 mg/kg)', 'Every 8 hours',
        p.immuno ? '21 days, or longer if the patient has not improved' : 'At least 14 days; extend to 21 days if not improving',
        'Intravenous aciclovir is started as soon as encephalitis is suspected and continued until herpes is excluded. For proven HSV encephalitis a minimum of 14 days is given; 21 days or more is considered when the patient has not improved, is worse, or is immunocompromised. Proven VZV encephalitis takes the same 10 mg/kg three times daily.',
        id, { warning: 'Reduce the dose in renal impairment and keep the patient well hydrated. If disease progresses on aciclovir, look for another cause before assuming resistance.' });
    }

    if (id === 'fn') {
      var feb = pipTazo(crcl, false);
      var cef = crcl > 60 ? { dose: '2 g IV', frequency: 'Every 8 hours' } : crcl >= 30 ? { dose: '2 g IV', frequency: 'Every 12 hours' } : { dose: '2 g IV', frequency: 'Every 24 hours' };
      var mer = meropenem(crcl);
      return R('Anti-pseudomonal beta-lactam monotherapy', 'Cefepime ' + cef.dose + ' ' + cef.frequency.toLowerCase() + ', or piperacillin-tazobactam ' + feb.dose + ' ' + feb.frequency.toLowerCase() + ', or meropenem ' + mer.dose + ' ' + mer.frequency.toLowerCase(),
        'As above, from the first dose', 'Until the neutrophil count recovers and the patient has been afebrile for 48 hours, with a minimum of 7 days',
        'High-risk febrile neutropenia takes intravenous monotherapy with an anti-pseudomonal beta-lactam: cefepime, piperacillin-tazobactam, or a carbapenem. Vancomycin is not part of the routine initial regimen; it is added for suspected catheter-related infection, skin or soft tissue infection, pneumonia, hypotension, or a known resistant organism.',
        id, { warning: 'Doses here follow the product labels and renal bands; the guideline names the agents but not the milligrams.' });
    }



    if (id === 'vom') {
      var vv = vanco(weight, crcl);
      if (p.organism === 'MRSA' || p.organism === 'Coagulase-negative staphylococcus') {
        return R('Vancomycin', vv.dose + ' (15 to 20 mg/kg)', 'Every 12 hours, consider a loading dose and monitor levels',
          '6 weeks', 'For oxacillin-resistant staphylococcal vertebral osteomyelitis the guideline recommends vancomycin 15 to 20 mg/kg every 12 hours, with daptomycin 6 to 8 mg/kg every 24 hours or linezolid 600 mg every 12 hours as alternatives.',
          id, { warning: vv.warning });
      }
      return R('Nafcillin or oxacillin', '1.5 to 2 g IV every 4 to 6 hours, or a continuous infusion',
        'Every 4 to 6 hours', '6 weeks',
        'For oxacillin-susceptible staphylococcal vertebral osteomyelitis the guideline recommends nafcillin or oxacillin, with vancomycin 15 to 20 mg/kg every 12 hours, daptomycin 6 to 8 mg/kg, linezolid 600 mg or levofloxacin 500 to 750 mg as alternatives. Penicillin G 20 to 24 million units a day covers enterococci.',
        id, { warning: 'Six weeks is the guideline duration; get tissue or blood cultures before starting and involve spine surgery when there is instability or an abscess.' });
    }

    if (id === 'prostatitis') {
      if (p.severity === 'epididymitis') {
        return R('Ceftriaxone with doxycycline', 'Ceftriaxone 1 g IM or IV as a single dose, then doxycycline 200 mg by mouth once, then 100 mg twice daily',
          'Single dose, then twice daily', '10 to 14 days',
          'Sexually active men with acute epididymitis take a single dose of ceftriaxone plus doxycycline. Men who are not sexually active take a single agent: levofloxacin 500 mg once daily, or trimethoprim-sulfamethoxazole 160/800 mg twice daily, for 10 to 14 days.',
          id);
      }
      if (p.severity === 'abp') {
        return R('Broad-spectrum parenteral therapy', 'A broad-spectrum penicillin, a third-generation cephalosporin or a fluoroquinolone at the high parenteral dose, with or without an aminoglycoside',
          'Per the chosen agent', '2 to 4 weeks in total, switching to oral once infection markers normalise',
          'Acute bacterial prostatitis takes high-dose parenteral bactericidal therapy, with an aminoglycoside added for initial therapy if needed, then oral therapy to complete two to four weeks.',
          id, { warning: 'Drain any prostatic abscess; do not massage the prostate.' });
      }
      return R('Fluoroquinolone', 'Optimal oral daily dose of a fluoroquinolone', 'Once daily', '4 to 6 weeks',
        'Chronic bacterial prostatitis takes a fluoroquinolone for four to six weeks. Doxycycline 100 mg twice daily for 10 days covers Chlamydia, azithromycin 500 mg daily for up to 3 weeks covers Chlamydia, and metronidazole 500 mg three times daily for 14 days covers Trichomonas.',
        id);
    }


    if (id === 'cap') {
      if (p.setting === 'inpatient' || p.severity === 'severe') {
        return R('Beta-lactam with a macrolide', 'Ceftriaxone 1 to 2 g daily, or cefotaxime 1 to 2 g every 8 hours, or ampicillin-sulbactam 1.5 to 3 g every 6 hours, or ceftaroline 600 mg every 12 hours, plus azithromycin 500 mg daily or clarithromycin 500 mg twice daily',
          'Once daily plus once daily', '5 days minimum, guided by clinical stability',
          'For hospitalised adults with severe community-acquired pneumonia the guideline pairs a beta-lactam with a macrolide, or gives fluoroquinolone monotherapy: levofloxacin 750 mg daily or moxifloxacin 400 mg daily. Add vancomycin 15 mg/kg every 12 hours or linezolid 600 mg every 12 hours when MRSA is a concern.',
          id, { warning: 'Duration is at least 5 days and only stops once the patient is clinically stable; cover MRSA only with a documented risk factor.' });
      }
      if (p.comorbid === 'yes') {
        return R('Amoxicillin-clavulanate with a macrolide or doxycycline', 'Amoxicillin-clavulanate 875/125 mg twice daily (or 500/125 mg three times daily), plus azithromycin 500 mg on day one then 250 mg daily, or doxycycline 100 mg twice daily',
          'Twice daily plus once daily', '5 days minimum',
          'Outpatients with comorbidities take a beta-lactam plus a macrolide or doxycycline, or fluoroquinolone monotherapy: levofloxacin 750 mg, moxifloxacin 400 mg or gemifloxacin 320 mg daily.',
          id);
      }
      return R('Amoxicillin', 'Amoxicillin 1 g three times daily',
        'Three times daily', '5 days minimum',
        'Healthy outpatients without comorbidities take amoxicillin 1 g three times daily, or doxycycline 100 mg twice daily, or azithromycin 500 mg on day one then 250 mg daily, or clarithromycin 500 mg twice daily. Monotherapy with levofloxacin 750 mg, moxifloxacin 400 mg or gemifloxacin 320 mg daily is the alternative.',
        id);
    }

    if (id === 'crbsi') {
      var cv = vanco(weight, crcl);
      if (p.organism === 'MRSA' || p.organism === 'Coagulase-negative staphylococcus') {
        return R('Vancomycin', cv.dose + ' (15 mg/kg) every 12 hours', 'Every 12 hours, adjust to levels',
          '7 to 14 days from the first negative blood culture',
          'For MRSA catheter-related bloodstream infection the guideline recommends vancomycin 15 mg/kg every 12 hours, with daptomycin 6 to 8 mg/kg per day or linezolid 600 mg every 12 hours as alternatives. Remove the catheter when the infection is complicated or the organism is difficult to clear.',
          id, { warning: cv.warning });
      }
      if (p.organism === 'Enterococcus species') {
        return R('Ampicillin', 'Ampicillin 2 g every 4 to 6 hours, or vancomycin 15 mg/kg every 12 hours; add gentamicin 1 mg/kg every 8 hours for endocarditis',
          'Every 4 to 6 hours', '7 to 14 days',
          'Ampicillin-susceptible enterococcal catheter infection takes ampicillin or vancomycin; ampicillin plus gentamicin 1 mg/kg every 8 hours is used for endocarditis. Vancomycin-resistant strains take linezolid 600 mg every 12 hours or daptomycin 6 mg/kg per day.',
          id);
      }
      if (p.organism === 'Escherichia coli') {
        return R('Ceftriaxone', 'Ceftriaxone 1 to 2 g daily, or ertapenem 1 g daily when the strain is ESBL positive',
          'Once daily', '7 to 14 days',
          'For Gram-negative catheter infection the guideline uses a third-generation cephalosporin such as ceftriaxone 1 to 2 g daily when the strain is ESBL negative, and a carbapenem when it is ESBL positive: ertapenem 1 g daily, imipenem 500 mg every 6 hours, or meropenem 1 g every 8 hours.',
          id);
      }
      return R('Vancomycin (empirical)', cv.dose + ' (15 mg/kg) every 12 hours',
        'Every 12 hours', 'Until the organism is known, then pathogen-directed therapy for 7 to 14 days',
        'Empirical therapy for catheter-related bloodstream infection is vancomycin 15 mg/kg every 12 hours, adjusted to levels, until the organism and its susceptibilities are known. Remove the catheter when it is no longer needed or the infection does not clear.',
        id, { warning: cv.warning + ' Obtain paired blood cultures from the catheter and a peripheral vein before starting.' });
    }


    if (id === 'dfi') {
      if (p.severity === 'severe') {
        return R('Piperacillin-tazobactam', 'Dose per the product label; the guideline table names the agent and duration',
          'Per the label', '2 to 4 weeks for moderate or severe soft tissue infection',
          'For moderate or severe diabetes-related foot infection the guideline proposes a beta-lactam/beta-lactamase inhibitor such as piperacillin-tazobactam or amoxicillin-clavulanate, or a second or third generation cephalosporin. Add vancomycin, linezolid or daptomycin when MRSA risk factors are present, and a carbapenem when ESBL-producing organisms are suspected. Osteomyelitis with dead bone needs 6 weeks after resection.',
          id, { warning: 'The guideline table sets the agent and the duration, not a milligram dose: take the dose from the product label. Debridement and offloading are part of the treatment.' });
      }
      return R('Cephalexin', 'Dose per the product label; the guideline table names the agent and duration',
        'Per the label', '1 to 2 weeks for mild soft tissue infection, 10 days after surgical debridement',
        'Mild diabetes-related foot infection without complicating features is treated with a penicillinase-resistant penicillin such as cloxacillin or a first generation cephalosporin such as cephalexin. Penicillin allergy takes clindamycin, a fluoroquinolone, trimethoprim-sulfamethoxazole or doxycycline; recent antibiotic exposure takes amoxicillin-clavulanate or ampicillin-sulbactam.',
        id, { warning: 'The guideline table gives the agent and duration only; the milligram dose comes from the product label.' });
    }

    if (id === 'mould') {
      if (p.severity === 'severe') {
        return R('Liposomal amphotericin B', '5 to 10 mg/kg once daily from day one; 10 mg/kg daily for brain involvement, transplant recipients or pre-existing renal compromise',
          'Once daily', 'Until the infection resolves and immunity recovers; the aspergillosis guideline gives a minimum of 6 to 12 weeks',
          'Suspected or confirmed mucormycosis is an emergency: urgent surgical debridement with clean margins plus immediate high-dose liposomal amphotericin B. Isavuconazole 3 x 200 mg on days 1 and 2 then 200 mg daily, or posaconazole 2 x 300 mg on day 1 then 300 mg daily, are the alternatives; posaconazole oral suspension is 4 x 200 mg daily.',
          id, { warning: 'Do not escalate slowly. Debridement is part of the treatment, not an adjunct.' });
      }
      return R('Voriconazole', 'Dose per the product label; the guideline names voriconazole as primary treatment',
        'Twice daily', 'A minimum of 6 to 12 weeks for invasive pulmonary aspergillosis',
        'Invasive aspergillosis is treated primarily with voriconazole, with isavuconazole or liposomal amphotericin B as alternatives, for a minimum of 6 to 12 weeks depending on the degree of immunosuppression. Therapeutic drug monitoring is recommended for voriconazole.',
        id, { warning: 'The 2016 guideline summary names the agents and the 6 to 12 week duration but not milligram doses: take those from the product label.' });
    }


    if (id === 'aspiration') {
      return R('Amoxicillin-clavulanate', '1 g of amoxicillin (as 1 g/125 mg) every 8 hours by mouth, or intravenously if severe',
        'Every 8 hours', '5 days when the clinical course is favourable',
        'The first-line treatment for aspiration pneumonia is amoxicillin-clavulanate. When penicillin allergy or no oral or intravenous route rules it out, ceftriaxone 1 g subcutaneously once daily. True severe beta-lactam allergy takes co-trimoxazole 800/160 mg every 8 hours. If treatment fails at 72 hours, piperacillin-tazobactam 4 g/500 mg every 8 hours.',
        id, { warning: 'Renal dosing: creatinine clearance 10 to 30 ml/min gives a 1 g loading dose then 0.5 g every 8 hours; below 10 ml/min, 1 g then 0.5 g every 24 hours. Anaerobic cover is only added for empyema or abscess.' });
    }

    if (id === 'obstetric') {
      if (p.setting === 'inpatient' || p.severity === 'severe') {
        return R('Piperacillin-tazobactam', '4 g/500 mg intravenously every 8 hours, with an aminoglycoside such as gentamicin 4 to 7 mg/kg as a first dose when Gram-negative cover is needed',
          'Every 8 hours', 'Guided by the source and clinical response; review at 48 to 72 hours',
          'For hospital-acquired sepsis in pregnancy the guideline gives piperacillin-tazobactam 4 g/500 mg every 8 hours, adding a first dose of gentamicin 4 to 7 mg/kg when local resistance patterns allow. Penicillin hypersensitivity takes ciprofloxacin 400 mg every 8 hours plus vancomycin 25 to 30 mg/kg as a loading dose.',
          id, { warning: 'Deliver the baby and control the source alongside antibiotics. Seek local specialist advice early.' });
      }
      return R('Amoxicillin with gentamicin and metronidazole', 'Amoxicillin or ampicillin 2 g intravenously every 6 hours, plus gentamicin 4 to 7 mg/kg as a first dose, plus metronidazole 500 mg intravenously every 12 hours',
        'Every 6 hours', 'Guided by the source and clinical response; review at 48 to 72 hours',
        'For community-acquired sepsis in pregnancy with no apparent source the guideline gives amoxicillin or ampicillin 2 g every 6 hours plus a first dose of gentamicin 4 to 7 mg/kg plus metronidazole 500 mg every 12 hours. Add vancomycin 25 to 30 mg/kg loading when MRSA is a risk, and clindamycin 600 mg every 8 hours when Group A streptococcal sepsis is suspected. Penicillin hypersensitivity takes clindamycin 600 mg every 8 hours with gentamicin, or cefazolin 2 g every 6 hours with gentamicin and metronidazole.',
        id, { warning: 'Gentamicin needs level monitoring if repeated doses are given. Source control, including delivery, is part of the treatment.' });
    }

    if (id === 'cmv') {
      if (p.severity === 'severe') {
        return R('Ganciclovir', '5 mg/kg intravenously twice daily for at least two weeks, then 5 to 6 mg/kg once daily as maintenance',
          'Twice daily', 'At least 2 weeks of induction, then maintenance guided by viral load and immunity',
          'For CMV disease in the immunocompromised the guideline gives intravenous ganciclovir 5 mg/kg twice daily for at least two weeks, with maintenance at 5 to 6 mg/kg daily; valganciclovir 900 mg twice daily is the oral alternative for at least two weeks. Foscarnet 60 mg/kg twice daily for at least two weeks, then 90 mg/kg daily, is used for resistant disease or when ganciclovir cannot be given.',
          id, { warning: 'Both agents are myelosuppressive or nephrotoxic: monitor counts and renal function. Combination foscarnet with ganciclovir is not recommended.' });
      }
      return R('Valganciclovir', '900 mg by mouth twice daily for at least two weeks',
        'Twice daily', 'At least 2 weeks, then maintenance guided by viral load',
        'Pre-emptive or mild CMV disease in the immunocompromised is treated with valganciclovir 900 mg twice daily for at least two weeks, or intravenous ganciclovir 5 mg/kg twice daily. Foscarnet 60 mg/kg twice daily is the alternative when ganciclovir cannot be used.',
        id);
    }

    if (id === 'pji') {
      var vp = vanco(weight, crcl);
      if (p.organism === 'MRSA' || p.organism === 'Coagulase-negative staphylococcus') {
        return R('Vancomycin with rifampicin', 'Vancomycin ' + vp.dose + ', rifampicin as the companion drug',
          'Vancomycin every 12 hours; rifampicin dose from the guideline text',
          '4 to 6 weeks, with debridement and implant retention or one-stage exchange',
          'For oxacillin-resistant staphylococcal prosthetic joint infection the guideline recommends vancomycin 15 mg/kg every 12 hours, with daptomycin 6 mg/kg every 24 hours or linezolid 600 mg every 12 hours as alternatives, and rifampicin as a companion drug when the implant is retained or exchanged in one stage.',
          id, { warning: 'Rifampicin is only for a rifampicin-susceptible isolate, and never alone. ' + (vp.warning || '') });
      }
      if (p.organism === 'Pseudomonas aeruginosa') {
        return R('Cefepime or ciprofloxacin', 'Cefepime 2 g IV every 12 hours, or ciprofloxacin 750 mg by mouth twice daily (400 mg IV every 12 hours)',
          'Every 12 hours', '4 to 6 weeks',
          'Pseudomonas prosthetic joint infection takes an antipseudomonal agent guided by susceptibility, for four to six weeks.',
          id);
      }
      return R('Cefazolin or nafcillin', 'Cefazolin 1 to 2 g IV every 8 hours, or nafcillin 1.5 to 2 g IV every 4 to 6 hours',
        'Every 8 hours for cefazolin; every 4 to 6 hours for nafcillin', '4 to 6 weeks',
        'For oxacillin-susceptible staphylococcal prosthetic joint infection the guideline recommends cefazolin or nafcillin, with vancomycin 15 mg/kg every 12 hours as the alternative, and rifampicin as a companion drug when the implant is retained or exchanged in one stage.',
        id, { warning: 'Send tissue cultures before starting, and involve orthopaedics: the surgical strategy sets the duration.' });
    }

    return null;
  }

  // ---------- culture-driven (definitive) regimens ----------
  function definitive(organism, susc, p, weight, crcl, id) {
    var v = vanco(weight, crcl);
    var g = organism;
    if (g === 'Candida species') return notCoveredCard('Candida species', 'Fungal treatment is not loaded in this version. Culture-directed antifungal therapy must come from the antifungal guideline edition.');
    if (g === 'Other') return notCoveredCard('Organism not covered', 'This organism is not covered by the guidelines loaded here. Check the local antibiogram and the relevant guideline.');
    if (g === 'Coagulase-negative staphylococcus' && p.site === 'Blood')
      return R('No treatment from a single bottle', 'No dose', 'Repeat the culture', 'Review source',
        'A single coagulase-negative staphylococcus in one blood culture bottle is usually a skin contaminant. Treat only with a second positive culture, a prosthetic device, or clinical signs.', id);
    if (g === 'MRSA') return R('Vancomycin', v.dose, v.frequency, 'Duration by site; 14 days for uncomplicated bacteraemia, longer for endocarditis or deep focus',
      'MRSA is treated with vancomycin dosed by weight and adjusted to AUC. ' + (p.site === 'Sputum or BAL'
        ? 'Daptomycin must not be used for pneumonia: pulmonary surfactant inactivates it. Linezolid is the site-appropriate alternative to review for pneumonia.'
        : 'Daptomycin ' + mg(8 * weight) + ' once daily is the alternative for non-pneumonia infection — never for pneumonia, where surfactant inactivates it.'), id, { warning: vancoWarning(p, v.warning) });
    if (g === 'MSSA') return R('Nafcillin or oxacillin', '2 g IV', 'Every 4 hours', 'Duration by site',
      'A methicillin-susceptible staphylococcus takes an antistaphylococcal penicillin. Cefazolin 2 g every 8 hours is the alternative.', id);
    if (g === 'ESBL-producing Enterobacterales') return (function () { var m = meropenem(crcl); return R('Meropenem', m.dose, m.frequency, 'Duration by site',
      'An extended-spectrum beta-lactamase producer takes a carbapenem. Oral options follow the resistance guidance when susceptibility is confirmed.', id); })();
    if (g === 'Pseudomonas aeruginosa') return (function () {
      if (priorBarrier(p) && susc !== 's') return failurePathwayCard();
      var pt = pipTazo(crcl, id === 'hapvap');
      var why = 'A susceptible Pseudomonas isolate is covered by an antipseudomonal beta-lactam. Resistance, including difficult-to-treat resistance, follows the 2026 resistance guidance.';
      if ((priorDocumented(p) || susc === 's') && p.priorResponse === 'failed') why += ' Prior carbapenem failure is recorded, but susceptibility to piperacillin-tazobactam is confirmed, so this documented narrowing cites that AST result.';
      return R('Piperacillin-tazobactam', pt.dose, pt.frequency, 'Duration by site', why, id); })();
    if (g === 'Enterococcus faecalis') return R('Ampicillin', '2 g IV', 'Every 4 hours', 'Duration by site',
      'Enterococcus faecalis is treated with ampicillin, with ceftriaxone or gentamicin added for endocarditis. The renal schedule is not in the sources loaded here.', id,
      { warning: 'Renal adjustment for ampicillin: review source.' });
    if (g === 'Enterococcus faecium') return R('Linezolid', '600 mg IV', 'Every 12 hours', 'Duration by site',
      'Enterococcus faecium is usually ampicillin resistant, so linezolid or daptomycin (not for pneumonia) is used.', id);
    if (/^(Klebsiella oxytoca|Proteus mirabilis|Proteus vulgaris|Enterobacter cloacae|Enterobacter aerogenes|Citrobacter freundii|Citrobacter koseri|Serratia marcescens|Morganella morganii|Providencia stuartii|Enterobacter species)$/.test(g) ||
        g === 'E. coli' || g === 'Klebsiella pneumoniae') {
      if (susc === 'r') return (function () { var m = meropenem(crcl); return R('Meropenem', m.dose, m.frequency, 'Duration by site',
        'A resistant Enterobacterales isolate takes a carbapenem; the resistance guidance covers the newer beta-lactam combinations.', id); })();
      return R('Ceftriaxone', '2 g IV', 'Once daily', 'Duration by site',
        'A susceptible Enterobacterales isolate is treated with a third-generation cephalosporin once susceptibility is known.', id);
    }
    if (g === 'Streptococcus pyogenes' || g === 'Streptococcus agalactiae') return R('Penicillin G or ampicillin', 'Ampicillin 2 g IV', 'Every 4 hours', 'Duration by site',
      'A beta-haemolytic streptococcus is treated with a penicillin; the dose shown is the ampicillin dose already used for enterococcal infection in this app.', id,
      { warning: 'Renal adjustment for ampicillin: review source.' });
    if (g === 'Acinetobacter baumannii') return (function () { var m = meropenem(crcl); return R('Meropenem', m.dose, m.frequency, 'Duration by site',
      'Acinetobacter is treated with a carbapenem when the isolate is susceptible; carbapenem-resistant isolates follow the 2026 resistance guidance, which is not loaded as a separate regimen here.', id); })();
    if (g === 'Stenotrophomonas maltophilia') return notCoveredCard('Stenotrophomonas maltophilia', 'Trimethoprim-sulfamethoxazole is the agent of choice and the dose is not in the sources loaded here. Open the resistance guidance (IDSA AMR v4.0, 2024) or the local antibiogram before prescribing.');
    if (g === 'Burkholderia cepacia') return notCoveredCard('Burkholderia cepacia', 'No regimen for Burkholderia is loaded. It is intrinsically resistant to many agents; open the resistance guidance (IDSA AMR v4.0, 2024) and the local antibiogram.');
    if (g === 'Bacteroides fragilis' || g === 'Clostridium perfringens') return notCoveredCard(g, 'Anaerobes are covered inside the intra-abdominal protocol, which names metronidazole or a beta-lactam with anaerobic cover. The standalone anaerobic dose is not in the sources loaded here, so open that protocol or the source directly.');
    if (/^Candida/.test(g)) return notCoveredCard(g, 'Fungal treatment is loaded as the candidaemia protocol (IDSA 2016). Choose that source for the agent and dose; this organism card does not invent one.');
    if (/^Aspergillus/.test(g) || g === 'Mucorales') return notCoveredCard(g, 'Invasive mould treatment is loaded as the mould infection protocol (IDSA 2016 with ECMM 2019). Choose that source for the agent and dose.');
    if (g === 'Pneumocystis jirovecii') return notCoveredCard('Pneumocystis jirovecii', 'Treatment is loaded as the PJP protocol. Choose that source for the agent, dose and steroid rule.');
    if (g === 'Legionella pneumophila' || g === 'Mycoplasma pneumoniae' || g === 'Chlamydia pneumoniae') return notCoveredCard(g, 'Atypical cover is written inside the community-acquired pneumonia protocol (ATS/IDSA 2019), which carries the azithromycin and levofloxacin doses. Choose that source.');
    if (g === 'Streptococcus pneumoniae' || g === 'Streptococcus species') {
      if (susc === 'r') return R('Vancomycin with ceftriaxone', v.dose + ', ceftriaxone 2 g IV every 12 hours', v.frequency, 'Duration by site',
        'A penicillin- or cephalosporin-resistant streptococcus takes vancomycin plus a third-generation cephalosporin.', id, { warning: v.warning });
      return R('Penicillin G or ampicillin', 'Ampicillin 2 g IV', 'Every 4 hours', 'Duration by site',
        'A susceptible streptococcus is treated with penicillin or ampicillin.', id);
    }
    return null;
  }

  // ---------- BioFire genes ----------
  function pcrResult(p, weight, crcl) {
    var g = p.gene, org = p.organism;
    var caveat = 'A BioFire panel confirms the organism and the gene, not the MIC, so a culture or susceptibility panel is still needed.';
    if (g === 'mecA') return R('Vancomycin', vanco(weight, crcl).dose, vanco(weight, crcl).frequency, 'Duration by site',
      'mecA confirms methicillin resistance, so the isolate behaves as MRSA and takes vancomycin or daptomycin. ' + caveat, 'hapvap', { warning: vancoWarning(p, vanco(weight, crcl).warning) });
    if (g === 'vanA') return R('Linezolid', '600 mg IV', 'Every 12 hours', 'Duration by site',
      'vanA means the enterococcus is vancomycin resistant, so vancomycin and teicoplanin are not used. Linezolid or daptomycin (not for pneumonia) are the options. ' + caveat, 'hapvap');
    if (g === 'KPC' || g === 'OXA-48') return R('Ceftazidime-avibactam', '2.5 g IV', 'Every 8 hours', 'Duration by site',
      'A KPC or OXA-48 carbapenemase means carbapenem resistance, so a newer beta-lactam/beta-lactamase inhibitor is used rather than a carbapenem. ' + caveat, 'hapvap');
    if (g === 'NDM') return R('Ceftazidime-avibactam with aztreonam', '2.5 g IV every 8 hours, aztreonam 2 g IV every 8 hours', 'Every 8 hours', 'Duration by site',
      'An NDM metallo-beta-lactamase is not inhibited by avibactam alone, so aztreonam is added. Aztreonam-avibactam is the alternative where available. ' + caveat, 'hapvap');
    if (g === 'CTX-M') return (function () { var m = meropenem(crcl); return R('Meropenem', m.dose, m.frequency, 'Duration by site',
      'CTX-M is an extended-spectrum beta-lactamase, so cephalosporins are unreliable and a carbapenem is used when the isolate is not susceptible to an oral option. ' + caveat, 'hapvap'); })();
    return R('Culture-directed therapy', 'No gene reported', 'Follow the organism', 'Duration by site',
      'No resistance gene was reported, so the choice follows the organism and the site. ' + caveat, 'hapvap');
  }

  function candidateCard(list, orgName) {
    var labels = list.map(function (c) {
      var inf = DATA.infections.filter(function (x) { return x.id === c.id; })[0];
      return { id: c.id, label: inf ? inf.label : c.id, edition: inf ? inf.edition : '', score: c.score };
    });
    return { candidates: labels, orgName: orgName || '', agent: 'Choose the closest source', dose: 'No dose until a source is chosen',
      frequency: 'Pick one below', duration: 'Pick one below', source: 'This app\'s loaded guidelines', href: '', candidate: true,
      why: 'The description did not settle on one guideline. Pick the source that fits; the regimen is then built from it with its own guideline and edition.' };
  }

  function notCoveredCard(title, detail) {
    return { agent: title, dose: 'No agent and no dose shown', frequency: 'Review source', duration: 'Review source',
      why: detail, source: 'Review source', href: 'https://www.idsociety.org/guidelines/', notCovered: true };
  }

  // ---------- free text matching ----------
  // Each entry: infection id, English and Arabic keywords with a weight.
  var KEYS = [
    { id: 'cdiff', w: 3, k: ['c. difficile', 'c difficile', 'cdiff', 'clostridioides', 'clostridium difficile', 'pseudomembranous', 'colitis', 'diarrhoea', 'diarrhea', 'الاسهال', 'إسهال', 'المطثية'] },
    { id: 'hapvap', w: 3, k: ['vap', 'ventilator', 'ventilated', 'hospital acquired pneumonia', 'hospital-acquired pneumonia', 'nosocomial pneumonia', 'hap', 'icu pneumonia', 'التهاب رئوي', 'منفسة', 'التنفس الصناعي', 'المستشفى'] },
    { id: 'cap', w: 3, k: ['community acquired pneumonia', 'community-acquired pneumonia', 'cap ', 'pneumonia', 'pneumonic', 'التهاب رئوي مجتمعي', 'ذات الرئة'] },
    { id: 'cuti', w: 3, k: ['uti', 'urinary', 'urine', 'pyelonephritis', 'pyeloneph', 'urosepsis', 'catheter associated uti', 'cystitis', 'بول', 'مسالك', 'التهاب مسالك', 'الكلى'] },
    { id: 'sepsis', w: 2, k: ['sepsis', 'septic', 'septic shock', 'bacteraemia', 'bacteremia', 'sirs', 'تعفن', 'انتان', 'صدمة'] },
    { id: 'meningitis', w: 3, k: ['meningitis', 'encephalitis', 'csf', 'meningococcal', 'سحايا', 'التهاب سحايا', 'دماغ'] },
    { id: 'ie', w: 3, k: ['endocarditis', 'prosthetic valve', 'valve infection', 'infective endocarditis', 'صمام', 'التهاب شغاف'] },
    { id: 'ssti', w: 3, k: ['cellulitis', 'abscess', 'soft tissue', 'necrotising fasciitis', 'necrotizing fasciitis', 'wound', 'surgical site', 'erysipelas', 'جلد', 'خراج', 'نسيج', 'جرح'] },
    { id: 'iai', w: 3, k: ['intra-abdominal', 'intraabdominal', 'intra abdominal', 'peritonitis', 'cholangitis', 'cholecystitis', 'diverticulitis', 'appendicitis', 'bowel', 'biliary', 'بطني', 'بطن', 'التهاب بريتوني', 'مرارة'] },
    { id: 'pji', w: 3, k: ['prosthetic joint', 'joint infection', 'periprosthetic', 'septic arthritis', 'مفصل', 'مفصلي'] },
    { id: 'vom', w: 3, k: ['ventriculitis', 'ventricular drain', 'shunt infection', 'external ventricular', 'eVD', 'بطين'] },
    { id: 'prostatitis', w: 3, k: ['prostatitis', 'prostate', 'epididymitis', 'بروستاتا', 'البروستات'] },
    { id: 'crbsi', w: 3, k: ['catheter related', 'catheter-related', 'crbsi', 'line infection', 'central line', 'bloodstream infection', 'bacteraemia line', 'قثطرة', 'قسطرة', 'خط مركزي'] },
    { id: 'dfi', w: 3, k: ['diabetic foot', 'foot infection', 'foot ulcer', 'قدم سكري', 'قدم'] },
    { id: 'mould', w: 3, k: ['aspergill', 'mucor', 'mould', 'mold', 'fusarium', 'fungal', 'فطر', 'فطري', 'رشاشية'] },
    { id: 'candidemia', w: 3, k: ['candidemia', 'candidaemia', 'candida', 'كانديدا', 'مبيضات'] },
    { id: 'pjp', w: 3, k: ['pjp', 'pneumocystis', 'pcp', 'متكيسة'] },
    { id: 'influenza', w: 3, k: ['influenza', 'flu', 'انفلونزا', 'إنفلونزا'] },
    { id: 'hsve', w: 3, k: ['hsv encephalitis', 'herpes encephalitis', 'herpes simplex', 'هربس'] },
    { id: 'cmv', w: 3, k: ['cmv', 'cytomegalovirus', 'سيتوميجالو'] },
    { id: 'fn', w: 3, k: ['febrile neutropenia', 'neutropenic sepsis', 'neutropenia', 'neutropenic', 'نقص المناعة', 'العدلات'] },
    { id: 'aspiration', w: 3, k: ['aspiration', 'aspiration pneumonia', 'shock lung', 'شفط', 'استنشاق'] },
    { id: 'obstetric', w: 3, k: ['chorioamnionitis', 'endometritis', 'obstetric', 'postpartum', 'puerperal', 'ولادة', 'نفاس', 'رحم'] }
  ];

  // Organism aliases used to read an organism out of free text.
  var ORG_KEYS = [
    { id: 'MRSA', k: ['mrsa', 'methicillin resistant staph', 'methicillin-resistant staph'] },
    { id: 'MSSA', k: ['mssa', 'methicillin sensitive staph', 'methicillin-susceptible staph', 's. aureus', 'staph aureus', 'staphylococcus aureus'] },
    { id: 'CoNS', k: ['cons', 'coagulase negative', 'coagulase-negative', 's. epidermidis', 'staphylococcus epidermidis'] },
    { id: 'E. coli', k: ['e. coli', 'e coli', 'escherichia'] },
    { id: 'Klebsiella pneumoniae', k: ['klebsiella pneumoniae', 'k. pneumoniae', 'klebsiella'] },
    { id: 'Klebsiella oxytoca', k: ['klebsiella oxytoca', 'k. oxytoca'] },
    { id: 'Proteus mirabilis', k: ['proteus mirabilis', 'p. mirabilis', 'proteus'] },
    { id: 'Proteus vulgaris', k: ['proteus vulgaris', 'p. vulgaris'] },
    { id: 'Enterobacter cloacae', k: ['enterobacter cloacae', 'e. cloacae', 'enterobacter'] },
    { id: 'Enterobacter aerogenes', k: ['enterobacter aerogenes', 'klebsiella aerogenes', 'e. aerogenes'] },
    { id: 'Citrobacter freundii', k: ['citrobacter freundii', 'c. freundii', 'citrobacter'] },
    { id: 'Citrobacter koseri', k: ['citrobacter koseri', 'c. koseri'] },
    { id: 'Serratia marcescens', k: ['serratia'] },
    { id: 'Morganella morganii', k: ['morganella'] },
    { id: 'Providencia stuartii', k: ['providencia'] },
    { id: 'ESBL-producing Enterobacterales', k: ['esbl', 'extended spectrum', 'extended-spectrum'] },
    { id: 'Pseudomonas aeruginosa', k: ['pseudomonas', 'p. aeruginosa', 'aeruginosa'] },
    { id: 'Acinetobacter baumannii', k: ['acinetobacter', 'a. baumannii'] },
    { id: 'Stenotrophomonas maltophilia', k: ['stenotrophomonas', 'maltophilia'] },
    { id: 'Burkholderia cepacia', k: ['burkholderia', 'cepacia'] },
    { id: 'Enterococcus faecalis', k: ['enterococcus faecalis', 'e. faecalis', 'faecalis'] },
    { id: 'Enterococcus faecium', k: ['enterococcus faecium', 'e. faecium', 'faecium', 'vre', 'vref'] },
    { id: 'Streptococcus pneumoniae', k: ['streptococcus pneumoniae', 's. pneumoniae', 'pneumococcus', 'pneumococci'] },
    { id: 'Streptococcus pyogenes', k: ['streptococcus pyogenes', 's. pyogenes', 'group a strep'] },
    { id: 'Streptococcus agalactiae', k: ['streptococcus agalactiae', 's. agalactiae', 'group b strep'] },
    { id: 'Bacteroides fragilis', k: ['bacteroides', 'b. fragilis'] },
    { id: 'Clostridium perfringens', k: ['clostridium perfringens', 'c. perfringens', 'perfringens'] },
    { id: 'Candida albicans', k: ['candida albicans', 'c. albicans'] },
    { id: 'Candida glabrata', k: ['candida glabrata', 'c. glabrata', 'glabrata'] },
    { id: 'Candida auris', k: ['candida auris', 'c. auris'] },
    { id: 'Candida krusei', k: ['candida krusei', 'c. krusei', 'krusei'] },
    { id: 'Aspergillus fumigatus', k: ['aspergillus fumigatus', 'a. fumigatus', 'aspergillus'] },
    { id: 'Aspergillus flavus', k: ['aspergillus flavus', 'a. flavus'] },
    { id: 'Aspergillus terreus', k: ['aspergillus terreus', 'a. terreus'] },
    { id: 'Mucorales', k: ['mucor', 'rhizopus', 'mucormycosis', 'mucorales'] },
    { id: 'Pneumocystis jirovecii', k: ['pneumocystis', 'pjp', 'jirovecii'] },
    { id: 'Legionella pneumophila', k: ['legionella'] },
    { id: 'Mycoplasma pneumoniae', k: ['mycoplasma'] },
    { id: 'Chlamydia pneumoniae', k: ['chlamydia', 'chlamydophila'] }
  ];

  function normText(t) {
    var x = String(t || '').toLowerCase();
    x = x.replace(/[\u064B-\u0652\u0670\u0640]/g, '');          // Arabic diacritics and tatweel
    x = x.replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/[ىئ]/g, 'ي').replace(/ؤ/g, 'و');
    x = x.replace(/[\u060C\u061B\u061F]/g, ' ');                 // Arabic punctuation
    x = x.replace(/[^a-z0-9\u0621-\u064A\.\-\s]/g, ' ');
    x = x.replace(/\s+/g, ' ').trim();
    return ' ' + x + ' ';
  }

  function editDistance(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 99;
    var m = a.length, n = b.length, prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      }
      prev = cur.slice();
    }
    return prev[n];
  }

  // Scored candidates, best first. Handles partial words and one-letter typos.
  function matchText(text) {
    var t = normText(text), words = t.split(' ').filter(function (w) { return w.length > 2; });
    var out = [];
    KEYS.forEach(function (e) {
      var score = 0, hits = [];
      e.k.forEach(function (kw) {
        var k = normText(kw).trim();
        if (!k) return;
        if (t.indexOf(' ' + k) >= 0) { score += e.w; hits.push(kw); return; }
        var parts = k.split(' ');
        var allParts = parts.every(function (p) {
          if (p.length < 4) return t.indexOf(' ' + p) >= 0;
          return words.some(function (w) { return w === p || (w.length > 4 && editDistance(w, p) <= 1); });
        });
        if (allParts) { score += e.w - 0.5; hits.push(kw); }
      });
      if (score > 0) out.push({ id: e.id, score: score, hits: hits.slice(0, 3) });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out;
  }

  function organismInText(text) {
    var t = normText(text), best = null;
    ORG_KEYS.forEach(function (e) {
      e.k.forEach(function (kw) {
        var k = normText(kw).trim();
        if (k && t.indexOf(' ' + k) >= 0) {
          if (!best || k.length > best.len) best = { id: e.id, len: k.length, kw: kw };
        }
      });
    });
    return best ? best.id : null;
  }

  // ---------- state ----------
  var state = {
    weight: null, age: null, sex: 'male', scr: null, crcl: null,
    allergy: 'none', sepsis: false, risk: false, immuno: false,
    selected: [], other: '', severity: 'severe', valve: 'native',
    rtype: 'none', site: 'Blood', organism: 'MSSA', susc: 'unknown', panel: 'Blood Culture Identification', gene: 'none',
    pjpSev: 'mild', prostType: 'cbp', mdr: [], panel: 'bcid2', mrsa: 'nd', susc: {}, genes: [], markers: {}, mode: 'start', results: [],
    cultures: [], ci: 0, files: [], nextFid: 1, nextCid: 1, extract: [],
    priorAgent: '', priorResponse: '', priorDays: null, priorPipTazoSusc: 'unknown', facility: '', scrBase: null, scrTrend: '', nephro: []
  };

  var ORGANISMS = [
    'MSSA', 'MRSA', 'Coagulase-negative staphylococcus',
    'E. coli', 'Klebsiella pneumoniae', 'Klebsiella oxytoca', 'Proteus mirabilis', 'Proteus vulgaris',
    'Enterobacter cloacae', 'Enterobacter aerogenes', 'Citrobacter freundii', 'Citrobacter koseri',
    'Serratia marcescens', 'Morganella morganii', 'Providencia stuartii', 'ESBL-producing Enterobacterales',
    'Pseudomonas aeruginosa', 'Acinetobacter baumannii', 'Stenotrophomonas maltophilia', 'Burkholderia cepacia',
    'Enterococcus faecalis', 'Enterococcus faecium',
    'Streptococcus pneumoniae', 'Streptococcus pyogenes', 'Streptococcus agalactiae', 'Streptococcus species',
    'Bacteroides fragilis', 'Clostridium perfringens',
    'Candida albicans', 'Candida glabrata', 'Candida auris', 'Candida krusei', 'Candida species',
    'Aspergillus fumigatus', 'Aspergillus flavus', 'Aspergillus terreus', 'Mucorales',
    'Pneumocystis jirovecii', 'Legionella pneumophila', 'Mycoplasma pneumoniae', 'Chlamydia pneumoniae',
    'Other'
  ];
  var SITES = ['Blood', 'Urine', 'Sputum or BAL', 'Wound or skin', 'Intra-abdominal', 'CSF', 'Surveillance swab'];
  var GENES = [['none', 'None reported'], ['mecA', 'mecA'], ['vanA', 'vanA'], ['KPC', 'KPC'], ['NDM', 'NDM'], ['OXA-48', 'OXA-48'], ['CTX-M', 'CTX-M']];

  function blankCulture(kind) {
    var c = { rtype: kind || 'culture', site: 'Blood', cdate: '', cmethod: 'culture', organism: '', panel: 'bcid2', mrsa: 'nd', susc: {}, genes: [], cid: state.nextCid || 1 };
    state.nextCid = (state.nextCid || 1) + 1;
    return c;
  }
  function cultures() {
    if (!state.cultures || !state.cultures.length) {
      state.cultures = [blankCulture('culture')];
      state.ci = 0;
    }
    state.cultures.forEach(function (c) {
      if (!c.cid) { c.cid = state.nextCid || 1; state.nextCid = (state.nextCid || 1) + 1; }
    });
    return state.cultures;
  }
  function cultureById(cid) {
    var list = cultures();
    for (var i = 0; i < list.length; i++) if (String(list[i].cid) === String(cid)) return list[i];
    return null;
  }
  function filesFor(cid) {
    return (state.files || []).filter(function (f) { return String(f.cid) === String(cid); });
  }
  function activeCulture() {
    var list = cultures();
    if (state.ci >= list.length) state.ci = 0;
    return list[state.ci];
  }
  function cultureSummary(c, i) {
    var kind = c.rtype === 'pcr' ? 'Panel' : (c.rtype === 'pending' ? 'Pending' : (c.rtype === 'none' ? 'Empty' : 'Culture'));
    var bits = [kind];
    if (c.site) bits.push(c.site);
    if (c.organism) bits.push(c.organism);
    var nf = filesFor(c.cid).length;
    if (nf) bits.push(nf + (nf === 1 ? ' file' : ' files'));
    return bits.join(' · ');
  }
  function saveEditor() {
    var c = activeCulture();
    c.rtype = $('rtype').value;
    c.site = $('site').value;
    c.cdate = ($('cdate') || {}).value || '';
    c.cmethod = ($('cmethod') || {}).value || 'culture';
    c.organism = $('organism').value;
    var pSel = $('panel'); if (pSel) c.panel = pSel.value;
    var mSel = $('mrsa'); if (mSel) c.mrsa = mSel.value;
    c.susc = state.susc;
    c.genes = state.genes;
  }
  function loadEditor() {
    var c = activeCulture();
    $('rtype').value = c.rtype;
    if ($('site')) $('site').value = c.site;
    if ($('cdate')) $('cdate').value = c.cdate || '';
    if ($('cmethod')) $('cmethod').value = c.cmethod || 'culture';
    if (c.organism) $('organism').value = c.organism;
    if ($('panel')) $('panel').value = c.panel || 'bcid2';
    if ($('mrsa')) $('mrsa').value = c.mrsa || 'nd';
    state.susc = sanitizeSusc(c.susc);
    state.genes = c.genes || [];
    renderCultureFields();
    renderSuscGrid();
    renderGeneGrid();
    renderCultureList();
    renderFiles();
    renderExtract();
  }
  function renderFiles() {
    var host = $('filesPanel');
    if (!host) return;
    if (!state.files || !state.files.length) { host.hidden = true; host.innerHTML = ''; return; }
    host.hidden = false;
    var list = cultures();
    var opts = function (selected) {
      return list.map(function (c, i) {
        return '<option value="' + c.cid + '"' + (String(c.cid) === String(selected) ? ' selected' : '') + '>' +
          esc('Culture ' + (i + 1) + ' · ' + (c.organism || c.rtype)) + '</option>';
      }).join('') + '<option value="new">New culture…</option>';
    };
    var rows = state.files.map(function (f) {
      var thumb = f.thumb ? '<img class="fthumb" src="' + f.thumb + '" alt="">' : '<span class="fthumb">' + (/\.pdf$/i.test(f.name) ? 'PDF' : 'file') + '</span>';
      var st = f.state === 'reading' ? 'reading…' : (f.state === 'failed' ? (f.note || 'not read') : (f.note || ''));
      return '<div class="frow" data-fid="' + f.id + '">' +
        '<input class="fchk" type="checkbox" data-fsel="' + f.id + '">' +
        thumb +
        '<span class="fmeta"><span class="fname">' + esc(f.name) + '</span>' +
        '<span class="fsub">' + esc((f.type || 'file').replace('application/', '').replace('image/', 'image ')) + ' · ' + Math.max(1, Math.round((f.size || 0) / 1024)) + ' KB' + (st ? ' · ' + esc(st) : '') + '</span></span>' +
        '<span class="fassign"><select data-fmove="' + f.id + '">' + opts(f.cid) + '</select></span>' +
        '<button class="fdel" type="button" data-fdel="' + f.id + '" aria-label="Remove this file">x</button>' +
        '</div>';
    }).join('');
    host.innerHTML = '<div class="fp-head"><b>Documents</b><span class="fsub">' + state.files.length + ' file' + (state.files.length === 1 ? '' : 's') + '</span></div>' +
      rows +
      '<div class="fp-actions"><select id="bulkTarget">' + opts(list[state.ci] ? list[state.ci].cid : '') + '</select>' +
      '<button class="ghost small" id="bulkAssign" type="button">Assign ticked files</button></div>' +
      '<p class="fp-note">Each file is read on the device and its fields go into the culture it is assigned to. Nothing is applied until you confirm it.</p>';

    Array.prototype.forEach.call(host.querySelectorAll('[data-fmove]'), function (sel) {
      sel.addEventListener('change', function () {
        var id = parseInt(sel.getAttribute('data-fmove'), 10);
        var f = state.files.filter(function (x) { return x.id === id; })[0];
        if (!f) return;
        if (sel.value === 'new') {
          saveEditor();
          state.cultures.push(blankCulture('culture'));
          var nc = state.cultures[state.cultures.length - 1];
          state.ci = state.cultures.length - 1;
          state.susc = {}; state.genes = [];
          f.cid = nc.cid;
          loadEditor();
        } else {
          f.cid = parseInt(sel.value, 10);
          state.extract = (state.extract || []).filter(function (r) { return !(String(r.cid) === String(f.cid) && r.source === f.name); });
        }
        renderCultureList();
        renderFiles();
        runFileOcr(f);
      });
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-fdel]'), function (b) {
      b.addEventListener('click', function () {
        var id = parseInt(b.getAttribute('data-fdel'), 10);
        state.files = state.files.filter(function (x) { return x.id !== id; });
        renderFiles(); renderCultureList();
      });
    });
    var bulk = $('bulkAssign');
    if (bulk) bulk.addEventListener('click', function () {
      var picked = Array.prototype.map.call(host.querySelectorAll('[data-fsel]:checked'), function (c) { return parseInt(c.getAttribute('data-fsel'), 10); });
      if (!picked.length) { setUploadStatus('Tick the files you want to assign first.', 'bad'); return; }
      var tgt = $('bulkTarget').value;
      var cid;
      if (tgt === 'new') {
        saveEditor();
        state.cultures.push(blankCulture('culture'));
        cid = state.cultures[state.cultures.length - 1].cid;
        state.ci = state.cultures.length - 1;
        state.susc = {}; state.genes = [];
        loadEditor();
      } else {
        cid = parseInt(tgt, 10);
      }
      picked.forEach(function (id) {
        var f = state.files.filter(function (x) { return x.id === id; })[0];
        if (f) f.cid = cid;
      });
      renderFiles(); renderCultureList();
      state.files.filter(function (f) { return picked.indexOf(f.id) >= 0; }).forEach(function (f) { runFileOcr(f); });
    });
  }

  function renderCultureList() {
    var host = $('cultureList');
    if (!host) return;
    var list = cultures();
    host.innerHTML = list.map(function (c, i) {
      return '<span class="cuchip' + (i === state.ci ? ' on' : '') + '" data-ci="' + i + '">' +
        '<b>' + esc(cultureSummary(c, i)) + '</b>' +
        (list.length > 1 ? '<button class="cuX" type="button" data-cdel="' + i + '" aria-label="Remove this entry">x</button>' : '') +
        '</span>';
    }).join('');
    Array.prototype.forEach.call(host.querySelectorAll('[data-ci]'), function (el) {
      el.addEventListener('click', function (e) {
        if (e.target && e.target.getAttribute && e.target.getAttribute('data-cdel') !== null) return;
        saveEditor();
        state.ci = parseInt(el.getAttribute('data-ci'), 10);
        loadEditor();
      });
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-cdel]'), function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var i = parseInt(b.getAttribute('data-cdel'), 10);
        state.cultures.splice(i, 1);
        if (!state.cultures.length) state.cultures = [blankCulture('culture')];
        if (state.ci >= state.cultures.length) state.ci = state.cultures.length - 1;
        state.susc = {}; state.genes = [];
        loadEditor();
      });
    });
  }

  function readInputs() {
    state.weight = num($('weight').value);
    state.age = num($('age').value);
    state.sex = $('sex').value;
    state.scr = num($('scr').value);
    state.crcl = num($('crclIn').value);
    state.allergy = $('allergy').value;
    state.sepsis = $('sepsis').value === 'yes';
    state.risk = $('risk').value === 'yes';
    state.other = $('other').value.trim();
    state.rtype = $('rtype').value;
    state.site = $('site').value;
    state.organism = $('organism').value;
    var pSel = $('panel'); if (pSel) state.panel = pSel.value;
    var mSel = $('mrsa'); if (mSel) state.mrsa = mSel.value;
    var dEl = $('cdate'); if (dEl) state.cdate = dEl.value;
    syncV212State();
    saveEditor();
  }

  // ---------- render ----------
  function renderChips() {
    syncV212State();
    var c = [];
    if (state.weight) c.push('<b>' + state.weight + '</b> kg');
    if (state.age) c.push('<b>' + state.age + '</b> y');
    c.push(state.sex === 'female' ? 'Female' : 'Male');
    var crcl = crclOf(state);
    if (crcl) c.push('CrCl <b>' + Math.round(crcl) + '</b>');
    if (state.allergy === 'none') c.push('No allergy');
    else if (state.allergy === 'penicillin') c.push('Penicillin allergy');
    else c.push('Anaphylaxis');
    if (state.immuno) c.push('Low immunity');
    if (state.priorAgent) c.push('Prior: <b>' + esc(state.priorAgent) + '</b>' + (state.priorResponse === 'failed' ? ' failed' : ''));
    if (facilityLabel(state)) c.push('Facility: <b>' + esc(facilityLabel(state)) + '</b>');
    if (renalRisk(state).rising) c.push('Creatinine <b>rising</b>');
    $('chips').innerHTML = c.map(function (x) { return '<span class="chip">' + x + '</span>'; }).join('');
  }

  function renderSources() {
    var host = $('sources');
    var q = ($('srcSearch') && $('srcSearch').value || '').trim().toLowerCase();
    var list = DATA.infections.filter(function (inf) {
      if (!q) return true;
      return (inf.label + ' ' + (inf.edition || '') + ' ' + (inf.cat || '')).toLowerCase().indexOf(q) >= 0;
    });
    host.innerHTML = list.length ? list.map(function (inf) {
      var on = state.selected.indexOf(inf.id) >= 0;
      return '<button class="src" type="button" data-id="' + inf.id + '" aria-pressed="' + on + '">' +
        '<span><span class="n">' + esc(inf.label) + '</span><span class="m">' + (inf.cat ? esc(inf.cat) + ' · ' : '') + esc(inf.edition) + '</span></span>' +
        '<span class="box"></span></button>';
    }).join('') : '<p class="empty">No source matches that search.</p>';
    Array.prototype.forEach.call(host.querySelectorAll('.src'), function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-id'), i = state.selected.indexOf(id);
        if (i >= 0) state.selected.splice(i, 1); else state.selected.push(id);
        renderSources(); renderChips();
      });
    });
    $('srcCount').textContent = state.selected.length + ' selected';
    $('fPjp').hidden = state.selected.indexOf('pjp') < 0;
    $('fProst').hidden = state.selected.indexOf('prostatitis') < 0;
    paintSourceSummary();
  }

  function shortName(id) {
    var inf = null;
    for (var i = 0; i < DATA.infections.length; i++) if (DATA.infections[i].id === id) inf = DATA.infections[i];
    if (!inf) return id;
    var s = inf.label;
    return s.length > 22 ? s.slice(0, 20).replace(/[\s,]+$/, '') + '…' : s;
  }

  function paintSourceSummary() {
    var n = state.selected.length;
    var sum = $('srcSummary'), names = $('srcNames');
    if (!sum || !names) return;
    sum.textContent = n === 0 ? 'Choose sources' : n + (n === 1 ? ' source selected' : ' sources selected');
    names.textContent = n === 0
      ? 'Tap to choose one or more sources'
      : state.selected.slice(0, 3).map(shortName).join(' · ') + (n > 3 ? ' +' + (n - 3) : '');
  }

  var drawerOpen = false;
  function openDrawer() {
    var d = $('drawer'), sc = $('scrim');
    if (!d || drawerOpen) return;
    drawerOpen = true;
    d.hidden = false; sc.hidden = false;
    requestAnimationFrame(function () { d.classList.add('on'); sc.classList.add('on'); });
    $('srcBtn').setAttribute('aria-expanded', 'true');
    var done = $('srcDone');
    if (done && done.focus) done.focus();
  }
  function closeDrawer() {
    var d = $('drawer'), sc = $('scrim');
    if (!d || !drawerOpen) return;
    drawerOpen = false;
    d.classList.remove('on'); sc.classList.remove('on');
    $('srcBtn').setAttribute('aria-expanded', 'false');
    setTimeout(function () { d.hidden = true; sc.hidden = true; }, 230);
  }

  function renderMdr() {
    var host = $('mdrList');
    if (!host) return;
    var q = ($('mdrSearch') && $('mdrSearch').value || '').trim().toLowerCase();
    var list = MDR.filter(function (m) {
      if (!q) return true;
      return (m.label + ' ' + m.src).toLowerCase().indexOf(q) >= 0;
    });
    host.innerHTML = list.length ? list.map(function (m) {
      var on = state.mdr.indexOf(m.id) >= 0;
      return '<button class="src" type="button" data-mdr="' + m.id + '" aria-pressed="' + on + '">' +
        '<span><span class="n">' + esc(m.label) + '</span><span class="m">' + esc(m.src) + '</span></span>' +
        '<span class="box"></span></button>';
    }).join('') : '<p class="empty">No risk factor matches that search.</p>';
    Array.prototype.forEach.call(host.querySelectorAll('.src'), function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-mdr'), i = state.mdr.indexOf(id);
        if (i >= 0) state.mdr.splice(i, 1); else state.mdr.push(id);
        renderMdr();
      });
    });
    var high = state.mdr.length > 0;
    if ($('mdrCount')) $('mdrCount').textContent = high ? 'High risk' : 'Low risk';
    if ($('mdrSummary')) $('mdrSummary').textContent = high ? 'High risk for MDR' : 'Low risk';
    var badge = $('mdrBadge');
    if (badge) {
      badge.textContent = high ? 'High' : 'Low';
      badge.className = 'mdrbadge ' + (high ? 'high' : 'low');
    }
    if ($('mdrNames')) {
      $('mdrNames').textContent = high
        ? state.mdr.length + (state.mdr.length === 1 ? ' factor selected' : ' factors selected')
        : 'No risk factor selected';
    }
  }

  function wireMdr() {
    if (!$('mdrBtn')) return;
    $('mdrBtn').addEventListener('click', function () {
      var d = $('mdrDrawer'), sc = $('scrim');
      d.hidden = false; sc.hidden = false;
      requestAnimationFrame(function () { d.classList.add('on'); sc.classList.add('on'); });
      this.setAttribute('aria-expanded', 'true');
      mdrOpen = true;
    });
    $('mdrDone').addEventListener('click', closeMdr);
    $('scrim').addEventListener('click', function () { if (mdrOpen) closeMdr(); });
    $('mdrSearch').addEventListener('input', renderMdr);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && mdrOpen) closeMdr(); });
    renderMdr();
  }

  var mdrOpen = false;
  function closeMdr() {
    var d = $('mdrDrawer'), sc = $('scrim');
    d.classList.remove('on'); sc.classList.remove('on');
    $('mdrBtn').setAttribute('aria-expanded', 'false');
    setTimeout(function () { d.hidden = true; sc.hidden = true; }, 230);
    mdrOpen = false;
  }

  function wireDrawer() {
    var btn = $('srcBtn'); if (!btn) return;
    btn.addEventListener('click', openDrawer);
    $('scrim').addEventListener('click', closeDrawer);
    $('srcDone').addEventListener('click', closeDrawer);
    $('srcSearch').addEventListener('input', renderSources);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawerOpen) closeDrawer(); });
  }

  function renderNotCoveredList() {
    var host = $('notCovered');
    if (!host) return;
    host.innerHTML = '';
  }

  // ---------- cultures, panels, document extraction ----------
  var ANTIBIOTICS = [
    // penicillins and beta-lactam / beta-lactamase inhibitor combinations
    'Ampicillin', 'Amoxicillin-clavulanate', 'Ampicillin-sulbactam', 'Oxacillin', 'Piperacillin-tazobactam',
    'Cefoperazone-sulbactam', 'Ceftazidime-avibactam', 'Ceftolozane-tazobactam', 'Meropenem-vaborbactam',
    'Imipenem-relebactam', 'Cefiderocol',
    // cephalosporins
    'Cefazolin', 'Cefuroxime', 'Ceftriaxone', 'Cefotaxime', 'Ceftazidime', 'Cefepime', 'Ceftaroline',
    // carbapenems
    'Meropenem', 'Imipenem', 'Ertapenem',
    // monobactam
    'Aztreonam',
    // polymyxins
    'Colistin', 'Polymyxin B',
    // glycopeptides, oxazolidinones, lipopeptides
    'Vancomycin', 'Teicoplanin', 'Linezolid', 'Tedizolid', 'Daptomycin',
    // quinolones
    'Ciprofloxacin', 'Levofloxacin', 'Moxifloxacin',
    // aminoglycosides
    'Gentamicin', 'Tobramycin', 'Amikacin',
    // tetracyclines
    'Tigecycline', 'Minocycline', 'Doxycycline',
    // macrolides and others
    'Azithromycin', 'Clarithromycin', 'Clindamycin', 'Metronidazole', 'Trimethoprim-sulfamethoxazole',
    'Fosfomycin', 'Nitrofurantoin', 'Rifampicin',
    // antifungals
    'Fluconazole', 'Caspofungin', 'Micafungin', 'Anidulafungin', 'Amphotericin B', 'Voriconazole'
  ];

  var GENES = [
    { id: 'mecA', label: 'mecA or mecC', means: 'methicillin resistance' },
    { id: 'vanAB', label: 'vanA or vanB', means: 'vancomycin-resistant enterococcus' },
    { id: 'KPC', label: 'KPC', means: 'carbapenemase' },
    { id: 'NDM', label: 'NDM', means: 'metallo-beta-lactamase' },
    { id: 'VIM', label: 'VIM', means: 'metallo-beta-lactamase' },
    { id: 'IMP', label: 'IMP', means: 'metallo-beta-lactamase' },
    { id: 'OXA48', label: 'OXA-48-like', means: 'carbapenemase' },
    { id: 'CTXM', label: 'CTX-M', means: 'extended-spectrum beta-lactamase' },
    { id: 'AmpC', label: 'AmpC', means: 'cephalosporinase' }
  ];

  var PANELS = {
    bcid2: {
      name: 'BioFire Blood Culture Identification 2 (BCID2), bioMerieux',
      organisms: ['Staphylococcus aureus', 'Staphylococcus epidermidis', 'Staphylococcus lugdunensis',
        'Enterococcus faecalis', 'Enterococcus faecium', 'Listeria monocytogenes', 'Streptococcus pneumoniae',
        'Streptococcus pyogenes', 'Streptococcus agalactiae', 'Escherichia coli', 'Klebsiella pneumoniae',
        'Klebsiella aerogenes', 'Klebsiella oxytoca', 'Serratia marcescens', 'Enterobacter cloacae complex',
        'Proteus mirabilis', 'Pseudomonas aeruginosa', 'Acinetobacter baumannii', 'Stenotrophomonas maltophilia',
        'Salmonella species', 'Haemophilus influenzae', 'Neisseria meningitidis', 'Bacteroides fragilis',
        'Candida albicans', 'Candida glabrata', 'Candida krusei', 'Candida parapsilosis', 'Candida tropicalis',
        'Cryptococcus neoformans or gattii'],
      genes: ['mecA/mecC', 'vanA/vanB', 'KPC', 'NDM', 'VIM', 'IMP', 'OXA-48-like', 'CTX-M']
    },
    pn: {
      name: 'BioFire Pneumonia panel (PN), bioMerieux',
      organisms: ['Staphylococcus aureus', 'Streptococcus pneumoniae', 'Streptococcus pyogenes',
        'Streptococcus agalactiae', 'Enterobacter cloacae complex', 'Escherichia coli', 'Klebsiella pneumoniae',
        'Klebsiella aerogenes', 'Klebsiella oxytoca', 'Proteus species', 'Serratia marcescens',
        'Haemophilus influenzae', 'Moraxella catarrhalis', 'Pseudomonas aeruginosa', 'Acinetobacter baumannii',
        'Legionella pneumophila', 'Chlamydia pneumoniae', 'Mycoplasma pneumoniae', 'Bordetella pertussis',
        'Influenza A', 'Influenza B', 'Respiratory syncytial virus', 'Adenovirus', 'Human metapneumovirus',
        'Human rhinovirus or enterovirus', 'Parainfluenza virus', 'Coronavirus', 'Middle East respiratory syndrome coronavirus'],
      genes: ['mecA/mecC', 'KPC', 'NDM', 'VIM', 'IMP', 'OXA-48-like', 'CTX-M']
    },
    gi: {
      name: 'BioFire Gastrointestinal panel (GI), bioMerieux',
      organisms: ['Campylobacter species', 'Salmonella species', 'Vibrio species', 'Yersinia enterocolitica',
        'Shigella species or enteroinvasive E. coli', 'E. coli O157', 'Enterotoxigenic E. coli',
        'Enteropathogenic E. coli', 'Enteroaggregative E. coli', 'Shiga-like toxin-producing E. coli',
        'Clostridioides difficile', 'Plesiomonas shigelloides', 'Vibrio cholerae', 'Cryptosporidium species',
        'Cyclospora cayetanensis', 'Entamoeba histolytica', 'Giardia lamblia', 'Adenovirus F40/41',
        'Astrovirus', 'Norovirus GI/GII', 'Rotavirus A', 'Sapovirus'],
      genes: []
    },
    csf: {
      name: 'BioFire Meningitis and Encephalitis panel (CSF), bioMerieux',
      organisms: ['Escherichia coli K1', 'Haemophilus influenzae', 'Listeria monocytogenes',
        'Neisseria meningitidis', 'Streptococcus agalactiae', 'Streptococcus pneumoniae',
        'Cytomegalovirus', 'Enterovirus', 'Herpes simplex virus 1', 'Herpes simplex virus 2',
        'Human herpesvirus 6', 'Human parechovirus', 'Varicella zoster virus', 'Cryptococcus neoformans or gattii'],
      genes: []
    }
  };

  function panelOf(id) { return PANELS[id] || null; }

  function renderCultureFields() {
    var t = state.rtype;
    var isCulture = t === 'culture';
    var isPanel = t === 'pcr';
    $('fSite').hidden = !(isCulture || isPanel);
    $('fDate').hidden = !(isCulture || isPanel);
    $('fMethod').hidden = !(isCulture || isPanel);
    $('fOrg').hidden = !(isCulture || isPanel);
    $('fPanel').hidden = !isPanel;
    $('fMrsa').hidden = !isCulture;
    $('suscWrap').hidden = !isCulture;
    $('geneWrap').hidden = !(isCulture || isPanel);
    $('panelInfo').hidden = !isPanel;

    if (isPanel) {
      var p = panelOf(state.panel);
      if (p) {
        $('panelInfo').innerHTML = '<b>' + esc(p.name) + '</b>' +
          '<span>Detects ' + p.organisms.length + ' organisms' + (p.genes.length ? ' and ' + p.genes.length + ' resistance genes' : '') +
          '. The panel reports what is present, not a minimum inhibitory concentration, so a susceptibility result is still needed to choose between agents.</span>';
      }
    }

    var note = $('cultureNote');
    if (t === 'pcr') {
      note.hidden = false;
      note.textContent = 'A molecular panel confirms the organism and any resistance gene, not the MIC. Susceptibility testing or a culture is still needed before narrowing therapy.';
    } else if (t === 'pending') {
      note.hidden = false;
      note.textContent = 'Empirical therapy below is chosen from the source, severity and risk factors; it is not culture directed.';
    } else {
      note.hidden = true;
    }
  }

  function validSusc(v) { return v === 's' || v === 'i' || v === 'r' || v === 'nd'; }

  function sanitizeSusc(obj) {
    var out = {};
    if (!obj || typeof obj !== 'object') return out;
    Object.keys(obj).forEach(function (k) {
      if (ANTIBIOTICS.indexOf(k) >= 0) {
        var v = String(obj[k] || '').toLowerCase();
        if (validSusc(v) && v !== 'nd') out[k] = v;
      }
    });
    return out;
  }

  function resistantCount(obj) {
    if (!obj) return 0;
    return Object.keys(obj).filter(function (k) { return obj[k] === 'r'; }).length;
  }

  function renderSuscGrid() {
    var host = $('suscGrid');
    if (!host) return;
    state.susc = sanitizeSusc(state.susc);
    host.innerHTML = ANTIBIOTICS.map(function (a) {
      var v = state.susc[a] || 'nd';
      var opts = ['nd', 's', 'i', 'r'].map(function (k) {
        var lbl = k === 'nd' ? 'ND' : k.toUpperCase();
        return '<button class="seg' + (v === k ? ' on' : '') + '" data-anti="' + esc(a) + '" data-val="' + k + '" type="button">' + lbl + '</button>';
      }).join('');
      return '<div class="suscrow"><span class="an">' + esc(a) + '</span><span class="segwrap">' + opts + '</span></div>';
    }).join('');
    Array.prototype.forEach.call(host.querySelectorAll('.seg'), function (b) {
      b.addEventListener('click', function () {
        state.susc[b.getAttribute('data-anti')] = b.getAttribute('data-val');
        renderSuscGrid();
        if (typeof renderDecision === 'function') renderDecision();
      });
    });
  }

  function renderGeneGrid() {
    var host = $('geneGrid');
    if (!host) return;
    host.innerHTML = GENES.map(function (g) {
      var on = state.genes.indexOf(g.id) >= 0;
      return '<button class="gene" type="button" data-gene="' + g.id + '" aria-pressed="' + on + '">' +
        '<span><span class="gn">' + esc(g.label) + '</span><span class="gm">' + esc(g.means) + '</span></span><span class="box"></span></button>';
    }).join('');
    Array.prototype.forEach.call(host.querySelectorAll('.gene'), function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-gene'), i = state.genes.indexOf(id);
        if (i >= 0) state.genes.splice(i, 1); else state.genes.push(id);
        renderGeneGrid();
        if (typeof renderDecision === 'function') renderDecision();
      });
    });
  }

  // ---- document extraction ----
  var extractRows = [];

  function setUploadStatus(text, kind) {
    var el = $('uploadStatus');
    if (!el) return;
    el.hidden = false;
    el.textContent = text;
    el.className = 'note ' + (kind || '');
  }

  function parseCultureText(text) {
    var rows = [];
    var t = String(text || '').replace(/\r/g, '');
    var orgMatch = t.match(/(?:organism|isolate|growth of|grew)[:\s]+([A-Z][a-z]+ [a-z]+)/i);
    var orgName = orgMatch ? orgMatch[1].trim() : organismInText(t);
    if (orgName) rows.push({ field: 'Organism', value: orgName, source: 'text pattern', confirmed: false });
    var colonyMatch = t.match(/(?:colony count|colonies|culture count)[:\s]+([^\n]{1,40})/i);
    if (colonyMatch) rows.push({ field: 'Colony count', value: colonyMatch[1].trim(), source: 'text pattern', confirmed: false });
    var dateMatch = t.match(/(?:collected|collection date|specimen date)[:\s]+(\d{4}-\d{2}-\d{2}|\d{2}[\/.]\d{2}[\/.]\d{4})/i);
    if (dateMatch) rows.push({ field: 'Collected', value: dateMatch[1], source: 'text pattern', confirmed: false });

    // Susceptibility: read line by line, longest agent name first, one result per line.
    var seen = {};
    t.split('\n').forEach(function (line) {
      var low = line.toLowerCase();
      var hit = null;
      ANTIBIOTICS.forEach(function (a) {
        var al = a.toLowerCase();
        if (low.indexOf(al) < 0) return;
        if (hit && hit.a.length >= a.length) return;
        var after = low.charAt(low.indexOf(al) + al.length);
        if (/[a-z]/.test(after)) return;            // do not read Ampicillin inside Ampicillin-sulbactam
        hit = { a: a, at: low.indexOf(al) };
      });
      if (!hit || seen[hit.a]) return;
      var rest = line.slice(hit.at + hit.a.length);
      var m = rest.match(/(?:^|[\s:=<>(\u2265\u2264])(S|I|R)(?![A-Za-z])/);
      if (m) {
        seen[hit.a] = 1;
        rows.push({ field: hit.a, value: m[1].toUpperCase(), source: 'text pattern', confirmed: false });
      }
    });

    GENES.forEach(function (g) {
      var key = g.label.split(' or ')[0].replace('-like', '');
      if (new RegExp(key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*[:=]?\\s*(detected|positive|\\+)', 'i').test(t)) {
        rows.push({ field: 'Gene ' + g.label, value: 'detected', source: 'text pattern', confirmed: false });
      }
    });
    return rows;
  }


  function renderExtract() {
    var wrap = $('extractWrap');
    var host = $('extractTable');
    if (!wrap || !host) return;
    var cidNow = activeCulture().cid;
    extractRows = extractFor(cidNow);
    if (!extractRows.length) { wrap.hidden = true; return; }
    wrap.hidden = false;
    host.innerHTML = extractRows.map(function (r, i) {
      return '<div class="exrow"><label class="exchk"><input type="checkbox" data-i="' + i + '"' + (r.confirmed ? ' checked' : '') + '></label>' +
        '<span class="exf">' + esc(r.field) + '</span><span class="exv">' + esc(r.value) + '</span>' +
        '<span class="exs">' + esc(r.source) + '</span>' +
        '<span class="exstate">' + (r.confirmed ? 'confirmed' : 'not confirmed') + '</span></div>';
    }).join('');
    Array.prototype.forEach.call(host.querySelectorAll('input[type=checkbox]'), function (c) {
      c.addEventListener('change', function () {
        extractRows[parseInt(c.getAttribute('data-i'), 10)].confirmed = c.checked;
        renderExtract();
      });
    });
  }

  function applyExtract() {
    var applied = 0;
    var cidNow = activeCulture().cid;
    extractFor(cidNow).forEach(function (r) {
      if (!r.confirmed) return;
      if (r.field === 'Collected') { $('cdate').value = r.value; applied++; return; }
      if (r.field === 'Organism') {
        var sel = $('organism');
        for (var i = 0; i < sel.options.length; i++) {
          if (sel.options[i].text.toLowerCase().indexOf(r.value.toLowerCase()) >= 0) { sel.selectedIndex = i; applied++; break; }
        }
        return;
      }
      if (r.field.indexOf('Gene ') === 0) {
        var g = GENES.filter(function (x) { return r.field.indexOf(x.label.split(' or ')[0]) >= 0; })[0];
        if (g && state.genes.indexOf(g.id) < 0) { state.genes.push(g.id); applied++; }
        return;
      }
      var anti = ANTIBIOTICS.filter(function (a) { return a === r.field; })[0];
      if (anti) { state.susc[anti] = r.value.toLowerCase(); applied++; }
    });
    renderSuscGrid(); renderGeneGrid();
    if (typeof renderDecision === 'function') renderDecision();
    setUploadStatus(applied + ' confirmed field' + (applied === 1 ? '' : 's') + ' applied to the form.', 'ok');
    saveEditor(); renderCultureList();
  }

  function loadTesseract() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
      s.onload = function () { window.Tesseract ? resolve(window.Tesseract) : reject(new Error('no Tesseract')); };
      s.onerror = function () { reject(new Error('download failed')); };
      document.head.appendChild(s);
    });
  }

  // Grayscale, contrast stretch and upscale before OCR; returns a data URL.
  function preprocessImage(file, rotate) {
    return new Promise(function (resolve) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var scale = img.width < 1200 ? Math.min(3, 1800 / Math.max(1, img.width)) : 1.6;
          var w = Math.round(img.width * scale), h = Math.round(img.height * scale);
          var rot = rotate || 0;
          var cw = (rot === 90 || rot === 270) ? h : w;
          var ch = (rot === 90 || rot === 270) ? w : h;
          var cv = document.createElement('canvas');
          cv.width = cw; cv.height = ch;
          var ctx = cv.getContext('2d');
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cw, ch);
          ctx.translate(cw / 2, ch / 2);
          ctx.rotate(rot * Math.PI / 180);
          ctx.drawImage(img, -w / 2, -h / 2, w, h);
          var d = ctx.getImageData(0, 0, cw, ch), px = d.data, i, n = px.length;
          var min = 255, max = 0;
          for (i = 0; i < n; i += 4) {
            var g = (px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114) | 0;
            px[i] = px[i + 1] = px[i + 2] = g;
            if (g < min) min = g;
            if (g > max) max = g;
          }
          var span = Math.max(1, max - min);
          for (i = 0; i < n; i += 4) {
            var v = ((px[i] - min) * 255 / span);
            v = v < 128 ? v * 0.82 : 255 - (255 - v) * 0.82;
            v = Math.max(0, Math.min(255, v));
            px[i] = px[i + 1] = px[i + 2] = v;
          }
          ctx.putImageData(d, 0, 0);
          URL.revokeObjectURL(url);
          resolve(cv.toDataURL('image/png'));
        } catch (e) {
          URL.revokeObjectURL(url);
          resolve(null);
        }
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve(null); };
      img.src = url;
    });
  }

  function ocrRead(T, src) {
    return T.recognize(src, 'eng+ara').then(function (res) {
      return ((res && res.data && res.data.text) || '').trim();
    });
  }

  function thumbFor(file) {
    return new Promise(function (resolve) {
      if (!/^image\//.test(file.type || '')) { resolve(''); return; }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var size = 76;
          var cv = document.createElement('canvas'); cv.width = size; cv.height = size;
          var ctx = cv.getContext('2d');
          var s0 = Math.min(img.width, img.height);
          ctx.drawImage(img, (img.width - s0) / 2, (img.height - s0) / 2, s0, s0, 0, 0, size, size);
          URL.revokeObjectURL(url);
          resolve(cv.toDataURL('image/jpeg', 0.7));
        } catch (e) { URL.revokeObjectURL(url); resolve(''); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve(''); };
      img.src = url;
    });
  }

  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise(function (resolve, reject) {
      var sc = document.createElement('script');
      sc.src = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
      sc.onload = function () {
        if (!window.pdfjsLib) { reject(new Error('no pdfjs')); return; }
        try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js'; } catch (e) { }
        resolve(window.pdfjsLib);
      };
      sc.onerror = function () { reject(new Error('pdf reader did not load')); };
      document.head.appendChild(sc);
    });
  }

  function readPdf(file) {
    return loadPdfJs().then(function (pdfjs) {
      return file.arrayBuffer().then(function (buf) {
        return pdfjs.getDocument({ data: buf }).promise;
      }).then(function (doc) {
        var pages = [];
        var chain = Promise.resolve();
        for (var i = 1; i <= Math.min(doc.numPages, 12); i++) {
          (function (n) {
            chain = chain.then(function () {
              return doc.getPage(n).then(function (page) {
                return page.getTextContent().then(function (tc) {
                  var text = tc.items.map(function (it) { return it.str; }).join(' ');
                  if (text.replace(/\s/g, '').length >= 20) { pages.push(text); return null; }
                  // scanned page: render it and OCR the picture
                  var vp = page.getViewport({ scale: 2 });
                  var cv = document.createElement('canvas');
                  cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
                  return page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise.then(function () {
                    return loadTesseract();
                  }).then(function (T) {
                    return ocrRead(T, cv.toDataURL('image/png'));
                  }).then(function (t) { if (t) pages.push(t); }).catch(function () { });
                });
              });
            });
          })(i);
        }
        return chain.then(function () { return pages.join('\n'); });
      });
    });
  }

  function readTextFile(file) {
    return new Promise(function (resolve) {
      var fr = new FileReader();
      fr.onload = function () { resolve(String(fr.result || '')); };
      fr.onerror = function () { resolve(''); };
      fr.readAsText(file);
    });
  }

  function readOneFile(file) {
    var name = file.name || '';
    if (/\.(txt|csv)$/i.test(name) || (file.type || '').indexOf('text') === 0) return readTextFile(file);
    if (/pdf/i.test(file.type || '') || /\.pdf$/i.test(name)) return readPdf(file);
    if (/^image\//.test(file.type || '')) {
      return loadTesseract().then(function (T) {
        return preprocessImage(file, 0).then(function (clean) {
          if (!clean) throw new Error('image could not be prepared');
          return ocrRead(T, clean).then(function (text) {
            if (text.length >= 40) return text;
            return preprocessImage(file, 90).then(function (c90) { return c90 ? ocrRead(T, c90) : ''; })
              .then(function (t90) {
                if (t90.length > text.length) return t90;
                return preprocessImage(file, 270).then(function (c270) { return c270 ? ocrRead(T, c270) : ''; })
                  .then(function (t270) { return t270.length > text.length ? t270 : text; });
              });
          });
        });
      });
    }
    return Promise.reject(new Error('that file type is not read'));
  }

  function extractFor(cid) {
    return (state.extract || []).filter(function (r) { return String(r.cid) === String(cid); });
  }

  function mergeExtractFor(cid, rows, fileName) {
    if (!state.extract) state.extract = [];
    var existing = {};
    state.extract.forEach(function (r) {
      if (String(r.cid) === String(cid)) existing[r.field] = r;
    });
    rows.forEach(function (r) {
      var row = { field: r.field, value: r.value, source: fileName || r.source || 'text pattern', confirmed: false, cid: cid };
      if (existing[r.field]) {
        if (String(existing[r.field].value).toLowerCase() === String(r.value).toLowerCase()) return;
        row.field = r.field + ' (2)';
      }
      state.extract.push(row);
    });
    extractRows = extractFor(cid);
  }

  function runFileOcr(f) {
    f.state = 'reading';
    renderFiles();
    return readOneFile(f.file).then(function (text) {
      if (!text || text.replace(/\s/g, '').length < 12) {
        f.state = 'failed';
        f.note = 'could not be read: the text came back almost empty. Try a straighter photo with more light.';
        renderFiles();
        return;
      }
      var rows = parseCultureText(text);
      if (!rows.length) {
        f.state = 'failed';
        f.note = 'read, but no culture fields were recognised.';
        renderFiles();
        return;
      }
      mergeExtractFor(f.cid, rows, f.name);
      f.state = 'done';
      f.note = rows.length + ' field' + (rows.length === 1 ? '' : 's') + ' read, none confirmed yet.';
      renderFiles();
      renderCultureList();
      setUploadStatus('Read ' + rows.length + ' field' + (rows.length === 1 ? '' : 's') + ' from ' + f.name + '. Each one is listed below as not confirmed until you tick it.', '');
      if (String(activeCulture().cid) === String(f.cid)) renderExtract();
    }).catch(function (e) {
      f.state = 'failed';
      f.note = (e && e.message) || 'could not be read';
      renderFiles();
    });
  }

  function handleFiles(fileList) {
    var files = Array.prototype.slice.call(fileList || []);
    if (!files.length) return;
    var target = activeCulture();
    var chain = Promise.resolve();
    files.forEach(function (file) {
      var rec = { id: state.nextFid++, name: file.name || ('file ' + state.nextFid), type: file.type || '', size: file.size || 0, file: file, cid: target.cid, state: 'new', note: '', thumb: '' };
      state.files.push(rec);
      chain = chain.then(function () {
        return thumbFor(file).then(function (t) { rec.thumb = t; renderFiles(); });
      });
    });
    chain.then(function () {
      renderFiles();
      renderCultureList();
      if (files.length > 1) setUploadStatus(files.length + ' files added. Tick the ones you want and assign them to a culture, or move each file with its own menu.', '');
      // a single file keeps the old behaviour: read it into the active culture straight away
      if (files.length === 1) {
        var only = state.files[state.files.length - 1];
        runFileOcr(only);
      }
    });
  }

  function handleFile(file) { handleFiles([file]); }


  function wireCultures() {
    if (!$('uploadBtn')) return;
    $('uploadBtn').addEventListener('click', function () { $('uploadInput').click(); });
    $('uploadInput').addEventListener('change', function () { handleFiles(this.files); this.value = ''; });
    $('extractApply').addEventListener('click', applyExtract);
    $('cmethod').addEventListener('change', function () {
      state.rtype = this.value === 'culture' ? 'culture' : 'pcr';
      $('rtype').value = state.rtype;
      state.panel = this.value === 'biofire' ? state.panel : state.panel;
      renderCultureFields();
    });
    var panelEl = $('panel');
    if (panelEl) panelEl.addEventListener('change', function () { state.panel = this.value; saveEditor(); renderCultureFields(); renderCultureList(); });
    var orgEl = $('organism');
    if (orgEl) orgEl.addEventListener('change', function () {
      state.susc = {};
      renderSuscGrid();
      saveEditor();
      renderCultureList();
    });
    $('mrsa').addEventListener('change', function () { state.mrsa = this.value; saveEditor(); });
    if ($('addCulture')) $('addCulture').addEventListener('click', function () {
      saveEditor();
      state.cultures.push(blankCulture('culture'));
      state.ci = state.cultures.length - 1;
      state.susc = {}; state.genes = [];
      loadEditor();
    });
    if ($('addPanel')) $('addPanel').addEventListener('click', function () {
      saveEditor();
      state.cultures.push(blankCulture('pcr'));
      state.ci = state.cultures.length - 1;
      state.susc = {}; state.genes = [];
      loadEditor();
    });
    renderCultureList();
    renderFiles();
    renderSuscGrid(); renderGeneGrid();
  }

  // ---------- sepsis markers ----------
  var SSC = 'Surviving Sepsis Campaign 2021, Evans et al., Intensive Care Med 2021;47:1181-1247';
  var MARKERS = [
    { id: 'wbc', label: 'White cell count', unit: '10^9/L',
      interp: 'No guideline loaded here sets a white cell count threshold for starting or stopping antibiotics; the decision rests on clinical evaluation.',
      src: SSC + ', antimicrobial initiation recommendations 15-16' },
    { id: 'crp', label: 'C-reactive protein', unit: 'mg/L',
      interp: 'No guideline loaded here sets a C-reactive protein threshold for starting or stopping antibiotics.',
      src: SSC },
    { id: 'pct', label: 'Procalcitonin', unit: 'ng/mL',
      interp: 'Suggests against using procalcitonin plus clinical evaluation to decide when to start antimicrobials, compared with clinical evaluation alone (recommendation 16, weak, very low quality of evidence).',
      src: SSC + ', recommendation 16' }
  ];

  var MK_KEY = 'abx.markers.v1';
  function mkPrefs() {
    try {
      var o = JSON.parse(localStorage.getItem(MK_KEY) || 'null');
      if (!o || typeof o !== 'object') o = {};
      if (typeof o.section !== 'boolean') o.section = false;
      if (!o.cards || typeof o.cards !== 'object') o.cards = {};
      return o;
    } catch (e) { return { section: false, cards: {} }; }
  }
  function mkSave(p) {
    try { localStorage.setItem(MK_KEY, JSON.stringify(p)); } catch (e) { }
  }
  function cardOpen(id) {
    var p = mkPrefs();
    return p.cards[id] === undefined ? true : !!p.cards[id];
  }

  function markerRows(id) {
    if (!state.markers[id]) state.markers[id] = [];
    return state.markers[id];
  }

  function markerDelta(id) {
    var rows = markerRows(id).filter(function (r) { return r.value !== '' && !isNaN(parseFloat(r.value)); });
    if (rows.length < 2) return null;
    var a = parseFloat(rows[0].value), b = parseFloat(rows[rows.length - 1].value);
    var abs = b - a;
    var pct = a === 0 ? null : (abs / a) * 100;
    var dir = abs > 0 ? 'rising' : (abs < 0 ? 'falling' : 'unchanged');
    return { from: a, to: b, abs: abs, pct: pct, dir: dir, n: rows.length };
  }

  function sparkline(id) {
    var rows = markerRows(id).filter(function (r) { return r.value !== '' && !isNaN(parseFloat(r.value)); });
    if (rows.length < 2) return '';
    var vals = rows.map(function (r) { return parseFloat(r.value); });
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    var span = max - min || 1;
    var w = 260, h = 46, step = rows.length > 1 ? w / (rows.length - 1) : w;
    var pts = vals.map(function (v, i) {
      var x = i * step;
      var y = h - ((v - min) / span) * (h - 8) - 4;
      return x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');
    return '<svg class="spark" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none">' +
      '<polyline points="' + pts + '" fill="none" stroke="#12696A" stroke-width="2.5" stroke-linecap="round"/></svg>';
  }

  function renderMarkers() {
    var host = $('markersHost');
    if (!host) return;
    host.innerHTML = MARKERS.map(function (m) {
      var rows = markerRows(m.id);
      var d = markerDelta(m.id);
      var deltaText = d
        ? 'Change ' + (d.abs > 0 ? '+' : '') + d.abs.toFixed(2) + ' ' + m.unit +
          (d.pct === null ? '' : ' (' + (d.pct > 0 ? '+' : '') + d.pct.toFixed(0) + '%)') +
          ' · ' + d.dir
        : (rows.length === 1 ? 'One reading so far, no trend yet' : 'No readings yet');
      var body = rows.map(function (r, i) {
        return '<div class="mrow"><input class="mdate" type="date" data-m="' + m.id + '" data-i="' + i + '" value="' + esc(r.date || '') + '">' +
          '<input class="mval" type="number" step="any" inputmode="decimal" data-m="' + m.id + '" data-i="' + i + '" value="' + esc(r.value || '') + '" placeholder="value">' +
          '<span class="munit">' + esc(m.unit) + '</span>' +
          '<button class="mdel" type="button" data-m="' + m.id + '" data-i="' + i + '">x</button></div>';
      }).join('');
      var open = cardOpen(m.id);
      return '<div class="marker' + (open ? '' : ' shut') + '" data-card="' + m.id + '">' +
        '<button class="markerhead" type="button" data-fold="' + m.id + '" aria-expanded="' + (open ? 'true' : 'false') + '">' +
        '<b>' + esc(m.label) + '</b><span class="munit">' + esc(m.unit) + '</span>' +
        '<span class="mchev" aria-hidden="true">v</span></button>' +
        '<div class="markerbody">' +
        body + '<button class="ghost small" type="button" data-add="' + m.id + '">Add reading</button>' +
        sparkline(m.id) + '<p class="mdelta">' + esc(deltaText) + '</p>' +
        '<p class="mnote">' + esc(m.interp) + '</p>' +
        '<p class="msrc">Source: ' + esc(m.src) + '</p></div></div>';
    }).join('') + '<p class="note">Trend is the direction between the first and last reading. Every line above names its source. No numeric cut-off is shown because none of the sources loaded here sets one for these markers.</p>';

    Array.prototype.forEach.call(host.querySelectorAll('.mval, .mdate'), function (el) {
      el.addEventListener('change', function () {
        var id = el.getAttribute('data-m'), i = parseInt(el.getAttribute('data-i'), 10);
        var row = markerRows(id)[i];
        if (el.classList.contains('mval')) row.value = el.value; else row.date = el.value;
        renderMarkers();
      });
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-add]'), function (b) {
      b.addEventListener('click', function () {
        markerRows(b.getAttribute('data-add')).push({ date: '', value: '' });
        renderMarkers();
      });
    });
    Array.prototype.forEach.call(host.querySelectorAll('.mdel'), function (b) {
      b.addEventListener('click', function () {
        markerRows(b.getAttribute('data-m')).splice(parseInt(b.getAttribute('data-i'), 10), 1);
        renderMarkers();
      });
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-fold]'), function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-fold');
        var p = mkPrefs();
        p.cards[id] = !cardOpen(id);
        mkSave(p);
        renderMarkers();
      });
    });
    var sec = $('markersSection');
    if (sec) sec.classList.toggle('shut', !mkPrefs().section);
  }

  // ---------- v2.12 prior antibiotic / facility / renal context ----------
  function syncV212State() {
    var el;
    el = $('priorAgent'); if (el) state.priorAgent = el.value;
    el = $('priorResponse'); if (el) state.priorResponse = el.value;
    el = $('priorDays'); if (el) state.priorDays = num(el.value);
    el = $('priorPipTazoSusc'); if (el) state.priorPipTazoSusc = el.value || 'unknown';
    el = $('scrBase'); if (el) state.scrBase = num(el.value);
    el = $('scrTrend'); if (el) state.scrTrend = el.value;
    el = $('facilityProfile');
    if (el) {
      state.facility = el.value;
      try { localStorage.setItem('abx.facility.v1', state.facility || ''); } catch (e) { }
    }
    if (!state.nephro) state.nephro = [];
  }
  function ensureV212Fields() {
    if ($('v212Block') || !$('go')) return;
    var block = document.createElement('div');
    block.id = 'v212Block';
    block.innerHTML =
      '<p class="label">Prior antibiotic</p>' +
      '<div class="grid2">' +
      '<label class="field"><span>Agent before this one</span><select id="priorAgent">' +
      '<option value="">Not recorded</option>' +
      '<option value="meropenem">Meropenem</option>' +
      '<option value="imipenem">Imipenem</option>' +
      '<option value="ertapenem">Ertapenem</option>' +
      '<option value="doripenem">Doripenem</option>' +
      '<option value="piperacillin-tazobactam">Piperacillin-tazobactam</option>' +
      '<option value="cefepime">Cefepime</option>' +
      '<option value="ceftazidime">Ceftazidime</option>' +
      '<option value="ceftriaxone">Ceftriaxone</option>' +
      '<option value="levofloxacin">Levofloxacin</option>' +
      '<option value="vancomycin">Vancomycin</option>' +
      '<option value="other">Other antibiotic</option>' +
      '</select></label>' +
      '<label class="field"><span>Response to it</span><select id="priorResponse">' +
      '<option value="">Not recorded</option>' +
      '<option value="failed">Failed / no response</option>' +
      '<option value="improved">Improved</option>' +
      '<option value="unknown">Unknown</option>' +
      '</select></label>' +
      '<label class="field"><span>Days on it (approx.)</span><input id="priorDays" type="number" inputmode="numeric" min="0" placeholder="e.g. 90"></label>' +
      '<label class="field"><span>Confirmed susceptible to piperacillin-tazobactam (AST)?</span><select id="priorPipTazoSusc">' +
      '<option value="unknown">Unknown / not tested</option>' +
      '<option value="susceptible">Yes — AST susceptible</option>' +
      '<option value="resistant">No — AST resistant</option>' +
      '</select></label>' +
      '</div>' +
      '<p class="note">If a carbapenem failed and piperacillin-tazobactam susceptibility is not confirmed, the app will not step down empirically — it shows the treatment-failure pathway instead.</p>' +
      '<p class="label" style="margin-top:14px">Your facility</p>' +
      '<div class="grid2"><label class="field wide"><span>Dominant organism profile here (optional, descriptive)</span><select id="facilityProfile">' +
      '<option value="">Unknown / not set</option>' +
      '<option value="acinetobacter">Acinetobacter-dominant</option>' +
      '<option value="klebsiella-esbl">Klebsiella-ESBL dominant</option>' +
      '<option value="mrsa-high">MRSA prevalence high</option>' +
      '<option value="pseudomonas">Pseudomonas dominant</option>' +
      '</select></label></div>' +
      '<p class="note">Saved on this device only. No percentages are assumed — check your local antibiogram.</p>' +
      '<p class="label" style="margin-top:14px">Kidney context for vancomycin</p>' +
      '<div class="grid2">' +
      '<label class="field"><span>Baseline creatinine (mg/dL, if known)</span><input id="scrBase" type="number" inputmode="decimal" step="0.1" placeholder="e.g. 0.9"></label>' +
      '<label class="field"><span>Creatinine trend</span><select id="scrTrend">' +
      '<option value="">Not recorded</option>' +
      '<option value="rising">Rising</option>' +
      '<option value="stable">Stable</option>' +
      '<option value="falling">Falling</option>' +
      '</select></label>' +
      '</div>' +
      '<p style="font-size:11px;color:var(--muted);margin:10px 0 5px;font-weight:600">Nephrotoxic co-medication (tap to toggle)</p>' +
      '<div class="card" role="group" aria-label="Nephrotoxic co-medication">' +
      '<button class="src" type="button" data-nephro="pip-tazo" aria-pressed="false"><span><span class="n">Piperacillin-tazobactam</span></span><span class="box"></span></button>' +
      '<button class="src" type="button" data-nephro="aminoglycoside" aria-pressed="false"><span><span class="n">Aminoglycoside</span></span><span class="box"></span></button>' +
      '<button class="src" type="button" data-nephro="contrast" aria-pressed="false"><span><span class="n">IV contrast dye</span></span><span class="box"></span></button>' +
      '<button class="src" type="button" data-nephro="amphotericin" aria-pressed="false"><span><span class="n">Amphotericin B</span></span><span class="box"></span></button>' +
      '</div>' +
      '<p class="note">Only used to warn on vancomycin (AUC-guided dosing, ASHP/IDSA 2020). It never removes vancomycin automatically.</p>';
    var go = $('go');
    if (go && go.parentNode) go.parentNode.insertBefore(block, go);
    try {
      var saved = localStorage.getItem('abx.facility.v1');
      var fsel = $('facilityProfile');
      if (fsel && saved && FACILITY_PROFILES[saved]) fsel.value = saved;
    } catch (e) { }
    Array.prototype.forEach.call(block.querySelectorAll('[data-nephro]'), function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-nephro');
        var on = b.getAttribute('aria-pressed') === 'true';
        var i = state.nephro.indexOf(id);
        if (on && i >= 0) state.nephro.splice(i, 1);
        else if (!on && i < 0) state.nephro.push(id);
        b.setAttribute('aria-pressed', on ? 'false' : 'true');
        syncV212State(); renderChips();
      });
    });
    ['priorAgent', 'priorResponse', 'priorDays', 'priorPipTazoSusc', 'facilityProfile', 'scrBase', 'scrTrend'].forEach(function (id) {
      var el = $(id);
      if (!el) return;
      var handler = function () { syncV212State(); renderChips(); renderDecision(); };
      el.addEventListener('input', handler);
      el.addEventListener('change', handler);
    });
    syncV212State();
  }

  // ---------- start vs modify ----------
  function setMode(mode) {
    state.mode = mode;
    var segs = document.querySelectorAll('#modeGate .seg');
    Array.prototype.forEach.call(segs, function (s) {
      s.classList.toggle('on', s.getAttribute('data-mode') === mode);
    });
    $('modifyBlock').hidden = mode !== 'modify';
  }

  function decisionCard() {
    if (state.mode !== 'modify') return null;
    var lines = [];
    var current = ($('currentAgents').value || '').trim();
    if (!current) {
      lines.push({ kind: 'info', text: 'Enter the agents the patient is on now to get a decision.', src: '' });
      return { decision: 'Waiting for the current regimen', lines: lines };
    }
    var cultureBased = $('wasCulture').value === 'yes';
    var genes = state.genes || [];
    var confirmed = extractRows.filter(function (r) { return r.confirmed; });
    var res = [];

    if (!cultureBased) {
      res.push({ kind: 'change', text: 'The current choice was empirical. A culture or susceptibility result is what lets the app narrow or change it, so take one before changing the agent.', src: 'IDSA AMR guidance v4.0, 2024: prior organisms and their susceptibilities drive the choice' });
    }
    if (genes.length) {
      res.push({ kind: 'escalate', text: 'A resistance gene is recorded (' + genes.join(', ') + '), so cover for it or confirm the agent is active against it.', src: 'Resistance gene detected on the molecular panel' });
    }
    if (state.mdr && state.mdr.length) {
      res.push({ kind: 'escalate', text: 'MDR risk factors are selected, so the empirical choice needs to cover them until susceptibilities are back.', src: 'IDSA AMR guidance v4.0, 2024 / Tamma et al., CID 2023' });
    }
    var resistant = Object.keys(state.susc || {}).filter(function (a) { return state.susc[a] === 'r'; });
    var susceptible = Object.keys(state.susc || {}).filter(function (a) { return state.susc[a] === 's'; });
    if (priorBarrier(state)) {
      var onPipTazo = /piperacillin|tazobactam|tazo/i.test(current);
      res.push({ kind: 'change', text: (onPipTazo ? 'The patient is being stepped down to piperacillin-tazobactam after carbapenem failure, with no confirmed susceptibility recorded. Do not de-escalate empirically: take cultures before changing, review the prior AST, secure source control, and follow the resistance pathway for the organism/gene.' : 'A carbapenem is recorded as failed and no confirmed piperacillin-tazobactam susceptibility is recorded. Do not step down empirically: take cultures before changing, review the prior AST, secure source control, and follow the resistance pathway for the organism/gene.'), src: 'IDSA AMR guidance v4.0, 2024 (amr)' });
      susceptible = susceptible.filter(function (a) { return !/piperacillin|tazobactam/i.test(a); });
    } else if (priorDocumented(state)) {
      res.push({ kind: 'de-escalate', text: 'Prior carbapenem failure is recorded, but confirmed AST susceptibility to piperacillin-tazobactam is recorded too, so narrowing to it is a documented AST-based de-escalation — cite that AST result.', src: 'IDSA AMR guidance v4.0, 2024 (amr)' });
    }
    if (resistant.length) {
      var onResistant = resistant.filter(function (a) { return current.toLowerCase().indexOf(a.toLowerCase().split('-')[0]) >= 0; });
      if (onResistant.length) {
        res.push({ kind: 'change', text: 'The patient is on ' + onResistant.join(', ') + ' and the isolate is resistant to it. Change to an agent the isolate is susceptible to.', src: 'Susceptibility result entered in Cultures' });
      }
    }
    if (susceptible.length) {
      res.push({ kind: 'de-escalate', text: 'The isolate is susceptible to ' + susceptible.slice(0, 4).join(', ') + '. Narrowing to the smallest active agent is the guideline direction once susceptibilities are known.', src: 'IDSA AMR guidance v4.0, 2024' });
    }
    if (!res.length) {
      res.push({ kind: 'continue', text: 'Nothing in the entered data argues for a change. Continue the current regimen and reassess against the source and the trend.', src: 'No conflicting result recorded in this app' });
    }
    var order = { escalate: 0, change: 1, 'de-escalate': 2, continue: 3 };
    res.sort(function (a, b) { return order[a.kind] - order[b.kind]; });
    return { decision: decisionLabel(res[0].kind), lines: res };
  }

  function decisionLabel(kind) {
    if (kind === 'change') return 'Change the agent';
    if (kind === 'escalate') return 'Escalate cover';
    if (kind === 'de-escalate') return 'De-escalate';
    if (kind === 'continue') return 'Continue';
    if (kind === 'stop') return 'Stop';
    return 'Review';
  }

  function renderDecision() {
    syncV212State();
    var host = $('decisionHost');
    if (!host) return;
    var d = decisionCard();
    if (!d) { host.innerHTML = ''; return; }
    host.innerHTML = '<div class="decision"><p class="dl">Decision</p><p class="dv">' + esc(d.decision) + '</p>' +
      d.lines.map(function (l) {
        return '<div class="dline"><span class="dk ' + esc(l.kind) + '">' + esc(decisionLabel(l.kind)) + '</span>' +
          '<span class="dt">' + esc(l.text) + '</span>' +
          (l.src ? '<span class="ds">' + esc(l.src) + '</span>' : '') + '</div>';
      }).join('') + '</div>';
  }

  function wireMarkersGate() {
    var segs = document.querySelectorAll('#modeGate .seg');
    Array.prototype.forEach.call(segs, function (s) {
      s.addEventListener('click', function () {
        setMode(s.getAttribute('data-mode'));
        renderDecision();
      });
    });
    ['currentAgents', 'wasCulture', 'currentStart'].forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener('input', renderDecision);
      if (el && el.tagName === 'SELECT') el.addEventListener('change', renderDecision);
    });
    setMode(state.mode || 'start');
    renderMarkers();
    var mt = $('markersToggle');
    if (mt) mt.addEventListener('click', function () {
      var p2 = mkPrefs();
      p2.section = !p2.section;
      mkSave(p2);
      var sec = $('markersSection');
      if (sec) sec.classList.toggle('shut', !p2.section);
      mt.setAttribute('aria-expanded', p2.section ? 'true' : 'false');
    });
    var secNow = $('markersSection');
    if (secNow) secNow.classList.toggle('shut', !mkPrefs().section);
    if (mt) mt.setAttribute('aria-expanded', mkPrefs().section ? 'true' : 'false');
    renderDecision();
  }

  function cardHTML(r, index) {
    if (r.candidate) {
      var btns = r.candidates.map(function (c) {
        return '<button class="cand" type="button" data-pick="' + esc(c.id) + '"><b>' + esc(c.label) + '</b><span>' + esc(c.edition) + '</span></button>';
      }).join('');
      var more = '';
      if (state.moreCandidates && state.moreCandidates.length) {
        more = '<button class="cand more" type="button" data-more="1"><b>Show all sources</b><span>' + state.moreCandidates.length + ' more</span></button>';
      }
      return '<div class="regimen candwrap"><p class="agent">' + esc(r.agent) + '</p>' +
        '<p class="candwhy">' + esc(r.why) + '</p>' +
        (r.orgName ? '<p class="candorg">Organism read from the description: <b>' + esc(r.orgName) + '</b>. Its coverage is added to the regimen.</p>' : '') +
        '<div class="candlist">' + btns + more + '</div></div>';
    }
    if (r.notCovered) {
      return '<div class="notcov"><div class="t">' + esc(r.agent) + ' — not covered</div><div class="d">' + esc(r.why) + '</div></div>';
    }
    var h = '<div class="regimen">';
    if (r.tag) h += '<span class="tag">' + esc(r.tag) + '</span>';
    h += '<p class="agent"><button class="agentbtn" type="button" data-drug="' + esc(r.agent) + '">' + esc(r.agent) + '</button></p>';
    var longDose = r.dose.length > 42;
    h += '<p class="dose' + (longDose ? ' long' : '') + '">' + esc(r.dose) + '</p>';
    h += '<div class="kv"><div><b>Frequency</b>' + esc(r.frequency) + '</div><div><b>Duration</b>' + esc(r.duration) + '</div>' +
         (r.warning ? '<div><b>Check</b>' + esc(r.warning) + '</div>' : '') + '</div>';
    h += '<div class="source"><b>Source</b><span>' + esc(r.source) + '</span></div>';
    if (r.addOn) {
      h += '<div class="addon"><p class="al">Add</p><p class="agent">' + esc(r.addOn.agent) + '</p>' +
           '<p class="dose">' + esc(r.addOn.dose) + '</p><div class="kv"><div><b>Frequency</b>' + esc(r.addOn.frequency) +
           '</div><div><b>Duration</b>' + esc(r.addOn.duration) + '</div>' +
           (r.addOn.note ? '<div><b>Check</b>' + esc(r.addOn.note) + '</div>' : '') + '</div></div>';
    }
    h += '<div class="source" style="margin-top:10px"><b>Why</b><span>' + esc(r.why) + '</span></div>';
    h += '</div>';
    return h;
  }

  function renderResults() {
    var host = $('results');
    if (!state.results.length) { host.innerHTML = ''; return; }
    var shared = state.sharedNote ? '<div class="note" style="margin-bottom:11px">' + esc(state.sharedNote) + '</div>' : '';
    var facilityBanner = '';
    var flabel = facilityLabel(state);
    if (flabel) {
      facilityBanner = '<div class="mdrbanner"><b>Facility profile: ' + esc(flabel) + '</b>' +
        '<span>Empiric choices are flagged against this profile only. Confirm them against your local antibiogram — ideally ICU-specific — before acting; no prevalence percentages are assumed here.</span>' +
        '<span class="mdrbanner-src">ATS/IDSA 2016 HAP/VAP: build empiric regimens on the local antibiogram</span></div>';
    }
    var renalBanner = '';
    var rrisk = renalRisk(state);
    var hasVanco = state.results.some(function (r) { return /vancomycin/i.test(r.agent || ''); });
    if (rrisk.atRisk && hasVanco) {
      var pneumo = state.selected.indexOf('hapvap') >= 0 || state.site === 'Sputum or BAL';
      renalBanner = '<div class="mdrbanner warn"><b>Vancomycin nephrotoxicity risk</b>' +
        '<span>' + (rrisk.rising ? 'Creatinine is rising. ' : (rrisk.elevated ? 'Creatinine is elevated. ' : '')) + (rrisk.nephro.length ? 'Nephrotoxic co-medication: ' + esc(rrisk.nephro.join(', ')) + '. ' : '') + 'Use AUC-guided dosing (target 400-600 mg·h/L), check levels and hydration, and review the dose as creatinine moves. ' + (pneumo ? 'For pneumonia, daptomycin is not an option — pulmonary surfactant inactivates it; linezolid is the site-appropriate alternative to review.' : 'For non-pneumonia infection, daptomycin is an alternative to review — but never for pneumonia.') + '</span>' +
        '<span class="mdrbanner-src">ASHP/IDSA 2020 vancomycin guideline (vanco)</span></div>';
    }
    var mdrBanner = '';
    var rc = resistantCount(state.susc);
    if (rc >= 8 && rc === Object.keys(state.susc || {}).length) {
      mdrBanner += '<div class="mdrbanner warn"><b>Every agent entered is resistant</b>' +
        '<span>' + rc + ' agents are marked R and none S or I. That is possible in a highly resistant isolate, but it is also what a mistaken entry looks like. Check the susceptibility grid before acting on this regimen.</span>' +
        '<span class="mdrbanner-src">Entered in Cultures</span></div>';
    }
    if (state.mdr.length) {
      var names = state.mdr.map(function (id) {
        for (var i = 0; i < MDR.length; i++) if (MDR[i].id === id) return MDR[i].label;
        return id;
      });
      mdrBanner = '<div class="mdrbanner"><b>High risk for MDR — empiric regimen adjusted</b>' +
        '<span>Risk factors: ' + esc(names.join('; ')) + '. Escalate cover for the organism and source per the guideline named on each card, and tailor to the patient\'s prior cultures and local susceptibilities.</span>' +
        '<span class="mdrbanner-src">Risk factors: IDSA AMR guidance v4.0 2024 · Tamma et al., CID 2023 · ATS/IDSA 2016 HAP/VAP</span></div>';
    }
    var collective = '';
    var ents = cultures().filter(function (c) { return c.organism && Object.keys(c.susc || {}).length; });
    if (ents.length > 1) {
      var names = {};
      ents.forEach(function (c) { Object.keys(c.susc).forEach(function (a) { names[a] = 1; }); });
      var rows = Object.keys(names).map(function (a) {
        var cells = ents.map(function (c) {
          var v = (c.susc[a] || 'nd').toUpperCase();
          var cls = v === 'R' ? 'cu-r' : (v === 'S' ? 'cu-s' : 'cu-nd');
          return '<span class="' + cls + '" title="' + esc(c.organism) + '">' + v + '</span>';
        }).join('');
        var anyR = ents.some(function (c) { return c.susc[a] === 'r'; });
        return '<div class="curow' + (anyR ? ' curow-r' : '') + '"><span class="cuan">' + esc(a) + '</span><span class="cucells">' + cells + '</span></div>';
      }).join('');
      var heads = ents.map(function (c) { return '<span class="cuhead">' + esc(c.organism) + '</span>'; }).join('');
      collective = '<div class="regimen collective"><p class="agent">Across ' + ents.length + ' isolates</p>' +
        '<p class="candwhy">An agent is only offered when it is susceptible or not done in every isolate. Any R in any isolate removes it.</p>' +
        '<div class="cuhead-row"><span class="cuan"></span><span class="cucells">' + heads + '</span></div>' + rows + '</div>';
    }
    host.innerHTML = shared + facilityBanner + renalBanner + mdrBanner + collective + state.results.map(cardHTML).join('');
    Array.prototype.forEach.call(host.querySelectorAll('[data-pick]'), function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-pick');
        if (state.selected.indexOf(id) < 0) state.selected.push(id);
        state.other = '';
        var otherEl = $('other'); if (otherEl) otherEl.value = '';
        state.moreCandidates = null;
        build();
      });
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-more]'), function (b) {
      b.addEventListener('click', function () {
        var all = (state.moreCandidates || []).map(function (x) { return { id: x.id, score: 0 }; });
        var first = state.results[0];
        var list = first && first.candidates ? first.candidates.map(function (c) { return { id: c.id, score: 0 }; }).concat(all) : all;
        state.moreCandidates = null;
        state.results = [candidateCard(list, first ? first.orgName : null)];
        renderResults();
      });
    });
  }

  // ---------- run ----------
  function build() {
    readInputs();
    renderChips();
    $('error').hidden = true;
    state.results = []; state.sharedNote = '';

    var ids = state.selected.slice();
    var textOrg = state.other ? organismInText(state.other) : null;
    if (state.other) {
      var ranked = matchText(state.other);
      var top = ranked.length ? ranked[0] : null;
      if (top && (top.score >= 3 || ranked.length === 1)) {
        if (ids.indexOf(top.id) < 0) ids.push(top.id);
      } else if (ranked.length) {
        state.results = [candidateCard(ranked.slice(0, 3), textOrg)];
        renderResults(); return;
      } else {
        var all = DATA.infections.map(function (x) { return { id: x.id, score: 0 }; });
        state.results = [candidateCard(all.slice(0, 6), textOrg)];
        state.moreCandidates = all.slice(6);
        renderResults(); return;
      }
    }


    if (!ids.length) {
      if (!state.results.length) {
        $('error').hidden = false;
        $('error').textContent = 'Pick at least one infection source.';
        renderResults(); return;
      }
      renderResults(); return;
    }

    var weight = state.weight, crcl = crclOf(state);
    if (!weight || weight <= 0) { $('error').hidden = false; $('error').textContent = 'Enter the patient weight.'; renderResults(); return; }
    if (crcl == null) { $('error').hidden = false; $('error').textContent = 'Enter serum creatinine (or a measured CrCl).'; renderResults(); return; }

    var produced = [];
    saveEditor();
    var entries = cultures().filter(function (c) { return c.organism && (c.rtype === 'culture' || c.rtype === 'pcr' || c.rtype === 'pending'); });
    ids.forEach(function (id) {
      var inf = DATA.infections.filter(function (x) { return x.id === id; })[0];
      var p = Object.assign({}, state, { immuno: state.immuno, severity: id === 'pjp' ? (state.pjpSev === 'severe' ? 'pjpsevere' : 'pjp') : (id === 'prostatitis' ? state.prostType : state.severity) });
      if (entries.length) {
        entries.forEach(function (c) {
          var p2 = Object.assign({}, p, { site: c.site || p.site });
          var r = definitive(c.organism, 'unknown', p2, weight, crcl, id) || empiric(id, p2, weight, crcl);
          if (!r) r = notCoveredCard(inf ? inf.label : 'Infection', 'No regimen is loaded for this combination.');
          var where = (c.rtype === 'pcr' ? 'Panel' : 'Culture') + ': ' + (c.site || 'site not set') + ' · ' + c.organism;
          r.tag = inf ? inf.label + ' · ' + inf.edition : 'Source';
          r.why = where + '. ' + (r.why || '');
          produced.push(r);
        });
      } else {
        var r = empiric(id, p, weight, crcl);
        if (!r) r = notCoveredCard(inf ? inf.label : 'Infection', 'No regimen is loaded for this combination.');
        r.tag = inf ? inf.label + ' · ' + inf.edition : 'Source';
        produced.push(r);
      }
    });

    // merge identical agents across sources
    var seen = {}, merged = [];
    produced.forEach(function (r) {
      var key = r.agent + '|' + r.dose;
      if (seen[key]) { seen[key].tags.push(r.tag); return; }
      seen[key] = r; r.tags = [r.tag]; merged.push(r);
    });
    merged.forEach(function (r) {
      if (r.tags.length > 1) {
        r.tag = r.tags.join(' + ');
        r.why = 'The same agent covers more than one source in this patient, so it is printed once. ' + r.why;
      }
    });

    // Exclude any agent that is resistant in ANY entered culture, and record which entry blocks it.
    var entriesAll = cultures().filter(function (c) { return c.susc && Object.keys(c.susc).length; });
    var blocked = {};
    entriesAll.forEach(function (c, idx) {
      Object.keys(c.susc).forEach(function (a) {
        if (c.susc[a] === 'r') {
          var key = a.toLowerCase();
          if (!blocked[key]) blocked[key] = { agent: a, where: [] };
          blocked[key].where.push(cultureSummary(c, idx));
        }
      });
    });
    function agentBlocked(name) {
      var n = String(name || '').toLowerCase();
      var hit = null;
      Object.keys(blocked).forEach(function (k) {
        if (!hit && (n === k || n.indexOf(k) >= 0 || k.indexOf(n) >= 0)) hit = blocked[k];
      });
      return hit;
    }
    var excluded = [];
    merged = merged.filter(function (r) {
      var b = agentBlocked(r.agent);
      if (!b) return true;
      excluded.push({ agent: r.agent, where: b.where });
      return false;
    });
    if (excluded.length) {
      var lines = excluded.map(function (e) { return e.agent + ' (resistant in ' + e.where.join(', ') + ')'; });
      state.sharedNote = 'Excluded because the isolate is resistant: ' + lines.join('; ') + '. A resistant agent is never offered, not even as an alternative.';
    }
    if (!merged.length && excluded.length) {
      merged.push(notCoveredCard('No agent left after the susceptibility result',
        'Every agent this regimen could use is marked resistant in the culture entered: ' + excluded.map(function (e) { return e.agent; }).join(', ') +
        '. Confirm the susceptibility entry, or review the source for a combination outside this regimen.'));
    }

    if (textOrg) {
      var firstId = ids[0] || state.selected[0] || 'sepsis';
      var orgCard = definitive(textOrg, 'unknown', Object.assign({}, state, { site: state.site }), weight, crcl, firstId);
      if (orgCard) {
        orgCard.tag = 'Organism named in the description';
        orgCard.why = 'Read from the free text: ' + textOrg + '. ' + (orgCard.why || '');
        merged.unshift(orgCard);
      }
    }
    state.results = state.results.concat(merged);
    renderResults();
  }

  // ---------- updater ----------
  function loadCached() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var obj = JSON.parse(raw);
      if (obj && obj.sources) DATA = obj;
      paintStamp();
    } catch (e) { }
  }

  var APP_VERSION = '2.12';

  function paintStamp() {
    var foot = document.getElementById('foot');
    if (foot) foot.textContent = 'Sources checked ' + (DATA.checked || '18 Dec 2026');
    var st = $('stamp'); if (st) st.textContent = 'Sources checked ' + (DATA.checked || '18 Dec 2026');
    var vr = $('ver');
    if (!vr) {
      var credit = document.querySelector('.foot-credit');
      var host = document.querySelector('footer.foot') || document.body;
      vr = document.createElement('span');
      vr.id = 'ver';
      vr.className = 'foot-ver';
      if (credit && credit.parentNode) credit.parentNode.insertBefore(vr, credit);
      else host.appendChild(vr);
    }
    vr.textContent = 'v' + APP_VERSION;
    $('syncLabel').textContent = DATA.live ? 'Live' : 'Sources';
  }

  function checkUpdates() {
    var label = $('syncLabel');
    label.textContent = 'Checking…';
    var urls = MANIFEST_URLS;
    var attempt = function (i) {
      if (i >= urls.length) return Promise.reject(new Error('no endpoint'));
      return fetch(urls[i] + (urls[i].indexOf('?') >= 0 ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
        .catch(function () { return attempt(i + 1); });
    };
    return attempt(0)
      .then(function (obj) {
        if (!obj || !obj.sources || !obj.infections) throw new Error('bad manifest');
        if (!newer(obj.version, DATA.version)) throw new Error('not newer');
        obj.live = true;
        DATA = obj;
        localStorage.setItem(KEY, JSON.stringify(obj));
        paintStamp(); paintEvalBanner(); renderSources(); renderNotCoveredList(); renderCultureFields();
        label.textContent = 'Updated';
        setTimeout(paintStamp, 2500);
      })
      .catch(function () {
        label.textContent = DATA.live ? 'Live' : 'Bundled';
        setTimeout(paintStamp, 2500);
      });
  }

  // ---------- interface version indicator ----------
  var UI_BUILD = 915;
  function paintUIState() {
    var el = $('uiState');
    if (!el) return;
    el.textContent = 'Interface build ' + UI_BUILD + ' · checking the server…';
    var url = RAW + 'manifest.json?t=' + Date.now();
    fetch(url, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }).then(function (m) {
      var remote = m.uiVersion || 0;
      el.textContent = remote > UI_BUILD
        ? ('Interface build ' + UI_BUILD + ' · a newer one (' + remote + ') is published: tap Reload UI')
        : ('Interface build ' + UI_BUILD + ' · up to date (server ' + remote + ')');
    }).catch(function () {
      el.textContent = 'Interface build ' + UI_BUILD + ' · could not reach the server (offline or blocked)';
    });
  }

  // ---------- drug profiles ----------
  var DRUGS = { list: [], byName: {}, updated: '' };
  var DRUG_URLS = [RAW + 'drugs3.json', RAW + 'drugs2.json', RAW + 'drugs.json', CDN + 'drugs3.json', CDN + 'drugs2.json', CDN + 'drugs.json', 'drugs3.json', 'drugs2.json', 'drugs.json'];

  // Card labels carry qualifiers ("(empirical)", "high dose", "IV") and brand or short
  // names (Pip-Tazo, Co-trimoxazole). Match on the base molecule name.
  var DRUG_ALIASES = {
    vanc: 'vancomycin', vanco: 'vancomycin',
    piptazo: 'piperacillintazobactam', ptazo: 'piperacillintazobactam', tazocin: 'piperacillintazobactam', zosyn: 'piperacillintazobactam',
    cotrimoxazole: 'trimethoprimsulfamethoxazole', cotrimoxazol: 'trimethoprimsulfamethoxazole',
    tmpsmx: 'trimethoprimsulfamethoxazole', tmpsmx: 'trimethoprimsulfamethoxazole', smxtmp: 'trimethoprimsulfamethoxazole', bactrim: 'trimethoprimsulfamethoxazole', septra: 'trimethoprimsulfamethoxazole',
    unasyn: 'ampicillinsulbactam', maxipime: 'cefepime', flagyl: 'metronidazole', meronem: 'meropenem',
    targocid: 'teicoplanin', sulperazon: 'cefoperazonesulbactam',
    augmentin: 'amoxicillinclavulanate', clavulin: 'amoxicillinclavulanate', coamoxiclav: 'amoxicillinclavulanate',
    fortum: 'ceftazidime', rocephin: 'ceftriaxone', zyvox: 'linezolid', cubicin: 'daptomycin',
    cancidas: 'caspofungin', mycamine: 'micafungin', ambisome: 'amphotericinb',
    diflucan: 'fluconazole', vfend: 'voriconazole', tazobactam: 'piperacillintazobactam'
  };
  var DRUG_QUALIFIERS = ['empirical', 'empiric', 'iv', 'i v', 'po', 'oral', 'intravenous', 'high dose', 'low dose', 'loading dose', 'extended pulsed', 'extendedpulsed', 'once daily', 'adjunctive', 'prophylaxis', 'targeted', 'directed'];

  function drugKey(n) {
    var t = String(n || '').toLowerCase();
    t = t.replace(/&/g, ' and ').replace(/\([^)]*\)/g, ' ');
    t = t.replace(/[^a-z0-9]+/g, ' ');
    var words = t.split(' ').filter(function (w) {
      if (!w) return false;
      if (DRUG_QUALIFIERS.indexOf(w) >= 0) return false;
      return true;
    });
    t = words.join('');
    return DRUG_ALIASES[t] || t;
  }

  function drugParts(n) {
    var raw = String(n || '');
    raw = raw.replace(/\([^)]*\)/g, ' ');
    var parts = raw.split(/\s+with\s+|\s+or\s+|\s+plus\s+|\s*\+\s*|\s*,\s*|\s+and\s+/i)
      .map(function (x) { return x.trim(); })
      .filter(function (x) { return x.length > 2; });
    return parts;
  }

  function findDrug(name) {
    var k = drugKey(name);
    if (k && DRUGS.byName[k]) return { drug: DRUGS.byName[k], exact: true };
    // prefix match: "vancomycin hydrochloride" -> "vancomycin"
    var keys = Object.keys(DRUGS.byName);
    for (var i = 0; i < keys.length; i++) {
      var dk = keys[i];
      if (dk.length < 5) continue;
      if (k.indexOf(dk) === 0 || dk.indexOf(k) === 0) return { drug: DRUGS.byName[dk], exact: false };
    }
    return null;
  }

  function findDrugsForCard(name) {
    var hits = [], seen = {};
    var direct = findDrug(name);
    if (direct) { return { list: [direct.drug], unresolved: [] }; }
    drugParts(name).forEach(function (part) {
      var m = findDrug(part);
      if (m && !seen[drugKey(m.drug.name)]) { seen[drugKey(m.drug.name)] = 1; hits.push(m.drug); }
    });
    return { list: hits, unresolved: [] };
  }

  var NO_PROFILE = {
    'prednisone': 'Adjunctive corticosteroid, not an antibiotic. The dose and duration are on the regimen card and in the guideline it names.',
    'aciclovir': 'Antiviral, not an antibiotic. No antibiotic profile applies; the regimen card and its guideline carry the dose.',
    'ganciclovir': 'Antiviral, not an antibiotic. No antibiotic profile applies; the regimen card and its guideline carry the dose.',
    'valganciclovir': 'Antiviral, not an antibiotic. No antibiotic profile applies; the regimen card and its guideline carry the dose.',
    'oseltamivir': 'Antiviral, not an antibiotic. No antibiotic profile applies; the regimen card and its guideline carry the dose.',
    'teicoplanin': 'No US label. European SmPC (Targocid) profile is being added.',
    'cefoperazonesulbactam': 'No US label. European SmPC profile is being added.'
  };

  function indexDrugs(obj) {
    var out = { list: [], byName: {}, updated: '' };
    if (!obj || !obj.drugs) return out;
    out.updated = obj.updated || '';
    obj.drugs.forEach(function (d) {
      if (!d || !d.name) return;
      out.list.push(d);
      out.byName[drugKey(d.name)] = d;
      (d.aliases || []).forEach(function (a) { out.byName[drugKey(a)] = d; });
    });
    return out;
  }

  function loadDrugs() {
    var attempt = function (i) {
      if (i >= DRUG_URLS.length) return Promise.reject(new Error('no drugs file'));
      return fetch(DRUG_URLS[i] + (DRUG_URLS[i].indexOf('?') >= 0 ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
        .then(function (obj) { DRUGS = indexDrugs(obj); })
        .catch(function () { return attempt(i + 1); });
    };
    return attempt(0).catch(function () { });
  }

  var DRUG_FIELDS = [
    ['cls', 'Class'],
    ['moa', 'Mechanism of action'],
    ['spectrum', 'Spectrum and use'],
    ['dose', 'Dosing in this app'],
    ['admin', 'Administration tips'],
    ['renal', 'Renal adjustment'],
    ['hepatic', 'Hepatic adjustment'],
    ['geriatric', 'Geriatric use'],
    ['monitor', 'Monitoring'],
    ['side', 'Side effects'],
    ['contra', 'Contraindications'],
    ['interact', 'Drug interactions'],
    ['pregnancy', 'Pregnancy and breastfeeding']
  ];

  // The bundled index.html of older installs has no drug sheet markup, and the remote
  // interface cannot replace index.html. Build the sheet in the DOM when it is missing.
  function ensureDrugSheet() {
    if ($('drugSheet')) return;
    var sh = document.createElement('div');
    sh.id = 'drugSheet'; sh.className = 'sheet';
    sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true');
    sh.setAttribute('aria-labelledby', 'drugTitle'); sh.hidden = true;
    sh.innerHTML = '<button id="drugClose" class="sheet-close" type="button" aria-label="Close">&times;</button>' +
      '<p id="drugTitle" class="sheet-title">Drug profile</p>' +
      '<p id="drugSub" class="sheet-sub"></p>' +
      '<div id="drugBody" class="drugbody"></div>' +
      '<p id="drugFoot" class="sheet-foot"></p>';
    document.body.appendChild(sh);
    var c = $('drugClose');
    if (c) c.addEventListener('click', function () { closeDrug(); });
  }

  function renderDrug(name) {
    ensureDrugSheet();
    var found = findDrugsForCard(name);
    var d = found.list.length === 1 ? found.list[0] : null;
    $('drugTitle').textContent = name;
    $('drugSub').textContent = d ? (d.cls || '') : (found.list.length > 1 ? 'This card names more than one agent' : '');
    var body = $('drugBody');
    if (!d && found.list.length > 1) {
      body.innerHTML = '<div class="dsec"><h4>Profiles in this card</h4><p>' +
        found.list.map(function (x) { return '<button class="dpill" type="button" data-drug="' + esc(x.name) + '">' + esc(x.name) + '</button>'; }).join(' ') +
        '</p><span class="dsrc">Source: the label of each agent</span></div>';
      $('drugFoot').textContent = DRUGS.updated ? ('Profiles updated ' + DRUGS.updated) : '';
      return;
    }
    if (!d) {
      var why = NO_PROFILE[drugKey(name)] || 'No profile is loaded for this entry yet. It names a therapy rather than one antibiotic, or an agent the app does not carry: the regimen card and the guideline it names carry the choice and the dose.';
      body.innerHTML = '<div class="dsec"><h4>Profile</h4><p>' + esc(why) + '</p>' +
        '<span class="dsrc">Source: not loaded</span></div>';
      $('drugFoot').textContent = DRUGS.updated ? ('Profiles updated ' + DRUGS.updated) : '';
      return;
    }
    var html = '';
    if (d.noLabel) {
      html += '<div class="dsec"><h4>Label</h4><p>' + esc(d.noLabel) + '</p></div>';
    }
    DRUG_FIELDS.forEach(function (f) {
      if (f[0] === 'admin' && d.adminLines && d.adminLines.length) {
        html += '<div class="dsec"><h4>' + esc(f[1]) + '</h4><div class="dlines">' +
          d.adminLines.map(function (ln) {
            return '<div class="dline"><p><b>' + esc(ln.label) + ':</b> ' + esc(ln.text) + '</p>' +
              '<span class="dsrc">Source: ' + esc(ln.src || (d.src && d.src.admin) || '') + '</span></div>';
          }).join('') + '</div></div>';
        return;
      }
      var v = d[f[0]];
      if (!v) return;
      html += '<div class="dsec"><h4>' + esc(f[1]) + '</h4><p>' + esc(v) + '</p>' +
        (d.src && d.src[f[0]] ? '<span class="dsrc">Source: ' + esc(d.src[f[0]]) + '</span>' : '') + '</div>';
    });
    if (d.tags && d.tags.length) {
      html = '<div class="dsec"><h4>At a glance</h4><p>' + d.tags.map(function (t) { return '<span class="dpill">' + esc(t) + '</span>'; }).join('') + '</p></div>' + html;
    }
    body.innerHTML = html || '<div class="dsec"><p>No sections loaded for this agent.</p></div>';
    $('drugFoot').textContent = (d.source ? ('Reference: ' + d.source + '. ') : '') + (DRUGS.updated ? ('Profiles updated ' + DRUGS.updated + '.') : '');
  }

  function openDrug(name) {
    renderDrug(name);
    var sh = $('drugSheet');
    sh.hidden = false;
    requestAnimationFrame(function () { sh.classList.add('on'); });
  }
  function closeDrug() {
    var sh = $('drugSheet');
    sh.classList.remove('on');
    setTimeout(function () { sh.hidden = true; }, 220);
  }

  function wireDrugs() {
    if ($('drugClose')) $('drugClose').addEventListener('click', closeDrug);
    document.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== document.body) {
        if (t.getAttribute && t.getAttribute('data-drug')) { openDrug(t.getAttribute('data-drug')); return; }
        t = t.parentNode;
      }
    });
    loadDrugs().then(function () { });
  }

  // ---------- notices ----------
  function readSeen() {
    try { return JSON.parse(localStorage.getItem(NKEY) || '[]'); } catch (e) { return []; }
  }
  function markSeen(ids) {
    var seen = readSeen();
    ids.forEach(function (id) { if (seen.indexOf(id) < 0) seen.push(id); });
    try { localStorage.setItem(NKEY, JSON.stringify(seen)); } catch (e) { }
  }
  function unreadNotices() {
    var seen = readSeen();
    return (NOTICES.notices || []).filter(function (n) { return seen.indexOf(n.id) < 0; });
  }
  function paintEvalBanner() {
    var text = (DATA && DATA.banner) || '';
    var host = $('evalBanner');
    if (!text) { if (host) host.hidden = true; return; }
    if (!host) {
      host = document.createElement('div');
      host.id = 'evalBanner';
      host.className = 'eval-banner';
      host.setAttribute('role', 'note');
      document.body.insertBefore(host, document.body.firstChild);
    }
    host.textContent = text;
    host.hidden = false;
  }

  function paintNotices() {
    var unread = unreadNotices();
    var badge = $('bellCount');
    badge.hidden = unread.length === 0;
    badge.textContent = unread.length;
    var banner = $('noticeBanner');
    if (unread.length) {
      var first = unread[0];
      banner.hidden = false;
      banner.textContent = (unread.length === 1 ? 'New notice: ' : unread.length + ' new notices: ') + first.title + '  ›';
    } else banner.hidden = true;
  }
  function renderNotices() {
    var seen = readSeen();
    $('noticesList').innerHTML = (NOTICES.notices || []).map(function (n) {
      var unread = seen.indexOf(n.id) < 0;
      return '<div class="notice-item' + (unread ? ' unread' : '') + (n.kind === 'warning' ? ' warning' : '') + '">' +
        '<p class="nt">' + esc(n.title) + '</p>' +
        '<p class="nd">' + esc(n.date || '') + (n.kind ? ' · ' + esc(n.kind) : '') + '</p>' +
        '<p class="nb">' + esc(n.body) + '</p></div>';
    }).join('');
  }
  function openNotices() {
    renderNotices();
    var nsOpen = $('noticesSheet');
    nsOpen.hidden = false;
    requestAnimationFrame(function () { nsOpen.classList.add('on'); });
    markSeen((NOTICES.notices || []).map(function (n) { return n.id; }));
    paintNotices();
    paintEvalBanner();
    paintUIState();
    // the Reload UI control must be reachable without scrolling on any screen height
    (function () {
      var sheet = $('noticesSheet'), rl = $('reloadUI'), list = $('noticesList');
      if (!sheet || !rl || !list) return;
      if (rl.parentNode === sheet && sheet.firstElementChild && sheet.firstElementChild.nextElementSibling !== list) return;
      var head = sheet.querySelector('.sheet-head');
      if (head && head.parentNode === sheet) head.parentNode.insertBefore(rl, head.nextSibling);
      else sheet.insertBefore(rl, sheet.firstChild);
      rl.style.position = 'sticky';
      rl.style.top = '0';
      rl.style.zIndex = '2';
    })();
  }
  function loadNotices() {
    var urls = NOTICE_URLS;
    var attempt = function (i) {
      if (i >= urls.length) return Promise.reject(new Error('no endpoint'));
      return fetch(urls[i] + (urls[i].indexOf('?') >= 0 ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
        .then(function (obj) {
          if (!obj || !obj.notices) throw new Error('bad notices');
          NOTICES = obj;
          paintNotices();
        })
        .catch(function () { return attempt(i + 1); });
    };
    return attempt(0).catch(function () { paintNotices(); });
  }

  // ---------- boot ----------

  // ---------- contact ----------
  var CONTACT_TO = 'sis.support.eg@gmail.com';
  function contactEndpoint() { return (DATA && DATA.contactEndpoint) || 'https://formspree.io/f/xyejddbe'; }

  function contactBody() {
    var name = ($('cName').value || '').trim();
    var email = ($('cEmail').value || '').trim();
    var msg = ($('cMsg').value || '').trim();
    var ver = APP_VERSION;
    var dev = navigator.userAgent || 'unknown device';
    return {
      name: name, email: email, message: msg,
      subject: '[Antibiotic of Choice] ' + (msg.split('\n')[0].slice(0, 70) || 'Message from the app'),
      details: 'App version ' + ver + '\nDevice: ' + dev
    };
  }

  function contactText() {
    var b = contactBody();
    return b.subject + '\n\nFrom: ' + b.name + ' <' + b.email + '>\n' + b.details + '\n\n' + b.message;
  }

  function setContactStatus(text, kind) {
    var el = $('contactStatus');
    el.hidden = false;
    el.textContent = text;
    el.className = 'contact-status ' + (kind || '');
  }

  function openContact() {
    $('contactScrim').hidden = false; $('contactSheet').hidden = false;
    requestAnimationFrame(function () {
      $('contactScrim').classList.add('on'); $('contactSheet').classList.add('on');
    });
  }
  function closeContact() {
    $('contactScrim').classList.remove('on'); $('contactSheet').classList.remove('on');
    setTimeout(function () { $('contactScrim').hidden = true; $('contactSheet').hidden = true; }, 220);
  }

  function sendContact() {
    var b = contactBody();
    if (!b.name || !b.email || !b.message) {
      setContactStatus('Add your name, an email for the reply, and a message.', 'bad');
      return;
    }
    var endpoint = contactEndpoint();
    $('contactFallback').hidden = true;
    if (!endpoint) {
      setContactStatus('The message was not sent. Copy it or open it in your mail app, both go to ' + CONTACT_TO + '.', 'bad');
      $('contactFallback').hidden = false;
      return;
    }
    setContactStatus('Sending…', '');
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        _subject: b.subject,
        name: b.name,
        email: b.email,
        message: b.message + '\n\n' + b.details,
        version: APP_VERSION,
        device: (navigator.userAgent || '').slice(0, 240)
      })
    }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      setContactStatus('Message sent. A reply comes to ' + b.email + '.', 'ok');
      $('cMsg').value = '';
    }).catch(function () {
      setContactStatus('The message was not sent. Copy it or open it in your mail app, both go to ' + CONTACT_TO + '.', 'bad');
      $('contactFallback').hidden = false;
    });
  }

  function wireContact() {
    if (!$('contactBtn')) return;
    $('contactBtn').addEventListener('click', openContact);
    $('contactClose').addEventListener('click', closeContact);
    $('contactScrim').addEventListener('click', closeContact);
    $('contactSend').addEventListener('click', sendContact);
    $('contactCopy').addEventListener('click', function () {
      var text = contactText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          setContactStatus('Message copied. Paste it into any mail to ' + CONTACT_TO + '.', 'ok');
        }).catch(function () {
          setContactStatus('Could not copy. Select the text and copy it by hand.', 'bad');
        });
      } else {
        setContactStatus('Could not copy. Select the text and copy it by hand.', 'bad');
      }
    });
    $('contactMail').addEventListener('click', function () {
      var b = contactBody();
      location.href = 'mailto:' + CONTACT_TO + '?subject=' + encodeURIComponent(b.subject) +
        '&body=' + encodeURIComponent(b.message + '\n\n' + b.details + '\nFrom: ' + b.name + ' <' + b.email + '>');
    });
  }

  function boot() {
    $('site').innerHTML = SITES.map(function (s) { return '<option>' + s + '</option>'; }).join('');
    $('organism').innerHTML = ORGANISMS.map(function (o) { return '<option>' + o + '</option>'; }).join('');
    ensureV212Fields();
    var geneEl = $('gene');
    if (geneEl) geneEl.innerHTML = GENES.map(function (g) { return '<option value="' + g.id + '">' + g.label + '</option>'; }).join('');

    ['weight', 'age', 'sex', 'scr', 'crclIn', 'allergy', 'sepsis', 'risk', 'other'].forEach(function (id) {
      $(id).addEventListener('input', function () { readInputs(); renderChips(); });
      $(id).addEventListener('change', function () { readInputs(); renderChips(); });
    });
    $('pjpSev').addEventListener('change', function () { state.pjpSev = this.value; });
    $('prostType').addEventListener('change', function () { state.prostType = this.value; });
    ['rtype', 'site', 'organism'].forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener('change', function () { readInputs(); renderCultureFields(); });
    });
    $('tImmuno').addEventListener('click', function () {
      state.immuno = !state.immuno; this.querySelector('.sw').classList.toggle('on', state.immuno); renderChips();
    });
    $('go').addEventListener('click', build);
    $('sync').addEventListener('click', function () { checkUpdates().then(loadNotices); });
    $('bell').addEventListener('click', openNotices);
    $('noticeBanner').addEventListener('click', openNotices);
    $('closeNotices').addEventListener('click', function () {
      var nsClose = $('noticesSheet');
      nsClose.classList.remove('on');
      setTimeout(function () { nsClose.hidden = true; }, 240);
    });

    loadCached();
    paintStamp();
    wireDrawer();
    wireMdr();
    wireContact();
    wireDrugs();
    wireCultures();
    wireMarkersGate();
    renderSources();
    renderNotCoveredList();
    renderCultureFields();
    renderChips();
    checkUpdates().then(loadNotices);
    paintNotices();
    paintEvalBanner();
    var rl = $('reloadUI');
    if (rl) rl.addEventListener('click', function () {
      rl.textContent = 'Checking…';
      if (window.__abxReloadUI) window.__abxReloadUI(); else location.reload();
    });
    window.__abxBooted = true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
