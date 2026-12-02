// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

 @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  knowledgeSidebar: [
    {
      type: 'doc',
      id: 'intro',
      label: '介绍',
    },
    {
      type: 'doc',
      id: '如何新增笔记',
      label: '如何新增笔记',
    },
    {
      type: 'category',
      label: '技术笔记',
      link: { type: 'doc', id: '技术笔记/overview' },
      items: [
        '技术笔记/overview',
        '技术笔记/dev-environment',
        '技术笔记/tools',
      ],
    },
    {
      type: 'category',
      label: '项目经验',
      link: { type: 'doc', id: '项目经验/overview' },
      items: [
        '项目经验/overview',
        '项目经验/project-template',
      ],
    },
    {
      type: 'category',
      label: '学习资源',
      link: { type: 'doc', id: '学习资源/overview' },
      items: [
        '学习资源/overview',
        '学习资源/online-tutorials',
        '学习资源/books',
      ],
    },
  ],
};

export default sidebars;
