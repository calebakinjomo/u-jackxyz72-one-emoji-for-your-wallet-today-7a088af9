# One Emoji for Your Wallet Today

![Competition](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)
![Rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/calebakinjomo/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/rank.svg)
![Reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/calebakinjomo/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/reward.svg)

Entry for the [One Emoji for Your Wallet Today](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9) bounty on [make.fun](https://make.fun).

## The emoji

⚰️

The wallet is dead. Not resting, not dipping — dead. Funeral's booked, no eulogy needed.

## How it works

`main.ts` writes exactly one emoji — a coffin, U+26B0 U+FE0F — to `/output/entry.txt` as raw UTF-8 bytes, with no trailing newline and nothing else in the file. It verifies the emoji is a single grapheme cluster and reads the file back to confirm it is byte-for-byte the one emoji.

Run it with Node 22:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
