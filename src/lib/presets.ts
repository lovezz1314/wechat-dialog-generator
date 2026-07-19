// 预设头像和壁纸配置
// 文件通过 Vite 插件自动同步到 public/avatars 和 public/wallpapers

// 开发环境 base='/', 生产环境 base='/wechat-dialog-generator/'
// 使用相对路径，让浏览器自动基于当前路径解析
const getBase = () => {
  // 在浏览器环境中，import.meta.env.BASE_URL 可用
  // 但为了类型安全，我们直接使用绝对路径（以 / 开头）
  if (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) {
    return import.meta.env.BASE_URL;
  }
  return '/';
};

const base = getBase();

// 头像列表
export const avatarPresets = {
  男: [
    `${base}avatars/男/tos-cn-avt-0015_74aba4e3247a33a295b9e1ff20be963c~c5_300x300.jpeg`,
    `${base}avatars/男/tos-cn-i-0813_995a24525707442fa1aa487a84e30b06~c5_300x300.jpeg`,
    `${base}avatars/男/tos-cn-i-0813c001_oEAwAN0ZzADlfA0AfshJC6Er7CCIA7bgG594aA~c5_300x300.jpeg`,
  ],
  女: [
    `${base}avatars/女/tos-cn-avt-0015_2652cd39ebfab832e1d226c95f787095~c5_300x300.jpeg`,
    `${base}avatars/女/tos-cn-avt-0015_cd8b986f9fde7e09eef5667bb52aacd6~c5_300x300.jpeg`,
    `${base}avatars/女/tos-cn-i-0813c001_ogXloAI8xABWgMAfE9AACYdKADiH9C8imAwKfA~c5_300x300.jpeg`,
  ],
};

// 壁纸列表
export const wallpaperPresets = [
  { name: '默认', value: null },
  { name: '壁纸1', value: `${base}wallpapers/bg1.jpg` },
];
