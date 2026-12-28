# CDG ロゴの検討記録

[ブランドガイド v5](../../index.html)に入っているのは、Jost Black 900 の **CDG** です。書体と字間は暫定です。小文字の r を加えた CDGr、D–G 補正、A案はいずれも検討段階で、ガイドには反映していません。

ガイドと比較用HTMLは、ダウンロード後にブラウザで開けます。下の表では字高 H を大文字3字の外形の高さとし、H = 100 に換算しています。字間は隣り合う文字の外接枠の水平距離です。

| 段階 | C–D | D–G | G–r | 左へ | 上へ | 角度 | 移動距離 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [v5・CDG](../../assets/jost-v5/CDG-Logo-v5-Jost.svg) | 11 | 9 | — | H/12 | H/12 | 45° | 11.785 |
| [CDGr・Jost試作](02-cdgr/CDGr-Wordmarks-and-Elements.svg) | 11 | 9 | 10 | H/12 | H/12 | 45° | 11.785 |
| [D–G補正](03-spacing/Jost-DG-07-Graphic-Elements.svg) | 11 | 7 | 10 | H/12 | H/12 | 45° | 11.785 |
| [A案](04-offset/Jost-GE-02-A-Settings.svg) | 11 | 7 | 8 | 3H/48 | 5H/48 | 59.04° | 12.148 |

角度は左水平から上向きに測ります。CDGでは G–r の欄は使いません。Graphic Elements は文字列全体を複製して左上に移動し、元の文字列から複製と重なる部分を取り除いた形です。色は CDG Blue `#0056D6` と Canvas Pale Blue `#D9EAFA` です。

## 1　書体の比較

- [40案の一覧と2案比較](01-type/CDG-Type-Comparison.html) · [番号と書体・ウェイトの対応表](01-type/Typefaces.csv)
- [8案の用途別比較と採点](01-type/CDG-Type-Review.html) · [採点表](01-type/CDG-Type-Scores.csv)
- [v5のロゴ](../../assets/jost-v5/CDG-Logo-v5-Jost.svg) · [v5のGraphic Elements](../../assets/jost-v5/CDG-Graphic-Elements-v5-Jost.svg) · [書体の出典とOFL](../../licenses/fonts/README.md)

比較資料中の「現行」は比較時点の v4（01）を指します。7書体と v4 を、思想30%、変換後の美しさ30%、視認性20%、展開力20%で比較しました。04 Jost Black 900（90点）を v5 の試作に使用しています。点数はデザイン上の判断を含みます。第三者による判読試験は行っていません。

## 2　CDGとCDGr

[CDGの3工程](02-cdgr/CDG-GE-Three-Typefaces.svg) · [CDGrの3工程](02-cdgr/CDGr-GE-Three-Typefaces.svg) · [CDGrの原形と差分](02-cdgr/CDGr-Wordmarks-and-Elements.svg)

04 Jost Black 900、31 Bungee Regular 400、29 Tektur Black 900（幅100%）の順に並べました。小文字 r は各書体の元の字形です。Bungee では r と R の輪郭と送り幅が同じため、見た目は CDGR になります。G–r は Jost と Tektur が10、Bungee が11です。

## 3　DとGの間隔

[D–Gを動かす](03-spacing/Jost-DG-Adjust.html) · [9と7の比較](03-spacing/Jost-DG-09-07.svg) · [6案](03-spacing/Jost-DG-Comparison.svg) · [余白と欠け](03-spacing/Jost-DG-Spacing.svg) · [3工程](03-spacing/Jost-DG-07-Graphic-Elements.svg) · [白黒・反転](03-spacing/Jost-DG-Small-Mono.svg) · [計測値](03-spacing/Measures.csv)

DとGは曲線同士で向き合うため、外接枠よりも余白が広く見えます。中央50%の輪郭間の平均幅は、D–Gを9から7にすると約12.8から約10.8になります。CDGrでは G と r を一緒に左へ2移動しました。

この段階の移動量では複製した G が元の D にかかり、差分として残る D の面積が約0.66%減ります。調整用HTMLはこの段階の条件に固定されています。

## 4　字間と移動方向を組み合わせたA案

[候補の比較](04-offset/Jost-GE-01-Compare.svg) · [A案の寸法](04-offset/Jost-GE-02-A-Settings.svg) · [3工程](04-offset/Jost-GE-03-A-Steps.svg) · [角度と距離](04-offset/Jost-GE-04-Angle-Length.svg) · [字間の根拠](04-offset/Jost-GE-05-Spacing.svg) · [小サイズと反転](04-offset/Jost-GE-06-Small.svg)

A案では D–G を7に保ち、水平の移動を6.25に減らして、ずらした G が元の D にかからないようにしました。SVG座標では x = −6.25、y ≈ −10.4167 です。CDGとCDGrで同じ移動量を使えます。図中の「推奨」は検討時の判断です。

**未確定の項目** は、表記、書体、最終的な字間と移動量、用途別の最小表示サイズです。ここにある比較図やSVGは検討用です。
