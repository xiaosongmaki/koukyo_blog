export type Friend = {
  name: string;
  href: string;
  avatar: string;
  desc: string;
};

// 按交换时间先后排列，新朋友加在末尾。头像用对方站点上的图片地址，打不开时显示名字首字。
export const FRIENDS: Friend[] = [
  {
    name: "土木坛子",
    href: "https://tumutanzi.com/",
    avatar: "https://tumutanzi.com/favicon-32x32.png",
    desc: "和光同尘、与时舒卷",
  },
  {
    name: "胡涂说",
    href: "https://hutusi.com/",
    avatar: "https://hutusi.com/logo-256x256.jpg",
    desc: "一个充满好奇心的人记录学习与思考，探索技术与人文思想交汇的地方。",
  },
  {
    name: "朝朝听雨",
    href: "https://rainzt.cn/",
    avatar: "https://rainzt.cn/favicon/xiaoai-avatar-192.png?v=20261028",
    desc: "物物而不物于物，念念而不念于念",
  },
  {
    name: "gankudadiz的个人小站",
    href: "https://blog.gankudadiz.com/",
    avatar: "https://blog.gankudadiz.com/avatar/avatar-128x128.jpg",
    desc: "记录coding与生活。<127.0.0.1 is where the heart is>",
  },
  {
    name: "清羽飞扬",
    href: "https://blog.liushen.fun/",
    avatar: "https://blog.liushen.fun/info/avatar.ico",
    desc: "柳影曳曳，清酒孤灯，扬笔撒墨，心境如霜",
  },
  {
    name: "旺东自留地",
    href: "https://wang618.cn/",
    avatar: "https://wang618.cn/logo.gif",
    desc: "爱生活、爱摸鱼",
  },
  {
    name: "Amiya的书桌",
    href: "https://blog.sayori.org/",
    avatar: "https://blog.sayori.org/assets/profile/avatar-sayori.jpg",
    desc: "Amiya_desi的博客站，会记录一个真实的想要分享的人，欢迎！",
  },
];

export const MY_CARD = {
  name: "koukyo.",
  href: "https://koukyo.site/",
  avatar: "https://koukyo.site/avatar.png",
  desc: "毕业即创业，探索财务自由与人生自主权的个人博客。",
} as const satisfies Friend;
