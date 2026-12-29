export type StationKind = "经历" | "方法";

export type MapStation = {
  /** Post slug, the last segment of `/posts/<slug>` */
  slug: string;
  /** One line on what the reader gets from this post */
  takeaway: string;
  kind: StationKind;
};

export type MapLine = {
  id: string;
  name: string;
  /** Used for rails and markers only, so it must stay legible on both themes */
  color: string;
  question: string;
  intro: string;
  stations: MapStation[];
};

export const MAP_INTRO =
  "我的文章主要有四条线：一是一路走来的经历，二是自己摸索出的创业理念，三是尝试让收入不再绑死在时间上的财务规划，四是关于日常万物的思考与思维模型。";

export const START_HERE = [
  "hello-world",
  "first-startup-lessons",
  "leverage-and-passive-income",
];

export const MAP_LINES: MapLine[] = [
  {
    id: "journey",
    name: "创业经历",
    color: "#e0582f",
    question: "从东京到广州，这一路发生了什么？",
    intro:
      "是我在日本开公司又关闭公司，回国继续探索的过程。",
    stations: [
      {
        slug: "hello-world",
        kind: "经历",
        takeaway: "为什么毕业就创业，我想换回的是什么",
      },
      {
        slug: "first-startup-lessons",
        kind: "经历",
        takeaway: "闭门做了半年产品，见到客户才发现方向错了",
      },
      {
        slug: "lean-validation-cold-outreach",
        kind: "经历",
        takeaway: "2500 次冷外联、95 条回复之后，为什么选择止损",
      },
      {
        slug: "dissolving-japanese-company",
        kind: "经历",
        takeaway: "一年创业的真实账单，以及离开东京的理由",
      },
      {
        slug: "startup-warmup-three-carrier-pivots",
        kind: "经历",
        takeaway: "同一个后端换三种壳，从没人用到用完免费额度",
      },
    ],
  },
  {
    id: "method",
    name: "创业方法",
    color: "#1a9a85",
    question: "写代码之前，怎么知道一个想法值不值得做？",
    intro:
      "从自己惨痛的经验里冥思苦想总结出来的经验，或许能给你启发。",
    stations: [
      {
        slug: "validate-startup-idea-lean-experiments",
        kind: "方法",
        takeaway: "先找核心风险，再用 5 种低成本实验去验证",
      },
      {
        slug: "lean-validation-cold-outreach",
        kind: "经历",
        takeaway: "上一站方法的完整实战，包括什么时候该收手",
      },
      {
        slug: "long-termism-needs-measurable-metrics",
        kind: "方法",
        takeaway: "没有外部反馈的冷启动期，用中间指标撑下去",
      },
      {
        slug: "observation-frequency-noise",
        kind: "方法",
        takeaway: "指标搭好之后，多久看一次同样重要",
      },
      {
        slug: "byproduct-thinking",
        kind: "方法",
        takeaway: "从自己已经在做的事情里找产品，成本最低",
      },
      {
        slug: "reddit-radar-48-days",
        kind: "经历",
        takeaway: "看到需求离真的开始还很远，先补上出海路径和模板",
      },
      {
        slug: "startup-equity-split",
        kind: "方法",
        takeaway: "出钱和出力怎么按风险阶段分股，以及怎么提前谈好止损和工资",
      },
      {
        slug: "lean-validation-attribution",
        kind: "方法",
        takeaway: "表单验证有点击没订阅，换成自建表单加 Umami 才分得清真人",
      },
      {
        slug: "fumipos-retrospective",
        kind: "经历",
        takeaway: "访谈有人说出了痛点，30 个邀请码最后只换来 1 个常用用户",
      },
    ],
  },
  {
    id: "money",
    name: "财务与杠杆",
    color: "#b5850b",
    question: "怎么让收入不再和时间一一绑定？",
    intro: "被动收入的本质、杠杆思维，以及怎么省下那些不起眼却很贵的费用。",
    stations: [
      {
        slug: "leverage-and-passive-income",
        kind: "方法",
        takeaway: "被动收入的本质是杠杆率，不是什么都不干",
      },
      {
        slug: "dissolving-japanese-company",
        kind: "经历",
        takeaway: "关公司时最大的损失，竟然是换汇",
      },
      {
        slug: "hk-investment-accounts-lower-fees",
        kind: "方法",
        takeaway: "手续费在 30 年复利下能吃掉多少，以及怎么在香港开户",
      },
      {
        slug: "observation-frequency-noise",
        kind: "方法",
        takeaway: "每天看收益，93% 是噪音，心理账户反而亏",
      },
      {
        slug: "developer-passive-income-platform-research",
        kind: "经历",
        takeaway: "看了几十个程序员被动收入平台，最后只剩三个能做",
      },
    ],
  },
  {
    id: "thinking",
    name: "思维模型",
    color: "#5b6ee1",
    question: "面对日常和工作里的各种问题，怎么建立自己的思考框架？",
    intro: "关于日常万物的观察和反思，把零散的体感沉淀成可以复用的思维模型。",
    stations: [
      {
        slug: "long-termism-needs-measurable-metrics",
        kind: "方法",
        takeaway: "冷启动没有外部反馈时，给自己造一把能衡量的尺子",
      },
      {
        slug: "observation-frequency-noise",
        kind: "方法",
        takeaway: "看太勤会把噪音当信号，拉长观测周期反而更准",
      },
      {
        slug: "byproduct-thinking",
        kind: "方法",
        takeaway: "比起凭空造东西，顺手把日常重复动作做成副产品更省力",
      },
      {
        slug: "ai-workflow-backlog-attention",
        kind: "方法",
        takeaway: "并发跑 Agent 时用 Backlog 接住零散念头，把注意力留给真正重要的事",
      },
      {
        slug: "browser-automation-for-agents",
        kind: "方法",
        takeaway: "把无 API、低风险的浏览器重复工作挑出来，用 Skill 交给 Agent",
      },
    ],
  },
];
