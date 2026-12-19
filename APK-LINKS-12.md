# APK links — Build #12 (versionCode 255 — the narrator fixes + app typography)

**Superseded — see `APK-LINKS-13.md`.**

- Release: https://github.com/milanorezaee2/Applang/releases/tag/milo-requested-15
- versionCode **255** · version name `1.0.255` (use in Admin App → به‌روزرسانی اپ‌ها)
- Trigger: `workflow_dispatch` (learner_login=true, publish_release=true) on `arena/f544a973-applang` → run **50489022614** (all 10 jobs green).
- Signer identical to 254…247 → **in-place upgrade works, no uninstall**.
- What's new (vs 254): the «واژگان در عمل» narrator is fixed — it starts automatically, never cancels itself on re-render, and speaks through the same English voice engine as the Q&A screen so each word and sentence is read fully (no truncated audio); practice questions read themselves; playback speed control; the three Vocabulary screens now use the app's shared Beiruti/Times typography. Zero content changes.

| File | URL | Size | SHA-256 |
|---|---|---|---|
| `AdminApp.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-15/AdminApp.apk | 22,020,820 | `ba246eeb88ab7ea7766d03c384d9d9fe9c6dfa668fe4e8ec0444578affb0ca66` |
| `AdminApp-web.zip` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-15/AdminApp-web.zip | 3,111,388 | `abcec8c194aedff630246f1850ec5a2e7049b698cedd7b551a474e9d0e44855f` |
| `login.MiloLang.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-15/login.MiloLang.apk | 30,404,778 | `2fac1ecbc3b1c34acacebde874e81eedf105c02e65d5d65d51ef4112ae82c879` |
| `login.MiloLang.3.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-15/login.MiloLang.3.apk | 44,899,544 | `c8a8e2e6c5f4a013fba91600f959772005cf1a2ec5a7f2690a5902d87a0ab3e3` |
| `MiloLang.3.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-15/MiloLang.3.apk | 44,899,548 | `db769fbd57b8c979e8a9522a3dfdec73edd09edec501ccb10d4fef0508cabc60` |
| `MiloLang.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-15/MiloLang.apk | 30,404,742 | `c742891c853b4e02babf426fb12f19170355270f6b9bc4b54ef6402473e1c991` |
| `english.apk` | https://github.com/milanorezaee2/Applang/releases/download/milo-requested-15/english.apk | 24,162,438 | `cdf84c6832ca430b9609d19add3e23097354a29c1db0edddebb3212937e6b2f2` |

All seven downloads verified reachable (HTTP 302 → storage). Digests also in the `*.sha256` sidecar assets.
