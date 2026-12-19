# APK links — Build #11 (build #11 = «واژگان در عمل» complete + narrator + speed control)

**Superseded — see `APK-LINKS-12.md` (build #12 = versionCode 255, narrator fixes + app typography).**
**Superseded — see `APK-LINKS-12.md`.**

- Release: https://github.com/milanorezaee2/Applang/releases/tag/milo-requested-14
- versionCode **254** · version name `1.0.254` (use in Admin App → به‌روزرسانی اپ‌ها)
- Trigger: `workflow_dispatch` (learner_login=true, publish_release=true) on `arena/f544a973-applang` → run **50284433347** (all 10 jobs green; runner `ubuntu-24.04`).
- Signer: `fac61745dc0903786fb9ede62a962b399f7348f0bb6f899b8332667591033b9c` — identical to 254…247 → **in-place upgrade works, no uninstall** (API-30 emulator checked by `verify-upgrades`).
- What's new (vs 253): «واژگان در عمل» now starts at true beginner level — three new complete levels Pre-A1 «مقدماتی» (24 units), A1 «مبتدی» (28 units), A1+ «مبتدی پیشرفته» (32 units); the narrator auto-reads every word and then its example sentence; practice questions read themselves (Persian prompt + English part, never the answer); adjustable playback speed (آهسته / معمولی / سریع).

| File | URL | Size | SHA-256 |
|---|---|---|---|
| `AdminApp.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-14/AdminApp.apk | 22,020,820 | `71f187a7ce04e916a5df9e7c2b026b0c86d297c7f9573ceee0033fff637017d1` |
| `AdminApp-web.zip` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-14/AdminApp-web.zip | 3,111,391 | `a7d30cd3743bb2f7aebd4088a9eae4e11f435aa29e1549e980cd17c8848c7bca` |
| `login.MiloLang.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-14/login.MiloLang.apk | 30,404,678 | `896eaaceb84bb348c22419962e2765f30c401987ff856f72320e20ab0566188e` |
| `login.MiloLang.3.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-14/login.MiloLang.3.apk | 44,899,264 | `188b7d7585ed33bc9c063f1eb9d43a8c7a119bbfcbe4cd22596f03d22433233a` |
| `MiloLang.3.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-14/MiloLang.3.apk | 44,899,252 | `a993f53efaafd02d869c7878162e831f9d9a9317d0a98770801d838ae9234b2a` |
| `MiloLang.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-14/MiloLang.apk | 30,404,618 | `b5552c0a77a9fe51807d236d8c36c1e82d70e281147747b80f0f2807b5f1adb6` |
| `english.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-14/english.apk | 24,162,178 | `bf733ce27d7f90395d53f4a18f7c5689feaa0bb92fbb42f09eca6f5446b08e15` |

All seven downloads verified reachable (HTTP 302 → storage). Digests are also kept per-file in the `*.sha256` sidecar assets of the release.
