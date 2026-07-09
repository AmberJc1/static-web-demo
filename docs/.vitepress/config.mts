import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '软件开发工具实践',
  description: '25051306贾欣悦小组 - 实验成果展示',
  lang: 'zh-CN',
  lastUpdated: true,
  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '软件工具实践',

    nav: [
      { text: '首页', link: '/' },
      { text: '实验报告', link: '/experiments/exp2' },
      { text: '关于小组', link: '/about' },
    ],

    sidebar: {
      '/experiments/': [
        {
          text: '实验报告',
          items: [
            { text: '实验二 Web开发环境', link: '/experiments/exp2' },
            { text: '实验三 VS Code与Markdown', link: '/experiments/exp3' },
            { text: '实验四 Hexo博客与部署', link: '/experiments/exp4' },
            { text: '实验五 虚拟机安装使用', link: '/experiments/exp5' },
            { text: '实验六 Linux环境配置', link: '/experiments/exp6' },
            { text: '实验七 远程登录管理', link: '/experiments/exp7' },
            { text: '实验八 软件部署综合实训', link: '/experiments/exp8' },
          ]
        }
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com' }
    ],

    footer: {
      message: '软件开发工具实践 · 25051306贾欣悦小组',
      copyright: 'Copyright © 2026'
    },

    editLink: {
      pattern: 'https://github.com/Y2a2n8g/my-blog/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },

    lastUpdated: {
      text: '最后更新于',
      formatOptions: { dateStyle: 'short', timeStyle: 'short' }
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档' },
          modal: { noResultsText: '无法找到相关结果', resetButtonTitle: '清除查询条件', footer: { selectText: '选择', navigateText: '切换' } }
        }
      }
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    }
  },

  ignoreDeadLinks: true,

  markdown: {
    image: { lazyLoading: true },
    theme: { light: 'github-light', dark: 'github-dark' }
  }
})
