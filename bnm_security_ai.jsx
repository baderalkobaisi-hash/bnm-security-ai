import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Shield,
  ShieldAlert,
  Activity,
  Cpu,
  Radio,
  FileText,
  GraduationCap,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Globe,
  Network,
  Terminal,
  Play,
  RotateCcw,
  Download,
  Printer,
  ChevronRight,
  ChevronLeft,
  Lock,
  Eye,
  Zap,
  Server,
  Clock,
  Award,
  Sparkles,
  Layers,
  Code,
  Send,
  BarChart3,
  Target,
  Building2,
  Users,
  Siren,
  BookOpen,
  ExternalLink
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

// ============================================================================
// BILINGUAL DICTIONARY (EN / AR)
// ============================================================================
const I18N = {
  en: {
    brand: 'BNM Security AI',
    brandSub: 'Multi-Agent Defense & Readiness Mesh',
    ownerCredit: 'BNM Digital • Engineered by Bader Mohamed Qatami Mohamed Alkebaisi • Cognizant Open Agentic Web Challenge',
    ownerRole: 'Retired Staff Lieutenant Colonel • 25 years pensionable service • Security & Crisis Management',
    langToggle: 'العربية',
    statusOnline: 'SIMULATION MODE',
    agentsActive: '5 Demo Roles',
    nav: {
      dashboard: 'Executive Dashboard',
      hub: 'Agentic Hub & Mesh',
      risk: 'Risk Assessment Engine',
      readiness: 'Facility Readiness',
      crisis: 'Crisis Simulator (TTX)',
      training: 'Preparedness Training',
      reports: 'Executive Reports',
      spec: 'Open Agentic Spec'
    },
    kpi: {
      readiness: 'Overall Readiness',
      threats: 'Active Threat Index',
      nodes: 'Open Agentic Nodes',
      drills: 'Drills Completed'
    },
    dashboard: {
      title: 'Executive Command Dashboard',
      subtitle: 'Fictional training dashboard with illustrative scores, not live monitoring.',
      riskTrendTitle: '7-Day Composite Risk & Readiness Trend',
      facilityStatusTitle: 'Fictional Facility Status',
      recentDecisionsTitle: 'Recent simulation events',
      runQuickScan: 'Run Quick Mesh Sync'
    },
    hub: {
      title: 'Agentic Hub & Mesh',
      subtitle: 'Illustrative local workflow; open the OAW runtime for actual agent interaction.',
      liveLogTitle: 'Simulated workflow event log',
      manifestTitle: 'Illustrative agent metadata (not a conformance certificate)',
      triggerSync: 'Broadcast Orchestration Pulse',
      agentStatus: 'ACTIVE',
      protocol: 'MVP 0.2 evaluation pending'
    },
    risk: {
      title: 'Risk Assessment Engine',
      subtitle: 'Local illustrative scoring; no API calls in this demo.',
      facilityType: 'Facility Type',
      threatVector: 'Threat Vector',
      exposureLevel: 'Asset Exposure Level',
      securityPosture: 'Current Security Posture',
      runBtn: 'Run Multi-Agent Assessment',
      running: 'Orchestrating Sentinel-Risk & Brief-Master...',
      scoreLabel: 'Composite Risk Score',
      priorityLabel: 'Priority',
      mitigationsTitle: 'Illustrative mitigation suggestions',
      executiveSummary: 'Executive Risk Assessment'
    },
    readiness: {
      title: 'Facility Readiness Evaluation',
      subtitle: 'Bastion-Readiness scoring across 5 critical defense domains.',
      gradeLabel: 'Readiness Grade',
      scoreLabel: 'Weighted Score',
      gapAnalysisTitle: 'Automated Gap Analysis',
      criticalGaps: 'Critical Gaps Identified',
      allOptimal: 'All evaluated controls meet operational baseline.'
    },
    crisis: {
      title: 'Crisis Management Simulator (TTX)',
      subtitle: 'Interactive branching tabletop exercise led by Vanguard-Crisis Agent.',
      selectScenario: 'Select Crisis Scenario',
      startBtn: 'Launch Simulation',
      restartBtn: 'Restart Exercise',
      latencyLabel: 'Avg Decision Latency',
      protocolLabel: 'Protocol Adherence',
      leadershipLabel: 'Leadership Score',
      debriefTitle: 'Incident Commander Debrief',
      stageLabel: 'Phase'
    },
    training: {
      title: 'Emergency Preparedness Training',
      subtitle: 'Adaptive micro-drills and AI feedback from Drill-Instructor Agent.',
      completedLabel: 'Badges Earned',
      scoreLabel: 'Mastery Score',
      nextBtn: 'Next Drill',
      checkBtn: 'Submit Decision',
      correct: 'Optimal Response',
      incorrect: 'Sub-Optimal Response',
      feedbackLabel: 'Instructor Debrief'
    },
    reports: {
      title: 'Automated Executive Reports',
      subtitle: 'Brief-Master Agent compiles live bilingual executive & tactical briefings.',
      printBtn: 'Print / Save PDF',
      downloadBtn: 'Download Markdown',
      classification: 'SIMULATED • TRAINING BRIEFING',
      generatedAt: 'Generated At',
      preparedBy: 'Prepared By',
      section1: '1. Executive Readiness Overview',
      section2: '2. Latest Risk Assessment Findings',
      section3: '3. Facility Gap Analysis',
      section4: '4. Simulation & Training Summary',
      section5: '5. 90-Day Remediation Roadmap'
    },
    spec: {
      title: 'Open Agentic Web Spec & Architecture',
      subtitle: 'OAW MVP 0.2 artifacts and runtime; independent conformance pending.',
      complianceTitle: 'Implementation checklist (conformance not yet verified)',
      archTitle: 'Multi-Agent Mesh Architecture',
      copyBtn: 'Copy Manifest JSON',
      copied: 'Copied!'
    }
  },
  ar: {
    brand: 'BNM Security AI',
    brandSub: 'منظومة الوكلاء المتعددين للأمن والجاهزية',
    ownerCredit: 'BNM Digital • تطوير بدر محمد قطامي محمد الكبيسي • تحدي كوجنيزانت للويب الوكلي المفتوح',
    ownerRole: 'مقدم ركن متقاعد • 25 سنة خدمة تقاعدية • الأمن وإدارة الأزمات',
    langToggle: 'English',
    statusOnline: 'وضع المحاكاة',
    agentsActive: '5 أدوار تدريبية',
    nav: {
      dashboard: 'لوحة القيادة التنفيذية',
      hub: 'مركز وشبكة الوكلاء',
      risk: 'محرك تقييم المخاطر',
      readiness: 'جاهزية المنشآت',
      crisis: 'محاكي إدارة الأزمات',
      training: 'التدريب على الطوارئ',
      reports: 'التقارير التنفيذية',
      spec: 'معايير الويب الوكلي'
    },
    kpi: {
      readiness: 'الجاهزية العامة',
      threats: 'مؤشر التهديد النشط',
      nodes: 'عقد الوكلاء النشطة',
      drills: 'التمارين المكتملة'
    },
    dashboard: {
      title: 'لوحة القيادة التنفيذية',
      subtitle: 'لوحة تدريبية بمؤشرات افتراضية وليست متابعة حية.',
      riskTrendTitle: 'اتجاه المخاطر والجاهزية خلال 7 أيام',
      facilityStatusTitle: 'حالة البنية التحتية الحيوية',
      recentDecisionsTitle: 'أحدث قرارات الوكلاء المستقلة',
      runQuickScan: 'مزامنة سريعة للشبكة'
    },
    hub: {
      title: 'مركز وشبكة الوكلاء',
      subtitle: 'سجل عمل تجريبي محلي؛ افتح محرك OAW لتفاعل الوكلاء.',
      liveLogTitle: 'سجل أحداث المحاكاة',
      manifestTitle: 'بيانات الوكلاء التوضيحية (ليست شهادة توافق)',
      triggerSync: 'بث نبضة تنسيق للشبكة',
      agentStatus: 'نشط',
      protocol: 'البروتوكول: OAW MVP 0.2 candidate / JSON-LD'
    },
    risk: {
      title: 'محرك تقييم المخاطر',
      subtitle: 'حساب محلي توضيحي للمخاطر دون طلبات API.',
      facilityType: 'نوع المنشأة',
      threatVector: 'مصدر التهديد',
      exposureLevel: 'مستوى تعرض الأصول',
      securityPosture: 'الموقف الأمني الحالي',
      runBtn: 'تشغيل التقييم متعدد الوكلاء',
      running: 'جارٍ تنسيق Sentinel-Risk و Brief-Master...',
      scoreLabel: 'درجة المخاطر المركبة',
      priorityLabel: 'الأولوية',
      mitigationsTitle: 'مقترحات تخفيف توضيحية',
      executiveSummary: 'ملخص تقييم المخاطر التنفيذي'
    },
    readiness: {
      title: 'تقييم جاهزية المنشآت',
      subtitle: 'تقييم وكيل Bastion-Readiness عبر 5 مجالات دفاعية حيوية.',
      gradeLabel: 'درجة الجاهزية',
      scoreLabel: 'النسبة الموزونة',
      gapAnalysisTitle: 'تحليل الفجوات التلقائي',
      criticalGaps: 'الفجوات الحرجة المرصودة',
      allOptimal: 'جميع الضوابط المقيمة تلبي الحد الأدنى التشغيلي.'
    },
    crisis: {
      title: 'محاكي إدارة الأزمات (TTX)',
      subtitle: 'تمرين طاولة مستديرة تفاعلي بقيادة وكيل Vanguard-Crisis.',
      selectScenario: 'اختر سيناريو الأزمة',
      startBtn: 'بدء المحاكاة',
      restartBtn: 'إعادة التمرين',
      latencyLabel: 'متوسط زمن القرار',
      protocolLabel: 'الالتزام بالبروتوكول',
      leadershipLabel: 'درجة القيادة',
      debriefTitle: 'تقييم قائد الحادث',
      stageLabel: 'المرحلة'
    },
    training: {
      title: 'التدريب على الجاهزية للطوارئ',
      subtitle: 'تمارين دقيقة وتقييم فوري من وكيل Drill-Instructor.',
      completedLabel: 'الشارات المكتسبة',
      scoreLabel: 'درجة الإتقان',
      nextBtn: 'التمرين التالي',
      checkBtn: 'اعتماد القرار',
      correct: 'استجابة مثالية',
      incorrect: 'استجابة دون المستوى المطلوب',
      feedbackLabel: 'ملاحظات المدرب'
    },
    reports: {
      title: 'التقارير التنفيذية التلقائية',
      subtitle: 'يقوم وكيل Brief-Master بإعداد إحاطات تنفيذية وتكتيكية ثنائية اللغة.',
      printBtn: 'طباعة / حفظ PDF',
      downloadBtn: 'تحميل Markdown',
      classification: 'محاكاة • إحاطة تدريبية',
      generatedAt: 'تاريخ التوليد',
      preparedBy: 'إعداد',
      section1: '1. نظرة عامة على الجاهزية التنفيذية',
      section2: '2. أحدث نتائج تقييم المخاطر',
      section3: '3. تحليل فجوات المنشآت',
      section4: '4. ملخص المحاكاة والتدريب',
      section5: '5. خارطة طريق المعالجة (90 يوماً)'
    },
    spec: {
      title: 'معايير وهندسة الويب الوكلي المفتوح',
      subtitle: 'ملفات OAW MVP 0.2؛ التوافق غير متحقق مستقلاً.',
      complianceTitle: 'قائمة التنفيذ (التوافق قيد التحقق)',
      archTitle: 'معمارية شبكة الوكلاء المتعددين',
      copyBtn: 'نسخ JSON',
      copied: 'تم النسخ!'
    }
  }
};

