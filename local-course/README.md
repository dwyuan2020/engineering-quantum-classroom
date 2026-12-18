# 作业管理服务

本目录包含本地课程网站的作业管理更新。将 dist 中的更新合并到已具备课件、教材预览和课程资源的本地 dist 目录。Windows 上运行 `node course-server.mjs`，默认访问 http://127.0.0.1:8790/ 。首次部署可将教师密码通过标准输入传给 `node course-server.mjs --register-teacher`。

照片、参考答案、名单和成绩保存在本地 .course-data 目录。自动比对使用 Windows OCR。识别结果与参考答案完全一致时建议 100 分，有差异时由教师评分。GitHub Pages 首页继续使用静态课程，登录与作业使用 Node 服务。
