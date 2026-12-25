# KINGYM · Waitlist 欢迎邮件

[打开五案预览](https://wekobear.github.io/kinggym/)

右上角的 01–05 可切换方案，默认显示 05。每个方案都可单独分享。预览支持手机与桌面两种邮件宽度，方案 05 还可以切换循环动效与静态图。

| 方案 | 预览 | 邮件 HTML |
| --- | --- | --- |
| 01 | [优先预售](https://wekobear.github.io/kinggym/#v1) | [Founding Priority](emails/v1-founding-priority/email.html) |
| 02 | [团队来信](https://wekobear.github.io/kinggym/#v2) | [Founder Letter](emails/v2-founder-letter/email.html) |
| 03 | [早鸟权益与月度预告](https://wekobear.github.io/kinggym/#v3) | [Insider Drops](emails/v3-insider-drops/email.html) |
| 04 | [从动作开始](https://wekobear.github.io/kinggym/#v4) | [Form](emails/v4-form/email.html) |
| 05 | [重复的力量](https://wekobear.github.io/kinggym/#v5) | [Repetition](emails/v5-repetition/email.html) |

这些是设计预览稿，未连接邮件发送平台。各方案保留创作时的文案与占位符，预售时间、权益和邀请信息均以最终公告为准。

## 本地预览

在仓库根目录运行 `python3 -m http.server 5297 --bind 127.0.0.1`，访问 [本地预览](http://127.0.0.1:5297/)。每个方案的原版预览及工具在对应目录的 `index.html` 中。

站点使用相对路径，通过 GitHub Pages 托管。保留 `.nojekyll` 以原样提供带有邮件模板变量的 HTML。