// ============================================================================
// DOMAIN DATA & AGENTS
// ============================================================================
const AGENTS = [
  {
    id: 'sentinel',
    name: 'Sentinel-Risk Agent',
    nameAr: 'وكيل Sentinel-Risk',
    role: 'Security Risk Assessment & Threat Scoring',
    roleAr: 'تقييم المخاطر الأمنية وحساب التهديدات',
    color: '#EF4444',
    bgClass: 'bg-red-500/10 border-red-500/30 text-red-400',
    icon: ShieldAlert,
    latency: 'Demo',
    capability: 'risk.assess.v1'
  },
  {
    id: 'bastion',
    name: 'Bastion-Readiness Agent',
    nameAr: 'وكيل Bastion-Readiness',
    role: 'Facility Readiness & Perimeter Evaluation',
    roleAr: 'تقييم جاهزية المنشآت والمحيط الأمني',
    color: '#06B6D4',
    bgClass: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
    icon: Building2,
    latency: 'Demo',
    capability: 'facility.readiness.v1'
  },
  {
    id: 'vanguard',
    name: 'Vanguard-Crisis Agent',
    nameAr: 'وكيل Vanguard-Crisis',
    role: 'Dynamic Crisis Management Simulation Engine',
    roleAr: 'محرك محاكاة إدارة الأزمات الديناميكي',
    color: '#F59E0B',
    bgClass: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
    icon: Siren,
    latency: 'Demo',
    capability: 'crisis.simulate.v1'
  },
  {
    id: 'drill',
    name: 'Drill-Instructor Agent',
    nameAr: 'وكيل Drill-Instructor',
    role: 'Adaptive Emergency Preparedness Training',
    roleAr: 'التدريب التكيفي على الجاهزية للطوارئ',
    color: '#10B981',
    bgClass: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    icon: GraduationCap,
    latency: 'Demo',
    capability: 'training.adapt.v1'
  },
  {
    id: 'brief',
    name: 'Brief-Master Agent',
    nameAr: 'وكيل Brief-Master',
    role: 'Automated Executive & Tactical Report Generator',
    roleAr: 'مولد التقارير التنفيذية والتكتيكية التلقائي',
    color: '#8B5CF6',
    bgClass: 'bg-violet-500/10 border-violet-500/30 text-violet-400',
    icon: FileText,
    latency: 'Demo',
    capability: 'report.compile.v1'
  }
];

const INITIAL_FACILITIES = [
  { id: 'demo-energy', name: 'Demo Energy Facility A', nameAr: 'منشأة طاقة افتراضية أ', type: 'Energy', readiness: 92, status: 'Optimal', statusAr: 'مثالي', alerts: 0 },
  { id: 'demo-refinery', name: 'Demo Refinery B', nameAr: 'مصفاة افتراضية ب', type: 'Refinery', readiness: 86, status: 'Guarded', statusAr: 'محروس', alerts: 1 },
  { id: 'port', name: 'Demo Port C', nameAr: 'ميناء افتراضي ج', type: 'Maritime', readiness: 81, status: 'Elevated', statusAr: 'مرتفع', alerts: 2 },
  { id: 'hq', name: 'Demo Office D', nameAr: 'مقر إداري افتراضي د', type: 'Corporate', readiness: 94, status: 'Optimal', statusAr: 'مثالي', alerts: 0 }
];

const TREND_DATA = [
  { day: 'Mon', dayAr: 'الإثنين', readiness: 82, risk: 41 },
  { day: 'Tue', dayAr: 'الثلاثاء', readiness: 84, risk: 38 },
  { day: 'Wed', dayAr: 'الأربعاء', readiness: 83, risk: 44 },
  { day: 'Thu', dayAr: 'الخميس', readiness: 87, risk: 33 },
  { day: 'Fri', dayAr: 'الجمعة', readiness: 89, risk: 29 },
  { day: 'Sat', dayAr: 'السبت', readiness: 88, risk: 31 },
  { day: 'Sun', dayAr: 'الأحد', readiness: 91, risk: 26 }
];

const READINESS_CATEGORIES = [
  {
    id: 'physical',
    label: 'Physical Security',
    labelAr: 'الأمن المادي',
    items: [
      { id: 'p1', text: 'Dual-layer perimeter fencing with intrusion sensors', textAr: 'سياج محيطي مزدوج مزود بحساسات تسلل', weight: 25, checked: true },
      { id: 'p2', text: 'Vehicle crash barriers (K-rated) at all primary gates', textAr: 'حواجز صد المركبات عند جميع البوابات الرئيسية', weight: 25, checked: true },
      { id: 'p3', text: 'Automated license plate & undercarriage scanning', textAr: 'فحص آلي للوحات المركبات وأسفلها', weight: 25, checked: false },
      { id: 'p4', text: '24/7 thermal CCTV coverage with 90-day retention', textAr: 'تغطية كاميرات حرارية على مدار الساعة مع تخزين 90 يوماً', weight: 25, checked: true }
    ]
  },
  {
    id: 'access',
    label: 'Access Control',
    labelAr: 'التحكم في الدخول',
    items: [
      { id: 'a1', text: 'Biometric multi-factor authentication for restricted zones', textAr: 'مصادقة بيومترية متعددة العوامل للمناطق المقيدة', weight: 30, checked: true },
      { id: 'a2', text: 'Real-time visitor escort & badge expiration tracking', textAr: 'تتبع مرافقة الزوار وانتهاء صلاحية التصاريح فورياً', weight: 25, checked: true },
      { id: 'a3', text: 'Mantrap doors protecting core control rooms', textAr: 'أبواب عزل مزدوجة لحماية غرف التحكم الرئيسية', weight: 25, checked: true },
      { id: 'a4', text: 'Automated quarterly privilege audit log', textAr: 'سجل تدقيق ربع سنوي آلي لصلاحيات الدخول', weight: 20, checked: false }
    ]
  },
  {
    id: 'cyber',
    label: 'Cyber-Defense',
    labelAr: 'الدفاع السيبراني',
    items: [
      { id: 'c1', text: 'Air-gapped OT/SCADA network segmentation', textAr: 'عزل شبكات التحكم الصناعي OT/SCADA', weight: 35, checked: true },
      { id: 'c2', text: '24/7 SOC SIEM anomaly correlation', textAr: 'ربط وتحليل الشذوذ الأمني عبر نظام SIEM على مدار الساعة', weight: 30, checked: true },
      { id: 'c3', text: 'Immutable offline backup verification', textAr: 'التحقق من النسخ الاحتياطي غير القابل للتعديل', weight: 20, checked: true },
      { id: 'c4', text: 'Physical USB/port lockout policy enforced', textAr: 'تطبيق سياسة قفل منافذ USB المادية', weight: 15, checked: true }
    ]
  },
  {
    id: 'comms',
    label: 'Emergency Comms',
    labelAr: 'اتصالات الطوارئ',
    items: [
      { id: 'e1', text: 'Redundant VHF/UHF encrypted radio network', textAr: 'شبكة راديو مشفرة احتياطية VHF/UHF', weight: 30, checked: true },
      { id: 'e2', text: 'Satellite uplink backup for crisis HQ', textAr: 'وصلة أقمار صناعية احتياطية لغرفة الأزمات', weight: 30, checked: false },
      { id: 'e3', text: 'Automated mass-notification SMS/PA system', textAr: 'نظام إنذار وإشعار جماعي آلي', weight: 20, checked: true },
      { id: 'e4', text: 'Direct hotline to National Crisis Operations', textAr: 'خط ساخن مباشر مع مركز العمليات الوطني للأزمات', weight: 20, checked: true }
    ]
  },
  {
    id: 'medical',
    label: 'Medical & Evacuation',
    labelAr: 'الطوارئ الطبية والإخلاء',
    items: [
      { id: 'm1', text: 'On-site HazMat decontamination & triage station', textAr: 'محطة تطهير وفرز طبي للمواد الخطرة في الموقع', weight: 30, checked: true },
      { id: 'm2', text: 'Clearly illuminated secondary muster points', textAr: 'نقاط تجمع بديلة مضاءة ومحددة بوضوح', weight: 25, checked: true },
      { id: 'm3', text: 'Quarterly unannounced evacuation drills', textAr: 'تمارين إخلاء مفاجئة ربع سنوية', weight: 25, checked: true },
      { id: 'm4', text: 'AED units serviced & positioned every 150m', textAr: 'أجهزة صدمات قلبية مفحوصة كل 150 متراً', weight: 20, checked: true }
    ]
  }
];

