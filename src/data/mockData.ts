import { Song, PlayStat, GenreStat, PopularityData } from '../types';

export const mockSongs: Song[] = [
  {
    id: '1',
    title: '夜空中最亮的星',
    artist: '逃跑计划',
    duration: 245,
    playCount: 1256,
    favorite: true,
    genre: '摇滚',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=night%20sky%20with%20bright%20stars%20music%20album%20cover&image_size=square',
    releaseDate: '2011-04-12'
  },
  {
    id: '2',
    title: '晴天',
    artist: '周杰伦',
    duration: 268,
    playCount: 3420,
    favorite: true,
    genre: '流行',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sunny%20day%20music%20album%20cover%20artistic&image_size=square',
    releaseDate: '2003-07-31'
  },
  {
    id: '3',
    title: '起风了',
    artist: '买辣椒也用券',
    duration: 324,
    playCount: 2890,
    favorite: false,
    genre: '民谣',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=windy%20day%20music%20album%20cover%20warm&image_size=square',
    releaseDate: '2017-02-22'
  },
  {
    id: '4',
    title: '光年之外',
    artist: '邓紫棋',
    duration: 295,
    playCount: 1876,
    favorite: false,
    genre: '流行',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=light%20year%20away%20space%20music%20album%20cover&image_size=square',
    releaseDate: '2016-12-30'
  },
  {
    id: '5',
    title: '平凡之路',
    artist: '朴树',
    duration: 312,
    playCount: 2134,
    favorite: true,
    genre: '摇滚',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ordinary%20road%20journey%20music%20album%20cover&image_size=square',
    releaseDate: '2014-07-16'
  },
  {
    id: '6',
    title: '七里香',
    artist: '周杰伦',
    duration: 287,
    playCount: 2789,
    favorite: false,
    genre: '流行',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=seven%20li%20fragrance%20summer%20music%20album%20cover&image_size=square',
    releaseDate: '2004-08-03'
  },
  {
    id: '7',
    title: '成都',
    artist: '赵雷',
    duration: 330,
    playCount: 1567,
    favorite: true,
    genre: '民谣',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chengdu%20city%20warm%20music%20album%20cover&image_size=square',
    releaseDate: '2016-12-21'
  },
  {
    id: '8',
    title: '江南',
    artist: '林俊杰',
    duration: 275,
    playCount: 1987,
    favorite: false,
    genre: '流行',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=jiangnan%20south%20china%20elegant%20music%20album%20cover&image_size=square',
    releaseDate: '2004-06-08'
  },
  {
    id: '9',
    title: '海阔天空',
    artist: 'Beyond',
    duration: 240,
    playCount: 3156,
    favorite: true,
    genre: '摇滚',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sea%20and%20sky%20beyond%20rock%20music%20album%20cover&image_size=square',
    releaseDate: '1993-09-09'
  },
  {
    id: '10',
    title: '童话',
    artist: '光良',
    duration: 264,
    playCount: 1789,
    favorite: false,
    genre: '流行',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fairy%20tale%20romantic%20music%20album%20cover&image_size=square',
    releaseDate: '2005-01-21'
  }
];

export const mockPlayStats: PlayStat[] = [
  { date: '周一', plays: 156, duration: 420 },
  { date: '周二', plays: 189, duration: 510 },
  { date: '周三', plays: 234, duration: 630 },
  { date: '周四', plays: 198, duration: 540 },
  { date: '周五', plays: 267, duration: 720 },
  { date: '周六', plays: 312, duration: 840 },
  { date: '周日', plays: 278, duration: 750 }
];

export const mockGenreStats: GenreStat[] = [
  { name: '流行', value: 45 },
  { name: '摇滚', value: 25 },
  { name: '民谣', value: 20 },
  { name: '古典', value: 10 }
];

export const mockPopularityData: PopularityData[] = [
  { name: '周杰伦', popularity: 95, playCount: 6209 },
  { name: '逃跑计划', popularity: 85, playCount: 1256 },
  { name: '买辣椒也用券', popularity: 80, playCount: 2890 },
  { name: '邓紫棋', popularity: 88, playCount: 1876 },
  { name: '朴树', popularity: 82, playCount: 2134 },
  { name: '赵雷', popularity: 78, playCount: 1567 },
  { name: '林俊杰', popularity: 87, playCount: 1987 },
  { name: 'Beyond', popularity: 92, playCount: 3156 },
  { name: '光良', popularity: 75, playCount: 1789 }
];

export const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const formatDurationToHours = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  if (hours > 0) {
    return `${hours}小时${mins}分钟`;
  }
  return `${mins}分钟`;
};