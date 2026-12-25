# DSH 短剧编剧工作台

**AI Screenwriting Workbench · Product case study**

短剧编剧如何把一份中文剧本交给译写和运营团队，又让每个人都能确认自己手里的版本没有漏场、错人或改掉关键剧情？

我把这段交接拆成两步。先完成中文定稿，确定每场发生了什么。再对照定稿做本土化，让文化表达可以改变，故事事实仍然有据可查。

[看一次交付决策](docs/case-study.md) · [试用离线演示](demo/index.html) · [查看测试与局限](docs/evaluation.md)

> 本仓库是基于 DSH 的独立编剧工作台案例。商业候选包已制作，真实客户独立使用效果待验证。公开演示为单独编写的交接检查原型，使用虚构素材，无需账号、模型或网络。

![交接演示截图，英文动作方向与原文相反](docs/preview.png)

## 30 秒看懂一个错误

| 来源 | 第 2 场内容 |
| --- | --- |
| 中文定稿 | 诺拉把录音交给弟弟，要求他在听证会上播放。 |
| 有问题的译稿 | Her brother hands Nora the recording. |
| 影响 | 谁持有证据被颠倒，下一场弟弟播放录音的因果关系断了。 |
| 修订 | Nora hands her brother the recording. “Play it at the hearing.” |

两份文件的场数可以完全相同。场号核对只能发现结构问题，谁把东西交给谁仍需要人读。

## 自己试一次

下载本仓库并解压，用浏览器打开 **demo/index.html**。先选「漏了一场」，再选「动作颠倒」，对照原文做判断。最后试试「已修订」。也可以自己改场号和译文。GitHub 文件页显示源代码，运行演示需下载到本机。

## 我负责的决策

- 以编剧、译写和运营三个使用者的交接需求，定义中文定稿、本土化和交付物的边界。
- 要求日常修订与影响故事走向的重大修改分别处理，后者交回创作者确认。
- 从首次使用者的角度检查安装步骤，推动 Windows 候选包内置 Python 环境。用户仍需自行准备 DSH 和模型访问权限。

我负责业务规则、需求取舍和验收设计。AI 辅助实现脚本、打包和检查。公开原型也由 AI 协助编写。

## 系统如何交接

```mermaid
flowchart TD
    A[中文素材] --> B[整理与分集]
    B --> C[中文审读]
    C --> D[锁定中文稿]
    D --> E[本土化与双语译写]
    E --> F[跨稿核对]
    F -->|发现差异| G[定位并修订]
    G --> F
    F -->|人工确认| H[剧本及运营资料]
```

[九个模块与职责](docs/architecture.md) · [运行回归测试](docs/evaluation.md#自动测试)

## Scope

This portfolio shows how a screenwriter designed handoffs between Chinese script editing, localization and production. The offline demo checks scene IDs and asks a reviewer to verify meaning. It does not translate scripts or call an AI service.

公开内容仅供展示。仓库不包含商业安装包、生产脚本、内部提示词、客户素材或第三方运行环境。未授予商业工作台的使用或再分发许可。
