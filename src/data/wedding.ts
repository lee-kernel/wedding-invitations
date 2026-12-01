import { wedding } from './invitation-config';
export { wedding, copy } from './invitation-config';
const invitationImage = (file: string) => `${import.meta.env.BASE_URL}images/invitation/${file}`;


// 独立的微信头像，替换文件或修改这里的路径即可，不影响首屏人物图片。
export const chatProfiles = {
  groom: { avatar: invitationImage('chat-groom.webp') },
  bride: { avatar: invitationImage('chat-bride.webp') },
};

export const music = {
  title: 'Perfect',
  artist: 'Ed Sheeran',
  src: `${import.meta.env.BASE_URL}audio/wedding-song.mp3`,
};
export const imageSlots = {
  hero: { src: invitationImage('hero.webp'), label: '01 / 首屏创意主视觉', alt: `${wedding.groom}与${wedding.bride}的婚礼创意主视觉`, position: '50% 30%' },
  childLeft: { src: invitationImage('child-left.webp'), label: '左侧小朋友头像', alt: '左侧小朋友头像', position: '50% 50%' },
  childRight: { src: invitationImage('child-right.webp'), label: '右侧小朋友头像', alt: '右侧小朋友头像', position: '50% 50%' },
  musicCover: { src: invitationImage('music-cover.webp'), label: '音乐封面', alt: `${music.artist}《${music.title}》音乐封面`, position: '50% 50%' },
  portrait: { src: invitationImage('portrait.webp'), label: '02 / 双人竖图', alt: `${wedding.groom}与${wedding.bride}在夕阳海边的并肩合影`, position: '50% 68%' },
  storyLeft: { src: invitationImage('story-left.webp'), label: '03 / 故事左图', alt: `${wedding.groom}与${wedding.bride}的室内婚纱照`, position: '50% 60%' },
  storyRight: { src: invitationImage('story-right.webp'), label: '04 / 故事右图', alt: `${wedding.groom}与${wedding.bride}在水晶灯下的婚纱照`, position: '50% 48%' },
  focus: { src: invitationImage('story-focus.webp'), label: '05 / 故事主图', alt: `${wedding.groom}与${wedding.bride}在草坪老爷车前的婚纱照`, position: '50% 82%' },
  wide: { src: invitationImage('gallery-wide.webp'), label: '06 / 复古礼服婚纱照', alt: `${wedding.groom}与头戴纱帽的${wedding.bride}牵手相望`, position: '50% 88%' },
  close: { src: invitationImage('gallery-close.webp'), label: '07 / 室内近景婚纱照', alt: `${wedding.groom}与${wedding.bride}相依的近景婚纱照`, position: '50% 86%' },
  albumThird: { src: invitationImage('album-third.webp'), label: '08 / 中式礼服婚纱照', alt: `${wedding.groom}与身穿红色礼服的${wedding.bride}在中式窗前合影`, position: '50% 86%' },
  albumFourth: { src: invitationImage('album-fourth.webp'), label: '09 / 夕阳花架婚纱照', alt: `${wedding.groom}与${wedding.bride}在夕阳花架前并肩合影`, position: '50% 78%' },
  venue: { src: invitationImage('venue.webp'), label: '场地图片', alt: `${wedding.venue}${wedding.room}场地示意`, position: '50% 50%' },
};

export const photographs = [
  {
    index: '01',
    label: '在你身旁',
    caption: '人间的风景很多，\n我偏爱有你的这一处。',
  },
  {
    index: '02',
    label: '把爱写成日常',
    caption: '那些平凡的小事，\n因为是你，都值得珍藏。',
  },
  {
    index: '03',
    label: '往后的每一页',
    caption: '不用赶路。\n往后的日子，我们慢慢走。',
  },
  {
    index: '04',
    label: '都想和你一起',
    caption: '这一页写我们，\n下一页，想请你也在场。',
  },
];

export const albumPhotos = [
  { ...imageSlots.wide, caption: '把喜欢，留在每一帧里。', previewIndex: 4 },
  { ...imageSlots.close, caption: '镜头再近一点，幸福也是。', previewIndex: 5 },
  { ...imageSlots.albumThird, caption: '最好的风景，是身旁的你。', previewIndex: 6 },
  { ...imageSlots.albumFourth, caption: '往后的照片，都想和你一起。', previewIndex: 7 },
];
export const chatMessages = [
  { from: 'bride', text: '相册选好了吗？要选最好看的。' },
  { from: 'groom', text: '选好了，每一张都有你。' },
  { from: 'bride', text: '我是说，我们俩都好看的。' },
  { from: 'groom', text: '那就都留下，慢慢看。' },
  { from: 'bride', text: '记得把这份幸福也分享给大家 ♡' },
  { from: 'groom', text: '往下滑，看看我们的珍藏。' },
];
