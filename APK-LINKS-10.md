# APK links — Build #10 (build #10 = «واژگان در عمل» — English Vocabulary in Use)

**Superseded — see `APK-LINKS-11.md` (build #11 = versionCode 254, «واژگان در عمل» from Pre-A1 + narrator + speed).**
**Superseded — see `APK-LINKS-11.md`.**

- Release: https://github.com/milanorezaee2/Applang/releases/tag/milo-requested-13
- versionCode **253** · version name `1.0.253` (use in Admin App → به‌روزرسانی اپ‌ها)
- Trigger: `workflow_dispatch` (learner_login=true, publish_release=true) on `arena/f544a973-applang` → run **50164531141** (all 10 jobs green; runner `ubuntu-24.04`).
- Signer: `fac61745dc0903786fb9ede62a962b399f7348f0bb6f899b8332667591033b9c` — identical to 253…247 → **in-place upgrade works, no uninstall** (API-30 emulator checked by `verify-upgrades`).
- What's new (vs 252): «واژگان در عمل» — the English Vocabulary in Use course on the English home: four CEFR levels in the book's structure; Elementary (A2) complete with 60 units / 480 words, each unit = words-in-context + practice + answer key. Also: the Q&A practice-language strip removed; the «روسی در سفر» shortcut card removed from the Russian home.

| File | URL | Size | SHA-256 |
|---|---|---|---|
| `AdminApp.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-13/AdminApp.apk | 22,020,824 | `ed8f5508cefda25e98ddcae66f4822e6742c1c06b2753f909a8854b4d66a167e` |
| `AdminApp-web.zip` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-13/AdminApp-web.zip | 3,111,360 | `e5ff2a62ccf82f83830f5a81b63d39794dc999d82133d0bfb3324b5307e6ba0a` |
| `login.MiloLang.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-13/login.MiloLang.apk | 30,372,662 | `9ba179b488c7fbd7d0af1b3e47aa4649833e00a7817d74f00b5b94d7322493c1` |
| `login.MiloLang.3.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-13/login.MiloLang.3.apk | 44,871,216 | `5a70b9bca84d266a0447d84eb0e598fb05411257d3d93c69179735eb52382423` |
| `MiloLang.3.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-13/MiloLang.3.apk | 44,871,224 | `57b7befe9e39d090acd80a1da44c58e9ba9da55c7dadea3b8ec26d4575d56faf` |
| `MiloLang.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-13/MiloLang.apk | 30,372,642 | `a5fcfc1e3dfeb86dc78048428812c42edb1ace66ec3cd24ae604314f0d5cb0cd` |
| `english.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-13/english.apk | 24,131,702 | `a2ec38bebbbd3d6acfe1d0db4e050c4ead8f3f62a19719524b9c491f797210e6` |

All seven downloads verified reachable (HTTP 302 → storage). Digests are also kept per-file in the `*.sha256` sidecar assets of the release.
