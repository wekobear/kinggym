# KINGYM · 方案 05 · 薄布揭幕

这是面向已加入 KINGYM Waitlist 的英文欢迎邮件。银纱从右侧的 Atlas 力量站垂向左侧的 SD60 哑铃组。标题 “You're on the list.” 围绕主图排版，正文说明订阅者会在有实质进展时收到邮件。

| 收件箱项目 | 文案 |
| --- | --- |
| 发件人名称 | KINGYM |
| Subject | You're on the list |
| Preheader | SD60 and Atlas are on the way. You'll hear it first. |

## 文件

- `email.html` 为可编辑邮件，标题、正文、按钮及页脚均为 HTML 文字，正文宽度上限 600px。按钮链接到官网[产品区](https://www.kingym.com/#atlas)，页面依次介绍 Atlas 和 SD60。
- `assets/veil.jpg` 为 1122 × 1402px 的主视觉，`assets/kingym.png` 为白色字标。请保留相对目录。
- `index.html` 为带手机与桌面切换的独立评审页。在本目录运行 `python3 -m http.server 5299 --bind 127.0.0.1`，访问 [独立预览](http://127.0.0.1:5299/)。
- 离线单文件仅供评审。请勿将含有内嵌图片数据的离线文件导入邮件平台。

## 发送前

1. 上传两张图片至邮件平台，替换 `email.html` 中的相对地址。背景图包含 HTML、CSS 和 Outlook VML 三处引用。
2. 在发送平台设置上表的主题和预览文字。将 `[Postal address]` 替换为已核实的邮寄地址，检查[隐私政策](https://www.kingym.com/policies/privacy-policy)和退订字段 `{{ unsubscribe_url }}`，确认试发时能生成有效退订链接。真实地址较长时允许页脚换行。
3. 对照产品实物确认 AI 主视觉的细节。用目标发送平台试发并检查 Gmail、Apple Mail 与 Outlook 的图片、标题换行、链接和退订。浏览器预览无法覆盖这些客户端的渲染差异。
