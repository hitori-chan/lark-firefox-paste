# lark-firefox-paste

Paste images into Lark's chat on Firefox.

Lark's messenger attaches its paste pipeline only when the user agent isn't
Firefox: the pipeline re-dispatches the paste with a built `clipboardData`,
which Firefox's `ClipboardEvent` constructor ignores
([bug 2027025](https://bugzilla.mozilla.org/show_bug.cgi?id=2027025)). Pasted
images are dropped; text still pastes. The userscript does the pipeline's image
step for image-only pastes, with `clipboardData` set on the event instance.
Every other paste goes through Lark untouched.

## Install

A userscript manager such as [Violentmonkey](https://violentmonkey.github.io),
then
[`lark-firefox-paste.user.js`](https://github.com/hitori-chan/lark-firefox-paste/raw/refs/heads/main/lark-firefox-paste.user.js).
Reload the Lark tab.

It runs on `*.larksuite.com` and `*.feishu.cn`, in `/next/messenger`.

## License

[MIT](LICENSE)