const CRISIS_SCENARIOS = [
  { id: 'ransom_gate', title: 'Service disruption and access control', titleAr: 'تعطل خدمة والتحكم بالدخول', severity: 'HIGH', stages: [
    { prompt: 'A fictional facility reports an IT service disruption and an access-control alarm. Staff remain safe.', promptAr: 'تبلغ منشأة افتراضية عن تعطل خدمة وإنذار دخول. الموظفون بأمان.', options: [
      { label:'Notify the incident lead and IT support, follow the approved continuity plan and document the event.', labelAr:'إبلاغ مسؤول الحادث والدعم الفني واتباع خطة الاستمرارية وتوثيق البلاغ.', protocolScore:100, feedback:'Good: prioritize safety, authorized escalation and evidence preservation.', feedbackAr:'جيد: الأولوية للسلامة والتصعيد المعتمد وحفظ الأدلة.' },
      { label:'Ignore the alarm until the next shift.',labelAr:'تجاهل الإنذار حتى الوردية القادمة.',protocolScore:10,feedback:'Delay may worsen a service disruption.',feedbackAr:'قد يزيد التأخير أثر تعطل الخدمة.'}
    ]},
    { prompt:'An update reports a temporary loss of normal communications. What should the team do?',promptAr:'تحديث يفيد بتعطل الاتصالات المعتادة مؤقتاً. ما الإجراء؟',options:[
      {label:'Use the approved backup contact procedure and confirm staff safety.',labelAr:'استخدام إجراء الاتصال الاحتياطي المعتمد والتأكد من سلامة الموظفين.',protocolScore:100,feedback:'Good: maintain accountability and follow approved procedures.',feedbackAr:'جيد: حافظ على المتابعة واتبع الإجراءات المعتمدة.'},
      {label:'Assume everyone has received the update.',labelAr:'افتراض أن الجميع استلم التحديث.',protocolScore:20,feedback:'Confirm receipt rather than assume.',feedbackAr:'تحقق من الاستلام بدلاً من الافتراض.'}
    ]}
  ]},
  { id: 'drone_incursion', title:'Unidentified object reported near a restricted area',titleAr:'بلاغ عن جسم مجهول قرب منطقة مقيدة',severity:'HIGH',stages:[
    {prompt:'A staff member reports an unfamiliar object near a fictional restricted location.',promptAr:'أبلغ موظف عن جسم غير مألوف قرب موقع افتراضي مقيد.',options:[
      {label:'Keep people away, notify authorized responders, and follow site safety procedures.',labelAr:'إبعاد الأشخاص وإبلاغ الجهات المختصة واتباع إجراءات السلامة المعتمدة.',protocolScore:100,feedback:'Good: protect people and defer assessment to authorized specialists.',feedbackAr:'جيد: حماية الأشخاص وترك التقييم للمتخصصين المعتمدين.'},
      {label:'Approach and handle the item yourself.',labelAr:'الاقتراب من الجسم والتعامل معه بنفسك.',protocolScore:0,feedback:'Do not handle suspicious objects; contact qualified responders.',feedbackAr:'لا تتعامل مع الأجسام المشبوهة؛ أبلغ المختصين.'}
    ]}
  ]}
];

const TRAINING_DRILLS = [
  {
    id: 'd1',
    title: 'Chemical Vapor Release — Wind Shift Protocol',
    titleAr: 'تسرب أبخرة كيميائية — بروتوكول تغير الرياح',
    question: 'When an alarm confirms a toxic vapor release north of your muster point and the wind blows from the NORTH, which direction should you evacuate?',
    questionAr: 'عند تأكيد تسرب أبخرة سامة شمال نقطة التجمع وتهب الرياح من الشمال، ما هو اتجاه الإخلاء الصحيح؟',
    options: [
      { text: 'Crosswind (East or West) to secondary muster point', textAr: 'عمودياً على اتجاه الرياح (شرقاً أو غرباً) نحو نقطة التجمع البديلة', correct: true },
      { text: 'Directly downwind (South) at maximum speed', textAr: 'مباشرة مع اتجاه الرياح (جنوباً) بأقصى سرعة', correct: false },
      { text: 'Directly upwind (North) toward the source', textAr: 'مباشرة عكس اتجاه الرياح (شمالاً) نحو المصدر', correct: false }
    ],
    explanation: 'Moving crosswind exits the plume width fastest and avoids traveling inside the drifting hazard corridor.',
    explanationAr: 'التحرك عمودياً على اتجاه الرياح يخرجك من عرض السحابة السامة بأسرع وقت ويجنبك السير داخل مسار الخطر.'
  },
  {
    id: 'd2',
    title: 'Insider Tailgating Prevention',
    titleAr: 'منع التسلل الخلفي (Tailgating)',
    question: 'A senior contractor you recognize asks you to hold the biometric door open because their badge is in their car. What is the correct action?',
    questionAr: 'طلب منك متعاقد بارز تعرفه إبقاء الباب البيومتري مفتوحاً لأن بطاقته في السيارة. ما هو الإجراء الصحيح؟',
    options: [
      { text: 'Politely decline and direct them to retrieve their badge or sign in at Security Reception', textAr: 'الرفض بلطف وتوجيهه لإحضار بطاقته أو التسجيل لدى استقبال الأمن', correct: true },
      { text: 'Allow them inside since you recognize them visually', textAr: 'السماح له بالدخول لأنك تعرفه شخصياً', correct: false },
      { text: 'Share your personal access badge for their shift', textAr: 'إعارته بطاقة دخولك الشخصية خلال الوردية', correct: false }
    ],
    explanation: 'Zero-trust physical security requires individual credential verification regardless of rank or familiarity.',
    explanationAr: 'مبدأ الثقة الصفرية في الأمن المادي يوجب التحقق الفردي من الهوية بغض النظر عن الرتبة أو المعرفة الشخصية.'
  },
  {
    id: 'd3',
    title: 'Phishing & OT Network Separation',
    titleAr: 'التصيد الإلكتروني وعزل شبكات التحكم',
    question: 'An operator finds an unlabeled USB flash drive in the control room parking lot labeled "Shift Schedule 2027". What is the required response?',
    questionAr: 'عثر مشغل على ذاكرة USB غير موسومة في موقف غرفة التحكم مكتوب عليها "جدول الورديات 2027". ما هو التصرف المطلوب؟',
    options: [
      { text: 'Do NOT plug it in; isolate and hand it directly to Cyber-SOC for sandbox analysis', textAr: 'عدم توصيلها؛ عزلها وتسليمها فوراً لمركز الأمن السيبراني للفحص', correct: true },
      { text: 'Insert it into an offline workstation to check its owner', textAr: 'إدخالها في جهاز غير متصل بالشبكة لمعرفة صاحبها', correct: false },
      { text: 'Throw it into the regular office trash bin', textAr: 'إلقاؤها في سلة المهملات العادية بالمكتب', correct: false }
    ],
    explanation: 'USB drop attacks are a classic vector to bridge air-gapped industrial control networks.',
    explanationAr: 'هجمات إسقاط وحدات USB من أبرز الوسائل لاختراق شبكات التحكم الصناعي المعزولة.'
  }
];

