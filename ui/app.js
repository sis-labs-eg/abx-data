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
      cmv:        { name: 'ECIL-7 2017 cytomegalovirus guideline', href: 'https://ecil-leukaemia.com/en/resources/publications' }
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
      { id: '2026-12-18-notices', date: '18 Dec 2026', kind: 'info', title: 'Notices are on',
        body: 'This screen is where source updates and new versions appear. It is read from the same place as the guidelines, so it can be updated without installing a new build.' },
      { id: '2026-12-18-review', date: '18 Dec 2026', kind: 'warning', title: 'Prototype for review only',
        body: 'Every dose in this build is transcribed from a guideline table or a product label, but none of it has been signed off for clinical use yet. Treat the numbers as a draft to review.' }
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
      if (p.allergy === 'anaphylaxis') {
        var az = aztreonam(crcl);
        return R('Aztreonam' + (p.risk ? ' with vancomycin' : ''), 'Aztreonam ' + az.dose + (p.risk ? ', vancomycin ' + v.dose : ''),
          'Aztreonam ' + az.frequency.toLowerCase() + (p.risk ? '; vancomycin ' + v.frequency.toLowerCase() : ''),
          '7 days for VAP and HAP, extended if the response is slow',
          'With a severe penicillin reaction a beta-lactam is avoided. Aztreonam is the guideline alternative for gram-negative cover and leaves the gram-positive side to vancomycin; a carbapenem such as meropenem ' + m.dose + ' ' + m.frequency.toLowerCase() + ' is the other option once cross-reactivity has been considered.',
          id, { warning: p.risk ? v.warning : az.warning });
      }
      var pt = pipTazo(crcl, true);
      return R('Piperacillin-tazobactam' + (p.risk ? ' with vancomycin' : ''),
        pt.dose + (p.risk ? ', vancomycin ' + v.dose : ''),
        pt.frequency + (p.risk ? '; vancomycin ' + v.frequency.toLowerCase() : ''),
        '7 days for VAP and HAP, extended if the response is slow',
        p.risk ? 'MRSA risk factors justify adding vancomycin or linezolid. Meropenem ' + m.dose + ' ' + m.frequency.toLowerCase() + ' covers resistant gram-negative organisms.'
               : 'Without MRSA risk factors the guideline advises against routine MRSA coverage. Meropenem is the carbapenem alternative.',
        id, { warning: p.risk ? v.warning : undefined });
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
      'MRSA is treated with vancomycin dosed by weight and adjusted to AUC. Daptomycin ' + mg(8 * weight) + ' once daily is the alternative.', id, { warning: v.warning });
    if (g === 'MSSA') return R('Nafcillin or oxacillin', '2 g IV', 'Every 4 hours', 'Duration by site',
      'A methicillin-susceptible staphylococcus takes an antistaphylococcal penicillin. Cefazolin 2 g every 8 hours is the alternative.', id);
    if (g === 'ESBL-producing Enterobacterales') return (function () { var m = meropenem(crcl); return R('Meropenem', m.dose, m.frequency, 'Duration by site',
      'An extended-spectrum beta-lactamase producer takes a carbapenem. Oral options follow the resistance guidance when susceptibility is confirmed.', id); })();
    if (g === 'Pseudomonas aeruginosa') return (function () { var pt = pipTazo(crcl, id === 'hapvap'); return R('Piperacillin-tazobactam', pt.dose, pt.frequency, 'Duration by site',
      'A susceptible Pseudomonas isolate is covered by an antipseudomonal beta-lactam. Resistance, including difficult-to-treat resistance, follows the 2026 resistance guidance.', id); })();
    if (g === 'Enterococcus faecalis') return R('Ampicillin', '2 g IV', 'Every 4 hours', 'Duration by site',
      'Enterococcus faecalis is treated with ampicillin, with ceftriaxone or gentamicin added for endocarditis. The renal schedule is not in the sources loaded here.', id,
      { warning: 'Renal adjustment for ampicillin: review source.' });
    if (g === 'Enterococcus faecium') return R('Linezolid', '600 mg IV', 'Every 12 hours', 'Duration by site',
      'Enterococcus faecium is usually ampicillin resistant, so linezolid or daptomycin (not for pneumonia) is used.', id);
    if (g === 'E. coli' || g === 'Klebsiella pneumoniae' || g === 'Enterobacter species') {
      if (susc === 'r') return (function () { var m = meropenem(crcl); return R('Meropenem', m.dose, m.frequency, 'Duration by site',
        'A resistant Enterobacterales isolate takes a carbapenem; the resistance guidance covers the newer beta-lactam combinations.', id); })();
      return R('Ceftriaxone', '2 g IV', 'Once daily', 'Duration by site',
        'A susceptible Enterobacterales isolate is treated with a third-generation cephalosporin once susceptibility is known.', id);
    }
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
      'mecA confirms methicillin resistance, so the isolate behaves as MRSA and takes vancomycin or daptomycin. ' + caveat, 'hapvap', { warning: vanco(weight, crcl).warning });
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

  function notCoveredCard(title, detail) {
    return { agent: title, dose: 'No agent and no dose shown', frequency: 'Review source', duration: 'Review source',
      why: detail, source: 'Review source', href: 'https://www.idsociety.org/guidelines/', notCovered: true };
  }

  // ---------- free text matching ----------
  var MATCH = [
    [/c\.?\s?difficile|cdiff|pseudomembranous/, 'cdiff'],
    [/ventilator|vap\b|hospital-acquired pneumonia|hap\b/, 'hapvap'],
    [/urinary|urosepsis|pyeloneph|catheter-associated uti/, 'cuti'],
    [/meningitis|encephalitis|\bcsf\b/, 'meningitis'],
    [/endocarditis|prosthetic valve infection/, 'ie'],
    [/cellulitis|abscess|necrotising fasciitis|necrotizing fasciitis|soft tissue/, 'ssti'],
    [/intra-abdominal|intraabdominal|peritonitis|cholangitis|diverticulitis|appendicitis/, 'iai'],
    [/sepsis|septic shock/, 'sepsis']
  ];
  var NOTCOV = /community[- ]acquired pneumonia|aspiration|catheter[- ]related|bloodstream infection|line infection|neutropeni|osteomyelitis|prosthetic joint|prostatitis|epididymitis|chorioamnionitis|endometritis|pelvic inflammatory|diabetic foot|fungal|candidaemia|candidemia|viral/;

  function matchOther(text) {
    var t = (text || '').toLowerCase(), hits = [];
    MATCH.forEach(function (m) { if (m[0].test(t)) hits.push(m[1]); });
    if (hits.length === 1) return hits[0];
    if (hits.length === 0 && NOTCOV.test(t)) return 'notcovered';
    return null;
  }

  // ---------- state ----------
  var state = {
    weight: null, age: null, sex: 'male', scr: null, crcl: null,
    allergy: 'none', sepsis: false, risk: false, immuno: false,
    selected: [], other: '', severity: 'severe', valve: 'native',
    rtype: 'none', site: 'Blood', organism: 'MSSA', susc: 'unknown', panel: 'Blood Culture Identification', gene: 'none',
    pjpSev: 'mild', prostType: 'cbp', mdr: [], panel: 'bcid2', mrsa: 'nd', susc: {}, genes: [], markers: {}, mode: 'start', results: []
  };

  var ORGANISMS = ['MSSA', 'MRSA', 'Coagulase-negative staphylococcus', 'E. coli', 'Klebsiella pneumoniae', 'ESBL-producing Enterobacterales', 'Pseudomonas aeruginosa', 'Enterobacter species', 'Enterococcus faecalis', 'Enterococcus faecium', 'Streptococcus pneumoniae', 'Streptococcus species', 'Candida species', 'Other'];
  var SITES = ['Blood', 'Urine', 'Sputum or BAL', 'Wound or skin', 'Intra-abdominal', 'CSF', 'Surveillance swab'];
  var GENES = [['none', 'None reported'], ['mecA', 'mecA'], ['vanA', 'vanA'], ['KPC', 'KPC'], ['NDM', 'NDM'], ['OXA-48', 'OXA-48'], ['CTX-M', 'CTX-M']];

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
  }

  // ---------- render ----------
  function renderChips() {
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
  var ANTIBIOTICS = ['Ampicillin', 'Oxacillin', 'Cefazolin', 'Ceftriaxone', 'Cefepime',
    'Piperacillin-tazobactam', 'Meropenem', 'Ertapenem', 'Ciprofloxacin', 'Levofloxacin',
    'Gentamicin', 'Amikacin', 'Vancomycin', 'Linezolid', 'Daptomycin', 'Clindamycin',
    'Metronidazole', 'Trimethoprim-sulfamethoxazole', 'Colistin'];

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

  function renderSuscGrid() {
    var host = $('suscGrid');
    if (!host) return;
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
    var t = text.replace(/\r/g, '');
    var orgMatch = t.match(/(?:organism|isolate|growth of|grew)[:\s]+([A-Z][a-z]+ [a-z]+)/i);
    if (orgMatch) rows.push({ field: 'Organism', value: orgMatch[1].trim(), source: 'text pattern', confirmed: false });
    var dateMatch = t.match(/(?:collected|collection date|specimen date)[:\s]+(\d{4}-\d{2}-\d{2}|\d{2}[\/.]\d{2}[\/.]\d{4})/i);
    if (dateMatch) rows.push({ field: 'Collected', value: dateMatch[1], source: 'text pattern', confirmed: false });
    ANTIBIOTICS.forEach(function (a) {
      var re = new RegExp(a.split('-')[0] + '[a-z\\-\\/ ]{0,20}\\s*[:=]?\\s*(S|I|R)\\b', 'i');
      var m = t.match(re);
      if (m) rows.push({ field: a, value: m[1].toUpperCase(), source: 'text pattern', confirmed: false });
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
    extractRows.forEach(function (r) {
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
  }

  function loadTesseract() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://raw.githubusercontent.com/sis-labs-eg/abx-data/main/vendor/tesseract.min.js';
      s.onload = function () { window.Tesseract ? resolve(window.Tesseract) : reject(new Error('no Tesseract')); };
      s.onerror = function () { reject(new Error('download failed')); };
      document.head.appendChild(s);
    });
  }

  function handleFile(file) {
    if (!file) return;
    extractRows = [];
    var name = file.name || '';
    if (/\.(txt|csv)$/i.test(name) || (file.type || '').indexOf('text') === 0) {
      var fr = new FileReader();
      fr.onload = function () {
        extractRows = parseCultureText(String(fr.result || ''));
        setUploadStatus(extractRows.length ? 'Text read. Check each row before applying it.' : 'No culture fields recognised in that text. Enter them by hand.', extractRows.length ? '' : 'bad');
        renderExtract();
      };
      fr.readAsText(file);
      return;
    }
    if (/^image\//.test(file.type || '')) {
      setUploadStatus('Reading the image on this device. The text engine downloads once, then works offline.', '');
      loadTesseract().then(function (T) {
        return T.recognize(file, 'eng');
      }).then(function (res) {
        var text = (res && res.data && res.data.text) || '';
        extractRows = parseCultureText(text);
        setUploadStatus(extractRows.length
          ? 'Text read from the image. OCR can misread names and letters: check every row.'
          : 'The image was read but no culture fields were recognised. Enter them by hand.', extractRows.length ? '' : 'bad');
        renderExtract();
      }).catch(function () {
        setUploadStatus('The text engine could not be loaded, so the image was not read. Enter the fields by hand, or paste the report text.', 'bad');
      });
      return;
    }
    if (/pdf/i.test(file.type || '')) {
      setUploadStatus('PDFs are not read on the device yet. Copy the text out of the PDF and paste it, or enter the fields by hand.', 'bad');
      return;
    }
    setUploadStatus('That file type is not read. Use an image, a text file, or enter the fields by hand.', 'bad');
  }

  function wireCultures() {
    if (!$('uploadBtn')) return;
    $('uploadBtn').addEventListener('click', function () { $('uploadInput').click(); });
    $('uploadInput').addEventListener('change', function () { handleFile(this.files && this.files[0]); this.value = ''; });
    $('extractApply').addEventListener('click', applyExtract);
    $('cmethod').addEventListener('change', function () {
      state.rtype = this.value === 'culture' ? 'culture' : 'pcr';
      $('rtype').value = state.rtype;
      state.panel = this.value === 'biofire' ? state.panel : state.panel;
      renderCultureFields();
    });
    var panelEl = $('panel');
    if (panelEl) panelEl.addEventListener('change', function () { state.panel = this.value; renderCultureFields(); });
    $('mrsa').addEventListener('change', function () { state.mrsa = this.value; });
    renderSuscGrid(); renderGeneGrid();
  }

  // ---------- sepsis markers ----------
  var MARKERS = [
    { id: 'wbc', label: 'White cell count', unit: '10^9/L' },
    { id: 'crp', label: 'C-reactive protein', unit: 'mg/L' },
    { id: 'pct', label: 'Procalcitonin', unit: 'ng/mL' }
  ];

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
      return '<div class="marker"><div class="markerhead"><b>' + esc(m.label) + '</b><span class="munit">' + esc(m.unit) + '</span></div>' +
        body + '<button class="ghost small" type="button" data-add="' + m.id + '">Add reading</button>' +
        sparkline(m.id) + '<p class="mdelta">' + esc(deltaText) + '</p></div>';
    }).join('') + '<p class="note">Trend is the direction between the first and last reading. No cut-off or decision rule for these markers is loaded in this app, so none is shown.</p>';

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
    renderDecision();
  }

  function cardHTML(r, index) {
    if (r.notCovered) {
      return '<div class="notcov"><div class="t">' + esc(r.agent) + ' — not covered</div><div class="d">' + esc(r.why) + '</div></div>';
    }
    var h = '<div class="regimen">';
    if (r.tag) h += '<span class="tag">' + esc(r.tag) + '</span>';
    h += '<p class="agent">' + esc(r.agent) + '</p>';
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
    var mdrBanner = '';
    if (state.mdr.length) {
      var names = state.mdr.map(function (id) {
        for (var i = 0; i < MDR.length; i++) if (MDR[i].id === id) return MDR[i].label;
        return id;
      });
      mdrBanner = '<div class="mdrbanner"><b>High risk for MDR — empiric regimen adjusted</b>' +
        '<span>Risk factors: ' + esc(names.join('; ')) + '. Escalate cover for the organism and source per the guideline named on each card, and tailor to the patient\'s prior cultures and local susceptibilities.</span>' +
        '<span class="mdrbanner-src">Risk factors: IDSA AMR guidance v4.0 2024 · Tamma et al., CID 2023 · ATS/IDSA 2016 HAP/VAP</span></div>';
    }
    host.innerHTML = shared + mdrBanner + state.results.map(cardHTML).join('');
  }

  // ---------- run ----------
  function build() {
    readInputs();
    renderChips();
    $('error').hidden = true;
    state.results = []; state.sharedNote = '';

    var ids = state.selected.slice();
    if (state.other) {
      var m = matchOther(state.other);
      if (!m) {
        state.results = [notCoveredCard('Needs clinical review',
          'The description entered did not match a guideline in this app with confidence, so no regimen is offered. Choose a source from the list, or review the source directly.')];
        renderResults(); return;
      }
      if (m === 'notcovered') {
        state.results = [notCoveredCard('Not covered in this version',
          'This infection is on the not-covered list. The guideline for it is not loaded, so the app shows no agent and no dose.')];
        renderResults(); return;
      }
      if (ids.indexOf(m) < 0) ids.push(m);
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
    ids.forEach(function (id) {
      var inf = DATA.infections.filter(function (x) { return x.id === id; })[0];
      var p = Object.assign({}, state, { immuno: state.immuno, severity: id === 'pjp' ? (state.pjpSev === 'severe' ? 'pjpsevere' : 'pjp') : (id === 'prostatitis' ? state.prostType : state.severity) });
      var r = null;
      if (state.rtype === 'pcr' && state.gene && state.gene !== 'none') r = pcrResult(p, weight, crcl);
      else if (state.rtype === 'culture' && state.organism) r = definitive(state.organism, state.susc, p, weight, crcl, id) || empiric(id, p, weight, crcl);
      else r = empiric(id, p, weight, crcl);
      if (!r) r = notCoveredCard(inf ? inf.label : 'Infection', 'No regimen is loaded for this combination.');
      r.tag = inf ? inf.label + ' · ' + inf.edition : 'Source';
      produced.push(r);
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

  function paintStamp() {
    var foot = document.getElementById('foot');
    if (foot) foot.textContent = 'Sources checked ' + (DATA.checked || '18 Dec 2026');
    var st = $('stamp'); if (st) st.textContent = 'Sources checked ' + (DATA.checked || '18 Dec 2026');
    var vr = $('ver'); if (vr) vr.textContent = 'v' + (DATA.version || '1.0.0');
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
        paintStamp(); renderSources(); renderNotCoveredList(); renderCultureFields();
        label.textContent = 'Updated';
        setTimeout(paintStamp, 2500);
      })
      .catch(function () {
        label.textContent = DATA.live ? 'Live' : 'Bundled';
        setTimeout(paintStamp, 2500);
      });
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
    $('noticesSheet').hidden = false;
    markSeen((NOTICES.notices || []).map(function (n) { return n.id; }));
    paintNotices();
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
  function contactEndpoint() { return (DATA && DATA.contactEndpoint) || ''; }

  function contactBody() {
    var name = ($('cName').value || '').trim();
    var email = ($('cEmail').value || '').trim();
    var msg = ($('cMsg').value || '').trim();
    var ver = (DATA.version || '1.0.0');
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
      body: JSON.stringify({ subject: b.subject, name: b.name, email: b.email, message: b.message + '\n\n' + b.details })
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
    $('closeNotices').addEventListener('click', function () { $('noticesSheet').hidden = true; });

    loadCached();
    paintStamp();
    wireDrawer();
    wireMdr();
    wireContact();
    wireCultures();
    wireMarkersGate();
    renderSources();
    renderNotCoveredList();
    renderCultureFields();
    renderChips();
    checkUpdates().then(loadNotices);
    paintNotices();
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
