# KINGYM · 方案 05 · 薄布揭幕

这是面向已加入 KINGYM Waitlist 的英文欢迎邮件。主视觉只露出力量站下方的支架、连接部和部分踏板。标题 “Strength takes shape.” 从顶梁上方延伸到踏板下方。正文由站姿、伸手、放下重量三个动作带出品牌理念，结尾说明发售时间为 2027 年上半年。

| 收件箱项目 | 文案 |
| --- | --- |
| 发件人名称 | KINGYM |
| Subject | Welcome to KINGYM. Here’s your first glimpse. |
| Preheader | You’re on the waitlist. We’ll lift the veil in the first half of 2027. |

## 文件

- `email.html` 为可编辑邮件，标题、正文和日期均为 HTML 文字，正文宽度上限 600px。
- `assets/veil.jpg` 为 1122 × 1402px 的主视觉，`assets/kingym.png` 为白色字标。请保留相对目录。
- `index.html` 为带手机与桌面切换的独立评审页。在本目录运行 `python3 -m http.server 5299 --bind 127.0.0.1`，访问 [独立预览](http://127.0.0.1:5299/)。
- 离线单文件仅供评审。请勿将含有内嵌图片数据的离线文件导入邮件平台。

## 发送前

1. 上传两张图片至邮件平台，替换 `email.html` 中的相对地址。背景图包含 HTML、CSS 和 Outlook VML 三处引用。
2. 确认实际发件人与邮寄地址，接入发送平台的退订字段 `{{ unsubscribe_url }}`。核对联系邮箱。
3. 对照产品实物确认 AI 主视觉的细节。用目标发送平台试发并检查 Gmail、Apple Mail 与 Outlook 的图片、标题换行、链接和退订。浏览器预览无法覆盖这些客户端的渲染差异。