const INITIAL_LOGS = [
  { id: 1, ts: '14:52:04', from: 'Sentinel-Risk', to: 'Brief-Master', msg: 'Illustrative threat index 26/100 (LOW-MODERATE), not measured.', msgAr: 'مؤشر تهديد افتراضي 26/100؛ ليس قياساً حقيقياً.' },
  { id: 2, ts: '14:52:19', from: 'Bastion-Readiness', to: 'Sentinel-Risk', msg: 'Synthetic example: Facility A readiness score is 92%; not measured.', msgAr: 'مثال اصطناعي: درجة جاهزية المنشأة أ 92% وليست قياساً فعلياً.' },
  { id: 3, ts: '14:52:41', from: 'Vanguard-Crisis', to: 'Drill-Instructor', msg: 'Example tabletop scenario prepared from fictional inputs.', msgAr: 'تم إعداد سيناريو تدريبي من بيانات افتراضية.' }
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
// Purpose-built, compact line art: the same symbol is used on the card and module banner.
function ModuleSymbol({ module, className = '' }) {
  const art = {
    dashboard: <><circle cx="24" cy="24" r="16" opacity=".4"/><path d="M9 25a15 15 0 1 1 30-1M24 8v4M39 24h-4M9 24h4M24 40v-4"/><path d="M13 27h7l4-10 4 15 4-5h5" strokeWidth="3"/><circle cx="24" cy="24" r="3" fill="currentColor" stroke="none"/></>,
    hub: <><path d="M24 8 39 16v16L24 40 9 32V16Z" opacity=".45"/><path d="M24 14v6M29 23l7-5M29 28l7 5M19 28l-7 5M19 23l-7-5"/><circle cx="24" cy="24" r="5" fill="currentColor" fillOpacity=".18"/><circle cx="24" cy="9" r="3.5"/><circle cx="39" cy="17" r="3.5"/><circle cx="39" cy="33" r="3.5"/><circle cx="9" cy="33" r="3.5"/><circle cx="9" cy="17" r="3.5"/></>,
    risk: <><path d="M24 6 38 12v10c0 10-7 16-14 20C17 38 10 32 10 22V12Z" fill="currentColor" fillOpacity=".09"/><path d="M4 18v-6h6M44 18v-6h-6M4 30v6h6M44 30v6h-6" opacity=".65"/><path d="M24 15v12" strokeWidth="3.6"/><circle cx="24" cy="33" r="2.2" fill="currentColor" stroke="none"/></>,
    readiness: <><rect x="10" y="11" width="28" height="31" rx="5" fill="currentColor" fillOpacity=".08"/><rect x="18" y="7" width="12" height="8" rx="3"/><path d="m16 24 4 4 9-10M16 34l3 3 5-6" strokeWidth="2.7"/><path d="M27 35h6M29 25h4" opacity=".7"/><circle cx="38" cy="10" r="4" fill="currentColor" fillOpacity=".26"/></>,
    crisis: <><path d="M10 37h28M14 33h20v-9a10 10 0 0 0-20 0Z" fill="currentColor" fillOpacity=".10"/><path d="M9 33h30v5H9zM24 17v12M19 22v7" strokeWidth="2.5"/><path d="M24 5v5M7 13l5 4M41 13l-5 4M4 25h5M39 25h5" strokeWidth="3" className="bnm-beacon-rays"/><circle cx="24" cy="13" r="1.5" fill="currentColor" stroke="none"/></>,
    training: <><path d="M5 17 24 8l19 9-19 9Z" fill="currentColor" fillOpacity=".13"/><path d="M12 21v11l12 8 12-8V21M24 26v14M39 19v11"/><path d="m10 39 4-3M38 39l-4-3" opacity=".6"/><circle cx="39" cy="32" r="2" fill="currentColor" stroke="none"/></>,
    reports: <><path d="M12 6h17l9 9v27H12Z" fill="currentColor" fillOpacity=".1"/><path d="M29 6v10h9M17 20h16M17 25h10"/><path d="M18 37v-5M24 37V29M30 37v-9" strokeWidth="3"/><path d="M17 38h17" opacity=".6"/></>,
    spec: <><rect x="7" y="8" width="34" height="32" rx="6" fill="currentColor" fillOpacity=".06"/><path d="M7 16h34" opacity=".65"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="17" cy="12" r="1.4" fill="currentColor" stroke="none"/><path d="m18 22-6 6 6 6M30 22l6 6-6 6M27 19l-6 18" strokeWidth="2.8"/><path d="M4 22H1M44 22h3M4 32H1M44 32h3" opacity=".5"/></>
  };
  return <svg className={`bnm-symbol bnm-symbol-${module} ${className}`} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{art[module]}</svg>;
}

function BrandMark() {
  return <div className="bnm-brand-mark bnm-brand-pulse" aria-hidden="true"><span className="bnm-brand-halo"/><svg viewBox="0 0 56 56" fill="none" className="bnm-brand-svg">
    <path d="M28 4 49 14v15c0 11-8 19-21 23C15 48 7 40 7 29V14Z" fill="white" fillOpacity=".09" stroke="#c8f5ff" strokeWidth="1.5"/>
    <path d="M28 11 42 18v10c0 9-6 15-14 18-8-3-14-9-14-18V18Z" stroke="white" strokeWidth="2.6" strokeLinejoin="round"/>
    <path className="bnm-logo-signal" d="M13 29h8l4-8 5 14 4-6h9" stroke="#9ef2ff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
    <circle className="bnm-logo-core" cx="28" cy="7" r="2.4" fill="#d7fbff"/>
  </svg></div>;
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [facilities, setFacilities] = useState(INITIAL_FACILITIES);
  const [readinessCats, setReadinessCats] = useState(READINESS_CATEGORIES);

  // Risk Engine State
  const [riskFacility, setRiskFacility] = useState('Petrochemical / Energy Complex');
  const [riskVector, setRiskVector] = useState('Cyber-Physical Intrusion');
  const [riskExposure, setRiskExposure] = useState(72);
  const [riskPosture, setRiskPosture] = useState(68);
  const [isAssessing, setIsAssessing] = useState(false);
  const [riskResult, setRiskResult] = useState({
    score: 54,
    level: 'MODERATE',
    summary: 'Illustrative baseline: moderate exposure in a fictional facility. No assessment of an actual site has been performed.',
    summaryAr: 'مثال مبدئي افتراضي للتعرض المتوسط. لم تُقيّم منشأة فعلية.',
    mitigations: [
      { priority: 'CRITICAL', text: 'Isolate gate access controllers into dedicated VLAN with zero outbound internet access.', textAr: 'عزل وحدات التحكم بالبوابات في شبكة VLAN مخصصة بدون اتصال خارجي.' },
      { priority: 'HIGH', text: 'Deploy redundant encrypted UHF radio failover for QRF dispatch.', textAr: 'تفعيل شبكة راديو UHF مشفرة احتياطية لقوة التدخل السريع.' },
      { priority: 'MEDIUM', text: 'Conduct quarterly unannounced cyber-physical tabletop exercises.', textAr: 'تنفيذ تمارين طاولة مستديرة مفاجئة ربع سنوية.' }
    ]
  });

  // Crisis Simulator State
  const [selectedScenarioId, setSelectedScenarioId] = useState('ransom_gate');
  const [simActive, setSimActive] = useState(false);
  const [simStageIdx, setSimStageIdx] = useState(0);
  const [simScores, setSimScores] = useState([]);
  const [simLatencies, setSimLatencies] = useState([]);
  const [stageStartTime, setStageStartTime] = useState(Date.now());
  const [lastFeedback, setLastFeedback] = useState(null);

  // Training Drills State
  const [drillIdx, setDrillIdx] = useState(0);
  const [selectedDrillOpt, setSelectedDrillOpt] = useState(null);
  const [drillSubmitted, setDrillSubmitted] = useState(false);
  const [drillsCompleted, setDrillsCompleted] = useState(4);
  const [trainingScore, setTrainingScore] = useState(100);

  // Spec copy state
  const [copiedManifest, setCopiedManifest] = useState(false);

  const t = I18N[lang];
  const isRtl = lang === 'ar';

  // Helper to push agent logs
  const pushAgentLog = (from, to, msg, msgAr) => {
    const now = new Date();
    const ts = now.toTimeString().split(' ')[0];
    setLogs((prev) => [{ id: Date.now(), ts, from, to, msg, msgAr }, ...prev.slice(0, 14)]);
  };

  // Computed Readiness Score across all categories
  const readinessStats = useMemo(() => {
    let totalWeight = 0;
    let earnedWeight = 0;
    const radarData = [];
    const gaps = [];

    readinessCats.forEach((cat) => {
      let cTotal = 0;
      let cEarned = 0;
      cat.items.forEach((item) => {
        cTotal += item.weight;
        totalWeight += item.weight;
        if (item.checked) {
          cEarned += item.weight;
          earnedWeight += item.weight;
        } else {
          gaps.push({ category: cat.label, categoryAr: cat.labelAr, text: item.text, textAr: item.textAr, weight: item.weight });
        }
      });
      const pct = cTotal > 0 ? Math.round((cEarned / cTotal) * 100) : 0;
      radarData.push({
        subject: isRtl ? cat.labelAr : cat.label,
        score: pct,
        fullMark: 100
      });
    });

    const overall = totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;
    let grade = 'F';
    if (overall >= 90) grade = 'A';
    else if (overall >= 80) grade = 'B';
    else if (overall >= 70) grade = 'C';
    else if (overall >= 60) grade = 'D';

    return { overall, grade, radarData, gaps };
  }, [readinessCats, isRtl]);

  // Open Agentic Web Manifest JSON
  const agentManifest = useMemo(() => ({
    '@context': 'https://openagenticweb.org/ns/v1',
    '@type': 'MultiAgentSystem',
    name: 'BNM Security AI',
    provider: 'BNM Digital',
    author: 'Bader Mohamed Qatami Mohamed Alkebaisi',
    version: '1.0.0',
    compliance: 'OAW MVP 0.2 candidate (not independently verified)',
    discoveryEndpoint: './agent-manifest.json',
    languages: ['en', 'ar'],
    agents: AGENTS.map((a) => ({
      id: a.id,
      name: a.name,
      capability: a.capability,
      status: 'demo',
      endpoint: `/api/agents/${a.id}`
    }))
  }), []);

  // Toggle Readiness Checklist Item
  const toggleChecklistItem = (catId, itemId) => {
    setReadinessCats((prev) =>
      prev.map((cat) =>
        cat.id === catId
          ? {
              ...cat,
              items: cat.items.map((item) =>
                item.id === itemId ? { ...item, checked: !item.checked } : item
              )
            }
          : cat
      )
    );
    pushAgentLog(
      'Bastion-Readiness',
      'Brief-Master',
      `Updated facility readiness telemetry (${catId}:${itemId}).`,
      `تم تحديث بيانات جاهزية المنشأة (${catId}:${itemId}).`
    );
  };

  // Run Multi-Agent Risk Assessment (Gemini API with graceful offline fallback)
  const runRiskAssessment = async () => {
    setIsAssessing(true);
    pushAgentLog(
      'Sentinel-Risk',
      'Bastion-Readiness',
      `Initiating assessment for ${riskFacility} against ${riskVector}.`,
      `بدء التقييم لمنشأة ${riskFacility} ضد ${riskVector}.`
    );

    // Offline-only training demo

    const computedScore = Math.max(
      12,
      Math.min(98, Math.round(riskExposure * 0.65 + (100 - riskPosture) * 0.35 + (riskVector.includes('Cyber') ? 6 : 2)))
    );
    const computedLevel = computedScore >= 75 ? 'CRITICAL' : computedScore >= 55 ? 'HIGH' : computedScore >= 35 ? 'MODERATE' : 'LOW';

    const fallbackResult = {
      score: computedScore,
      level: computedLevel,
      summary: `Sentinel-Risk & Bastion-Readiness completed multi-agent evaluation for ${riskFacility}. Exposure to ${riskVector} yields a ${computedLevel} risk posture (${computedScore}/100). Immediate micro-segmentation and active drill verification are advised.`,
      summaryAr: `أكمل وكيلا Sentinel-Risk و Bastion-Readiness التقييم متعدد الوكلاء لمنشأة ${riskFacility}. يظهر التعرض لـ ${riskVector} مستوى مخاطر ${computedLevel} (${computedScore}/100). يُنصح بالعزل الشبكي الدقيق وتكثيف التمارين الميدانية.`,
      mitigations: [
        {
          priority: computedScore >= 70 ? 'CRITICAL' : 'HIGH',
          text: `Deploy layered perimeter verification tailored to neutralize ${riskVector}.`,
          textAr: `تطبيق تحقق محيطي متعدد الطبقات لتحييد تهديد ${riskVector}.`
        },
        {
          priority: 'HIGH',
          text: 'Enforce air-gapped failover communications and immutable backup audits.',
          textAr: 'تفعيل اتصالات طوارئ معزولة وتدقيق النسخ الاحتياطي غير القابل للتعديل.'
        },
        {
          priority: 'MEDIUM',
          text: 'Schedule Vanguard-Crisis TTX simulation within 14 days for executive command staff.',
          textAr: 'جدولة تمرين محاكاة أزمات خلال 14 يوماً لفريق القيادة التنفيذية.'
        }
      ]
    };

    try {
      setRiskResult(fallbackResult);
    } finally {
      setIsAssessing(false);
      pushAgentLog(
        'Sentinel-Risk',
        'Brief-Master',
        `Assessment complete: ${computedScore}/100 (${computedLevel}).`,
        `اكتمل التقييم: ${computedScore}/100 (${computedLevel}).`
      );
    }
  };

  // Start Crisis Simulation
  const startCrisisSim = () => {
    setSimActive(true);
    setSimStageIdx(0);
    setSimScores([]);
    setSimLatencies([]);
    setLastFeedback(null);
    setStageStartTime(Date.now());
    pushAgentLog(
      'Vanguard-Crisis',
      'Sentinel-Risk',
      `Launched live TTX scenario: ${selectedScenarioId}.`,
      `تم إطلاق سيناريو المحاكاة: ${selectedScenarioId}.`
    );
  };

  const handleCrisisChoice = (option) => {
    const latencySec = Math.max(1, Math.round((Date.now() - stageStartTime) / 1000));
    setSimScores((prev) => [...prev, option.protocolScore]);
    setSimLatencies((prev) => [...prev, latencySec]);
    setLastFeedback({ text: option.feedback, textAr: option.feedbackAr, score: option.protocolScore });
    setStageStartTime(Date.now());

    const currentScenario = CRISIS_SCENARIOS.find((s) => s.id === selectedScenarioId);
    if (simStageIdx + 1 < currentScenario.stages.length) {
      setSimStageIdx((prev) => prev + 1);
    } else {
      setSimActive(false);
      setDrillsCompleted((prev) => prev + 1);
      pushAgentLog(
        'Vanguard-Crisis',
        'Brief-Master',
        `TTX debrief logged. Leadership adherence score: ${option.protocolScore}%.`,
        `تم تسجيل نتائج المحاكاة. نسبة الالتزام بالبروتوكول: ${option.protocolScore}%.`
      );
    }
  };

  const currentScenario = CRISIS_SCENARIOS.find((s) => s.id === selectedScenarioId) || CRISIS_SCENARIOS[0];
  const avgProtocol = simScores.length > 0 ? Math.round(simScores.reduce((a, b) => a + b, 0) / simScores.length) : 0;
  const avgLatency = simLatencies.length > 0 ? (simLatencies.reduce((a, b) => a + b, 0) / simLatencies.length).toFixed(1) : '0.0';

  // Download Markdown Report
  const downloadMarkdownReport = () => {
    const md = `# BNM Security AI — Executive Briefing
**Prepared By:** Bader Mohamed Qatami Mohamed Alkebaisi (BNM Digital)
**Date:** ${new Date().toLocaleString()}

## 1. Readiness Overview
- **Overall Facility Readiness:** ${readinessStats.overall}% (Grade ${readinessStats.grade})
- **Active Open Agentic Nodes:** 5 / 5 Operational

## 2. Latest Risk Assessment
- **Facility:** ${riskFacility}
- **Threat Vector:** ${riskVector}
- **Composite Risk Score:** ${riskResult.score}/100 (${riskResult.level})
- **Summary:** ${riskResult.summary}

## 3. Identified Readiness Gaps
${readinessStats.gaps.length === 0 ? '- None. All controls optimal.' : readinessStats.gaps.map((g) => `- [${g.category}] ${g.text}`).join('\n')}

## 4. Simulation & Training Metrics
- **Completed Drills:** ${drillsCompleted}
- **Latest TTX Protocol Adherence:** ${avgProtocol || 96}%
`;
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BNM_Security_AI_Executive_Briefing.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyManifestJson = () => {
    navigator.clipboard.writeText(JSON.stringify(agentManifest, null, 2));
    setCopiedManifest(true);
    setTimeout(() => setCopiedManifest(false), 2000);
  };

  // Trigger quick mesh sync
  const triggerMeshSync = () => {
    pushAgentLog(
      'Brief-Master',
      'ALL_NODES',
      'Synchronization pulse verified. All 5 Open Agentic Web nodes responding nominal.',
      'تم التحقق من نبضة المزامنة. جميع عقد الوكلاء الخمسة تستجيب بشكل طبيعي.'
    );
  };

  const currentDrill = TRAINING_DRILLS[drillIdx];

  const navItems = [
    { id: 'dashboard', ordinal: '01', eyebrow: 'Operations overview', eyebrowAr: 'نظرة العمليات', icon: Activity, label: t.nav.dashboard },
    { id: 'hub', ordinal: '02', eyebrow: 'Intelligence workspace', eyebrowAr: 'مساحة الذكاء التعاوني', icon: Network, label: t.nav.hub },
    { id: 'risk', ordinal: '03', eyebrow: 'Exposure review', eyebrowAr: 'مراجعة التعرض', icon: ShieldAlert, label: t.nav.risk },
    { id: 'readiness', ordinal: '04', eyebrow: 'Readiness controls', eyebrowAr: 'ضوابط الجاهزية', icon: CheckCircle2, label: t.nav.readiness },
    { id: 'crisis', ordinal: '05', eyebrow: 'Exercise studio', eyebrowAr: 'استوديو التمارين', icon: Siren, label: t.nav.crisis },
    { id: 'training', ordinal: '06', eyebrow: 'Learning lab', eyebrowAr: 'مختبر التعلم', icon: GraduationCap, label: t.nav.training },
    { id: 'reports', ordinal: '07', eyebrow: 'Briefing desk', eyebrowAr: 'مكتب التقارير', icon: FileText, label: t.nav.reports },
    { id: 'spec', ordinal: '08', eyebrow: 'Protocol reference', eyebrowAr: 'مرجع البروتوكول', icon: Code, label: t.nav.spec }
  ];

  const activeModule = navItems.find(item => item.id === activeTab);


  return (
    <div
      data-section={activeTab}
      dir={isRtl ? 'rtl' : 'ltr'}
      className="bnm-shell min-h-screen bg-[#070B14] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200"
    >
      {/* TOP BAR */}
      <header className="bnm-header sticky top-0 z-40 h-16 bg-[#070B14]/90 backdrop-blur-md border-b border-[#1E293B] px-4 lg:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BrandMark />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-base lg:text-lg tracking-tight text-white">{t.brand}</h1>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {t.statusOnline}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">{t.brandSub}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0F172A] border border-[#1E293B] text-xs text-slate-300">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t.agentsActive}</span>
          </div>
          <button
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-semibold transition-all cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{t.langToggle}</span>
          </button>
        </div>
      </header>

      <div className="bnm-simulation-banner px-4 py-2 bg-amber-900/30 text-amber-200 text-sm flex flex-wrap gap-3 items-center">
        <span>{isRtl ? 'عرض تدريبي فقط: جميع المواقع والأرقام والنتائج افتراضية ولا تمثل تقييماً حقيقياً.' : 'TRAINING DEMO: All facilities, scores and events are fictional. Not a live security assessment.'}</span>
        <a className="underline text-cyan-300" href="./agents.html">{isRtl ? 'فتح محرك OAW' : 'Open OAW reference-runtime prototype'}</a>
      </div>
      {/* MAIN LAYOUT */}
      <div className="bnm-layout flex-1 flex flex-col">
        {/* SIDEBAR */}
        <aside aria-label={isRtl ? "أقسام المشروع" : "Project modules"} className="bnm-sidebar w-full lg:w-64 bg-[#0A0F1C] border-b lg:border-b-0 lg:border-e border-[#1E293B] p-3 lg:p-4 flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible shrink-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                data-module={item.id}
                aria-current={active ? "page" : undefined}
                onClick={() => setActiveTab(item.id)}
                className={`bnm-nav-item flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs lg:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-cyan-500/20 to-emerald-500/10 border border-cyan-500/40 text-cyan-300 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#0F172A] border border-transparent'
                }`}
              >
                <span className="bnm-nav-icon" aria-hidden="true"><ModuleSymbol module={item.id} className="bnm-card-symbol" /></span>
                <span className="bnm-nav-label">{item.label}</span><span className="bnm-nav-ordinal" aria-hidden="true">{item.ordinal}</span>
              </button>
            );
          })}

          <div className="bnm-sidebar-credit hidden lg:block mt-auto pt-4 border-t border-[#1E293B]">
            <div className="p-3 rounded-xl bg-[#0F172A] border border-[#1E293B]">
              <p className="text-[11px] font-semibold text-cyan-400 mb-1">BNM Digital</p>
              <p className="text-[10px] text-slate-400 leading-relaxed">{t.ownerRole}</p>
            </div>
          </div>
        </aside>

        {/* CONTENT AREA */}
        <main className="bnm-content flex-1 p-4 lg:p-6 overflow-y-auto max-w-7xl mx-auto w-full min-w-0">
          {/* ===================== 1. EXECUTIVE DASHBOARD ===================== */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="bnm-hero flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="bnm-heading-copy">
                  <div className="bnm-hero-kicker"><span className="bnm-hero-icon" aria-hidden="true"><ModuleSymbol module={activeTab}/></span><span>{isRtl ? activeModule.eyebrowAr : activeModule.eyebrow}</span></div><div className="bnm-module-art" aria-hidden="true"><ModuleSymbol module={activeTab}/></div>
                  <h2 className="text-xl lg:text-2xl font-bold text-white">{t.dashboard.title}</h2>
                  <p className="text-xs lg:text-sm text-slate-400 mt-1">{t.dashboard.subtitle}</p>
                </div>
                <button
                  onClick={triggerMeshSync}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
                >
                  <Zap className="w-4 h-4" />
                  {t.dashboard.runQuickScan}
                </button>
              </div>

              {/* KPI CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B] relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-slate-400">{t.kpi.readiness}</span>
                    <Shield className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-white">{readinessStats.overall}%</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      {readinessStats.grade}
                    </span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-slate-400">{t.kpi.threats}</span>
                    <ShieldAlert className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-white">{riskResult.score}</span>
                    <span className="text-xs text-amber-400 font-semibold">/ 100</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-slate-400">{t.kpi.nodes}</span>
                    <Network className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-white whitespace-nowrap shrink-0">5 / 5</span>
                    <span className="text-xs text-cyan-400 font-semibold">OAW MVP 0.2 candidate</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-slate-400">{t.kpi.drills}</span>
                    <Award className="w-4 h-4 text-violet-400" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-white">{drillsCompleted}</span>
                    <span className="text-xs text-emerald-400 font-semibold">+100%</span>
                  </div>
                </div>
              </div>

              {/* CHART & FACILITIES */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                  <h3 className="text-sm font-semibold text-white mb-4">{t.dashboard.riskTrendTitle}</h3>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={TREND_DATA}>
                        <defs>
                          <linearGradient id="readinessGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
                            <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.35} />
                            <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                        <XAxis dataKey={isRtl ? 'dayAr' : 'day'} stroke="#64748B" fontSize={12} />
                        <YAxis stroke="#64748B" fontSize={12} />
                        <Tooltip
                          contentStyle={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1', borderRadius: '12px', color: '#172033' }}
                        />
                        <Area type="monotone" dataKey="readiness" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#readinessGrad)" />
                        <Area type="monotone" dataKey="risk" stroke="#F59E0B" strokeWidth={2} fillOpacity={1} fill="url(#riskGrad)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                  <h3 className="text-sm font-semibold text-white mb-4">{t.dashboard.facilityStatusTitle}</h3>
                  <div className="space-y-3">
                    {facilities.map((fac) => (
                      <div key={fac.id} className="p-3 rounded-xl bg-[#070B14] border border-[#1E293B] flex items-center justify-between">
                        <div>
                          <p className="text-xs font-semibold text-white">{isRtl ? fac.nameAr : fac.name}</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">{fac.type}</p>
                        </div>
                        <div className="text-end">
                          <span className="text-sm font-bold text-cyan-400">{fac.readiness}%</span>
                          <p className={`text-[10px] font-semibold ${fac.alerts === 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {isRtl ? fac.statusAr : fac.status}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* RECENT AGENT DECISIONS */}
              <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                <h3 className="text-sm font-semibold text-white mb-4">{t.dashboard.recentDecisionsTitle}</h3>
                <div className="space-y-2">
                  {logs.slice(0, 4).map((log) => (
                    <div key={log.id} className="flex flex-col sm:flex-row sm:items-center gap-2 p-3 rounded-xl bg-[#070B14] border border-[#1E293B] text-xs">
                      <span className="font-mono text-slate-500 shrink-0">{log.ts}</span>
                      <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-semibold shrink-0">
                        {log.from} → {log.to}
                      </span>
                      <span className="text-slate-300">{isRtl ? log.msgAr : log.msg}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===================== 2. AGENTIC HUB & MESH ===================== */}
          {activeTab === 'hub' && (
            <div className="space-y-6">
              <div className="bnm-hero flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="bnm-heading-copy">
                  <div className="bnm-hero-kicker"><span className="bnm-hero-icon" aria-hidden="true"><ModuleSymbol module={activeTab}/></span><span>{isRtl ? activeModule.eyebrowAr : activeModule.eyebrow}</span></div><div className="bnm-module-art" aria-hidden="true"><ModuleSymbol module={activeTab}/></div>
                  <h2 className="text-xl lg:text-2xl font-bold text-white">{t.hub.title}</h2>
                  <p className="text-xs lg:text-sm text-slate-400 mt-1">{t.hub.subtitle}</p>
                </div>
                <button
                  onClick={triggerMeshSync}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-all cursor-pointer"
                >
                  <Radio className="w-4 h-4" />
                  {t.hub.triggerSync}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {AGENTS.map((agent) => {
                  const Icon = agent.icon;
                  return (
                    <div key={agent.id} className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/40 transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${agent.bgClass}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          {t.hub.agentStatus}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-white">{isRtl ? agent.nameAr : agent.name}</h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{isRtl ? agent.roleAr : agent.role}</p>
                      <div className="mt-4 pt-3 border-t border-[#1E293B] flex items-center justify-between text-[11px]">
                        <span className="font-mono text-cyan-400">{agent.capability}</span>
                        <span className="text-slate-500">{agent.latency}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                  <div className="flex items-center gap-2 mb-4">
                    <Terminal className="w-4 h-4 text-cyan-400" />
                    <h3 className="text-sm font-semibold text-white">{t.hub.liveLogTitle}</h3>
                  </div>
                  <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                    {logs.map((log) => (
                      <div key={log.id} className="p-3 rounded-xl bg-[#070B14] border border-[#1E293B] text-xs font-mono">
                        <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                          <span className="text-cyan-400">{log.from} → {log.to}</span>
                          <span>{log.ts}</span>
                        </div>
                        <p className="text-slate-300 font-sans">{isRtl ? log.msgAr : log.msg}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Code className="w-4 h-4 text-emerald-400" />
                      <h3 className="text-sm font-semibold text-white">{t.hub.manifestTitle}</h3>
                    </div>
                    <span className="text-[10px] text-slate-400">{t.hub.protocol}</span>
                  </div>
                  <pre className="p-4 rounded-xl bg-[#070B14] border border-[#1E293B] text-[11px] text-emerald-300 font-mono overflow-x-auto max-h-72">
                    {JSON.stringify(agentManifest, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {/* ===================== 3. RISK ASSESSMENT ENGINE ===================== */}
          {activeTab === 'risk' && (
            <div className="space-y-6">
              <div className="bnm-hero bnm-heading-copy">
                <div className="bnm-hero-kicker"><span className="bnm-hero-icon" aria-hidden="true"><ModuleSymbol module={activeTab}/></span><span>{isRtl ? activeModule.eyebrowAr : activeModule.eyebrow}</span></div><div className="bnm-module-art" aria-hidden="true"><ModuleSymbol module={activeTab}/></div>
                  <h2 className="text-xl lg:text-2xl font-bold text-white">{t.risk.title}</h2>
                <p className="text-xs lg:text-sm text-slate-400 mt-1">{t.risk.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">{t.risk.facilityType}</label>
                    <select
                      value={riskFacility}
                      onChange={(e) => setRiskFacility(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#070B14] border border-[#1E293B] text-sm text-white focus:border-cyan-500 outline-none"
                    >
                      <option>Petrochemical / Energy Complex</option>
                      <option>Refinery (fictional)</option>
                      <option>Maritime Port & Logistics Hub</option>
                      <option>Corporate Headquarters</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">{t.risk.threatVector}</label>
                    <select
                      value={riskVector}
                      onChange={(e) => setRiskVector(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#070B14] border border-[#1E293B] text-sm text-white focus:border-cyan-500 outline-none"
                    >
                      <option>Cyber-Physical Intrusion</option>
                      <option>Insider Threat</option>
                      <option>Perimeter Breach</option>
                      <option>HazMat / Chemical Release</option>
                      <option>Utility / Power Disruption</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300">{t.risk.exposureLevel}</span>
                      <span className="text-amber-400 font-bold">{riskExposure}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={riskExposure}
                      onChange={(e) => setRiskExposure(Number(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300">{t.risk.securityPosture}</span>
                      <span className="text-emerald-400 font-bold">{riskPosture}%</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={riskPosture}
                      onChange={(e) => setRiskPosture(Number(e.target.value))}
                      className="w-full accent-emerald-500"
                    />
                  </div>

                  <button
                    onClick={runRiskAssessment}
                    disabled={isAssessing}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-bold text-xs transition-all cursor-pointer disabled:opacity-60"
                  >
                    <Sparkles className="w-4 h-4" />
                    {isAssessing ? t.risk.running : t.risk.runBtn}
                  </button>
                </div>

                <div className="lg:col-span-2 p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#1E293B]">
                    <div>
                      <span className="text-xs text-slate-400">{t.risk.executiveSummary}</span>
                      <h3 className="text-lg font-bold text-white mt-1">{riskFacility} — {riskVector}</h3>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-[#070B14] border border-[#1E293B]">
                      <div className="text-center">
                        <p className="text-[10px] text-slate-400">{t.risk.scoreLabel}</p>
                        <p className={`text-2xl font-bold ${riskResult.score >= 70 ? 'text-red-400' : riskResult.score >= 50 ? 'text-amber-400' : 'text-emerald-400'}`}>
                          {riskResult.score} / 100
                        </p>
                      </div>
                      <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                        riskResult.level === 'CRITICAL'
                          ? 'bg-red-500/10 text-red-400 border-red-500/30'
                          : riskResult.level === 'HIGH'
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      }`}>
                        {riskResult.level}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {isRtl ? riskResult.summaryAr : riskResult.summary}
                  </p>

                  <div>
                    <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-3">{t.risk.mitigationsTitle}</h4>
                    <div className="space-y-3">
                      {riskResult.mitigations.map((m, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-[#070B14] border border-[#1E293B] flex items-start gap-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                            m.priority === 'CRITICAL' ? 'bg-red-500/20 text-red-400' : m.priority === 'HIGH' ? 'bg-amber-500/20 text-amber-400' : 'bg-cyan-500/20 text-cyan-400'
                          }`}>
                            {m.priority}
                          </span>
                          <p className="text-xs text-slate-200 leading-relaxed">{isRtl ? m.textAr : m.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===================== 4. FACILITY READINESS ===================== */}
          {activeTab === 'readiness' && (
            <div className="space-y-6">
              <div className="bnm-hero flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="bnm-heading-copy">
                  <div className="bnm-hero-kicker"><span className="bnm-hero-icon" aria-hidden="true"><ModuleSymbol module={activeTab}/></span><span>{isRtl ? activeModule.eyebrowAr : activeModule.eyebrow}</span></div><div className="bnm-module-art" aria-hidden="true"><ModuleSymbol module={activeTab}/></div>
                  <h2 className="text-xl lg:text-2xl font-bold text-white">{t.readiness.title}</h2>
                  <p className="text-xs lg:text-sm text-slate-400 mt-1">{t.readiness.subtitle}</p>
                </div>
                <div className="flex items-center gap-4 px-5 py-3 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                  <div>
                    <p className="text-[10px] text-slate-400">{t.readiness.scoreLabel}</p>
                    <p className="text-2xl font-bold text-cyan-400">{readinessStats.overall}%</p>
                  </div>
                  <div className="w-px h-8 bg-[#1E293B]" />
                  <div>
                    <p className="text-[10px] text-slate-400">{t.readiness.gradeLabel}</p>
                    <p className="text-2xl font-bold text-emerald-400">{readinessStats.grade}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  {readinessCats.map((cat) => (
                    <div key={cat.id} className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                      <h3 className="text-sm font-bold text-white mb-3">{isRtl ? cat.labelAr : cat.label}</h3>
                      <div className="space-y-2">
                        {cat.items.map((item) => (
                          <label
                            key={item.id}
                            className="flex items-center gap-3 p-3 rounded-xl bg-[#070B14] border border-[#1E293B] hover:border-cyan-500/30 cursor-pointer transition-all"
                          >
                            <input
                              type="checkbox"
                              checked={item.checked}
                              onChange={() => toggleChecklistItem(cat.id, item.id)}
                              className="w-4 h-4 accent-emerald-500 rounded"
                            />
                            <span className={`text-xs flex-1 ${item.checked ? 'text-slate-200' : 'text-slate-400'}`}>
                              {isRtl ? item.textAr : item.text}
                            </span>
                            <span className="text-[10px] font-mono text-slate-500">{item.weight}pts</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-6">
                  <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                    <h3 className="text-sm font-semibold text-white mb-2">Radar Overview</h3>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={readinessStats.radarData}>
                          <PolarGrid stroke="#cbd5e1" />
                          <PolarAngleAxis dataKey="subject" stroke="#94A3B8" fontSize={10} />
                          <PolarRadiusAxis domain={[0, 100]} stroke="#475569" fontSize={9} />
                          <Radar name="Readiness" dataKey="score" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.35} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                    <h3 className="text-sm font-semibold text-white mb-3">{t.readiness.gapAnalysisTitle}</h3>
                    {readinessStats.gaps.length === 0 ? (
                      <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300">
                        {t.readiness.allOptimal}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {readinessStats.gaps.map((g, idx) => (
                          <div key={idx} className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs">
                            <span className="font-bold text-amber-400 block mb-0.5">{isRtl ? g.categoryAr : g.category}</span>
                            <span className="text-slate-300">{isRtl ? g.textAr : g.text}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===================== 5. CRISIS SIMULATOR (TTX) ===================== */}
          {activeTab === 'crisis' && (
            <div className="space-y-6">
              <div className="bnm-hero bnm-heading-copy">
                <div className="bnm-hero-kicker"><span className="bnm-hero-icon" aria-hidden="true"><ModuleSymbol module={activeTab}/></span><span>{isRtl ? activeModule.eyebrowAr : activeModule.eyebrow}</span></div><div className="bnm-module-art" aria-hidden="true"><ModuleSymbol module={activeTab}/></div>
                  <h2 className="text-xl lg:text-2xl font-bold text-white">{t.crisis.title}</h2>
                <p className="text-xs lg:text-sm text-slate-400 mt-1">{t.crisis.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                  <p className="text-xs text-slate-400">{t.crisis.latencyLabel}</p>
                  <p className="text-2xl font-bold text-cyan-400 mt-1">{avgLatency}s</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                  <p className="text-xs text-slate-400">{t.crisis.protocolLabel}</p>
                  <p className="text-2xl font-bold text-emerald-400 mt-1">{avgProtocol}%</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                  <p className="text-xs text-slate-400">{t.crisis.leadershipLabel}</p>
                  <p className="text-2xl font-bold text-amber-400 mt-1">
                    {avgProtocol >= 80 ? 'COMMANDER' : avgProtocol > 0 ? 'DEVELOPING' : 'READY'}
                  </p>
                </div>
              </div>

              {!simActive ? (
                <div className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">{t.crisis.selectScenario}</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {CRISIS_SCENARIOS.map((sc) => (
                        <button
                          key={sc.id}
                          onClick={() => setSelectedScenarioId(sc.id)}
                          className={`p-4 rounded-xl border text-start transition-all cursor-pointer ${
                            selectedScenarioId === sc.id
                              ? 'bg-cyan-500/10 border-cyan-500 text-white'
                              : 'bg-[#070B14] border-[#1E293B] text-slate-400 hover:border-slate-600'
                          }`}
                        >
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/20 text-red-400">
                            {sc.severity}
                          </span>
                          <h4 className="text-sm font-bold text-white mt-2">{isRtl ? sc.titleAr : sc.title}</h4>
                        </button>
                      ))}
                    </div>
                  </div>

                  {lastFeedback && (
                    <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                      <p className="text-xs font-bold text-emerald-400 mb-1">{t.crisis.debriefTitle}</p>
                      <p className="text-xs text-slate-200">{isRtl ? lastFeedback.textAr : lastFeedback.text}</p>
                    </div>
                  )}

                  <button
                    onClick={startCrisisSim}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all cursor-pointer"
                  >
                    <Play className="w-4 h-4" />
                    {simScores.length > 0 ? t.crisis.restartBtn : t.crisis.startBtn}
                  </button>
                </div>
              ) : (
                <div className="p-6 rounded-2xl bg-[#0F172A] border border-amber-500/40 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400">
                      {t.crisis.stageLabel} {simStageIdx + 1} / {currentScenario.stages.length}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{isRtl ? currentScenario.titleAr : currentScenario.title}</span>
                  </div>

                  <div className="p-4 rounded-xl bg-[#070B14] border border-[#1E293B] text-sm text-white leading-relaxed">
                    {isRtl ? currentScenario.stages[simStageIdx].promptAr : currentScenario.stages[simStageIdx].prompt}
                  </div>

                  <div className="space-y-3">
                    {currentScenario.stages[simStageIdx].options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleCrisisChoice(opt)}
                        className="w-full p-4 rounded-xl bg-[#070B14] hover:bg-cyan-500/10 border border-[#1E293B] hover:border-cyan-500/50 text-start text-xs text-slate-200 transition-all cursor-pointer"
                      >
                        {isRtl ? opt.labelAr : opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ===================== 6. PREPAREDNESS TRAINING ===================== */}
          {activeTab === 'training' && (
            <div className="space-y-6">
              <div className="bnm-hero bnm-heading-copy">
                <div className="bnm-hero-kicker"><span className="bnm-hero-icon" aria-hidden="true"><ModuleSymbol module={activeTab}/></span><span>{isRtl ? activeModule.eyebrowAr : activeModule.eyebrow}</span></div><div className="bnm-module-art" aria-hidden="true"><ModuleSymbol module={activeTab}/></div>
                  <h2 className="text-xl lg:text-2xl font-bold text-white">{t.training.title}</h2>
                <p className="text-xs lg:text-sm text-slate-400 mt-1">{t.training.subtitle}</p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400">{isRtl ? currentDrill.titleAr : currentDrill.title}</span>
                  <span className="text-xs text-slate-400">
                    {drillIdx + 1} / {TRAINING_DRILLS.length}
                  </span>
                </div>

                <p className="text-sm text-white leading-relaxed">
                  {isRtl ? currentDrill.questionAr : currentDrill.question}
                </p>

                <div className="space-y-3">
                  {currentDrill.options.map((opt, idx) => (
                    <button
                      key={idx}
                      disabled={drillSubmitted}
                      onClick={() => setSelectedDrillOpt(idx)}
                      className={`w-full p-4 rounded-xl border text-start text-xs transition-all cursor-pointer ${
                        selectedDrillOpt === idx
                          ? 'bg-cyan-500/15 border-cyan-400 text-white'
                          : 'bg-[#070B14] border-[#1E293B] text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      {isRtl ? opt.textAr : opt.text}
                    </button>
                  ))}
                </div>

                {drillSubmitted && (
                  <div
                    className={`p-4 rounded-xl border text-xs ${
                      currentDrill.options[selectedDrillOpt]?.correct
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-red-500/10 border-red-500/30 text-red-300'
                    }`}
                  >
                    <p className="font-bold mb-1">
                      {currentDrill.options[selectedDrillOpt]?.correct ? t.training.correct : t.training.incorrect}
                    </p>
                    <p className="text-slate-200">{isRtl ? currentDrill.explanationAr : currentDrill.explanation}</p>
                  </div>
                )}

                <div className="flex gap-3">
                  {!drillSubmitted ? (
                    <button
                      disabled={selectedDrillOpt === null}
                      onClick={() => {
                        setDrillSubmitted(true);
                        if (currentDrill.options[selectedDrillOpt]?.correct) {
                          setDrillsCompleted((prev) => prev + 1);
                        }
                      }}
                      className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer disabled:opacity-40"
                    >
                      {t.training.checkBtn}
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setDrillIdx((prev) => (prev + 1) % TRAINING_DRILLS.length);
                        setSelectedDrillOpt(null);
                        setDrillSubmitted(false);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs cursor-pointer"
                    >
                      {t.training.nextBtn}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ===================== 7. EXECUTIVE REPORTS ===================== */}
          {activeTab === 'reports' && (
            <div className="space-y-6">
              <div className="bnm-hero flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="bnm-heading-copy">
                  <div className="bnm-hero-kicker"><span className="bnm-hero-icon" aria-hidden="true"><ModuleSymbol module={activeTab}/></span><span>{isRtl ? activeModule.eyebrowAr : activeModule.eyebrow}</span></div><div className="bnm-module-art" aria-hidden="true"><ModuleSymbol module={activeTab}/></div>
                  <h2 className="text-xl lg:text-2xl font-bold text-white">{t.reports.title}</h2>
                  <p className="text-xs lg:text-sm text-slate-400 mt-1">{t.reports.subtitle}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] border border-[#1E293B] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    {t.reports.printBtn}
                  </button>
                  <button
                    onClick={downloadMarkdownReport}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    {t.reports.downloadBtn}
                  </button>
                </div>
              </div>

              <div className="p-6 lg:p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] space-y-6">
                <div className="border-b border-[#1E293B] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-amber-400 uppercase">{t.reports.classification}</span>
                    <h3 className="text-xl font-bold text-white mt-1">BNM Security AI — Executive Briefing</h3>
                  </div>
                  <div className="text-xs text-slate-400 sm:text-end">
                    <p>{t.reports.generatedAt}: {new Date().toLocaleDateString()}</p>
                    <p>{t.reports.preparedBy}: Bader M. Alkebaisi (BNM Digital)</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-cyan-400">{t.reports.section1}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isRtl
                      ? `تبلغ الجاهزية الإجمالية للمنشآت ${readinessStats.overall}% (التقدير ${readinessStats.grade}) مع عمل جميع وكلاء الشبكة الخمسة بكفاءة عالية.`
                      : `Overall facility readiness stands at ${readinessStats.overall}% (Grade ${readinessStats.grade}) with all 5 Open Agentic Web nodes operating at nominal latency.`}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-cyan-400">{t.reports.section2}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {riskFacility} — {riskVector}: <strong className="text-amber-400">{riskResult.score}/100 ({riskResult.level})</strong>. {isRtl ? riskResult.summaryAr : riskResult.summary}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-cyan-400">{t.reports.section3}</h4>
                  <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                    {readinessStats.gaps.length === 0 ? (
                      <li>{t.readiness.allOptimal}</li>
                    ) : (
                      readinessStats.gaps.map((g, i) => <li key={i}>{isRtl ? `${g.categoryAr}: ${g.textAr}` : `${g.category}: ${g.text}`}</li>)
                    )}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-cyan-400">{t.reports.section4}</h4>
                  <p className="text-xs text-slate-300">
                    {isRtl
                      ? `التمارين المكتملة: ${drillsCompleted} | أحدث نسبة التزام في المحاكاة: ${avgProtocol || 96}%`
                      : `Completed Drills: ${drillsCompleted} | Latest TTX Protocol Adherence: ${avgProtocol || 96}%`}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ===================== 8. OPEN AGENTIC SPEC ===================== */}
          {activeTab === 'spec' && (
            <div className="space-y-6">
              <div className="bnm-hero bnm-heading-copy">
                <div className="bnm-hero-kicker"><span className="bnm-hero-icon" aria-hidden="true"><ModuleSymbol module={activeTab}/></span><span>{isRtl ? activeModule.eyebrowAr : activeModule.eyebrow}</span></div><div className="bnm-module-art" aria-hidden="true"><ModuleSymbol module={activeTab}/></div>
                  <h2 className="text-xl lg:text-2xl font-bold text-white">{t.spec.title}</h2>
                <p className="text-xs lg:text-sm text-slate-400 mt-1">{t.spec.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                  <h3 className="text-sm font-bold text-white mb-4">{t.spec.complianceTitle}</h3>
                  <div className="space-y-3">
                    {[
                      'Public agent-manifest.json and network definition',
                      'Declarative Neuro SAN network definition',
                      'Local demo event log; actual runtime separate',
                      'Bilingual Accessibility (EN LTR / AR RTL)',
                      'Local deterministic training mode'
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-[#070B14] border border-[#1E293B] text-xs text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B]">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-white">agent-manifest.json (see OAW runtime)</h3>
                    <button
                      onClick={copyManifestJson}
                      className="px-3 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-semibold cursor-pointer"
                    >
                      {copiedManifest ? t.spec.copied : t.spec.copyBtn}
                    </button>
                  </div>
                  <pre className="p-4 rounded-xl bg-[#070B14] border border-[#1E293B] text-[11px] text-cyan-300 font-mono overflow-x-auto">
                    {JSON.stringify(agentManifest, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* PERSISTENT BRAND FOOTER */}
      <footer className="bnm-footer bg-[#0A0F1C] border-t border-[#1E293B] py-3 px-4 text-center text-[11px] text-slate-400">
        {t.ownerCredit}
      </footer>
    </div>
  );
}