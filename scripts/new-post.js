/* 这是一个用于创建带有 front-matter 的新文章 Markdown 文件的脚本 */

import fs from "fs"
import path from "path"

// 获取当前日期时间（ISO 格式）
function getDate() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, "0")
  const day = String(today.getDate()).padStart(2, "0")
  const hours = String(today.getHours()).padStart(2, "0")
  const minutes = String(today.getMinutes()).padStart(2, "0")
  const seconds = String(today.getSeconds()).padStart(2, "0")

  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`
}

// 获取命令行参数
const args = process.argv.slice(2)

// 检查是否提供了文件名参数
if (args.length === 0) {
  console.error(`Error: No filename argument provided
Usage: npm run new-post -- <filename>`)
  process.exit(1) // 终止脚本并返回错误代码 1
}

let fileName = args[0]

// 如果没有文件扩展名，则添加 .md 扩展名
const fileExtensionRegex = /\.(md|mdx)$/i
if (!fileExtensionRegex.test(fileName)) {
  fileName += ".md"
}

// 设置目标目录
const targetDir = "./src/content/posts/"
const fullPath = path.join(targetDir, fileName)

// 检查文件是否已存在
if (fs.existsSync(fullPath)) {
  console.error(`Error: File ${fullPath} already exists `)
  process.exit(1)
}

// 递归创建多级目录（如果需要）
const dirPath = path.dirname(fullPath)
if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true })
}

// 创建 Markdown 文件内容（包含 front-matter）
const content = `---
title: ${args[0]}
published: ${getDate()}
description: ''
image: ''
tags: []
category: ''
draft: false 
lang: ''
---
`

// 写入文件
fs.writeFileSync(path.join(targetDir, fileName), content)

console.log(`Post ${fullPath} created`)