# Cocos Creator 舖克元件

## 概述

該元件適用於 CocosCreator 3.8.2＋

元件內容含有 52 張鋪克牌（可自定義）、翻牌動畫、蓋牌動畫、瞇牌互動

---

## 範例展示

<!-- TODO: 補上掩飾連結 -->

---

## 元件使用說明

- 屬性

|       名稱 |     屬性      | 預設值 | 描述                                                                                                     |
| ---------: | :-----------: | :----: | :------------------------------------------------------------------------------------------------------- |
|      value |    string     |        | C:梅花 D:方塊 Ｈ:紅心 S:黑桃 </br> [0-9,JQK]:數值(0 代表 10) </br> 範例：“C0”代表梅花十 、“HJ”代表紅心Ｊ |
|     isAuto |    boolean    | false  | 是否依照有數值就自動開牌的                                                                               |
| isPeekable |    boolean    | false  | 是否啟動瞇牌互動                                                                                         |
|   isOpened | boolean(唯讀) |        | 牌面是否已開啟                                                                                           |

- 方法

```ts
// 翻牌
leftPoker.flipUp();

// 蓋牌
leftPoker.flipDown();

// TODO: (開牌的情況reset目前有問題)
// 重設
leftPoker.reset();


// 同步瞇牌(位置單位為百分比 -100%~100%)
let startDraggingPosition = cc.v2(0, 0);
let draggingPosition = cc.v2(0.3, 0);
leftPoker.synchronizePeeking(startDraggingPosition, draggingPosition);

```

- 事件

```ts
import {PEEKING_EVENT,RESETTING_EVENT} from './PokerCard'
// 瞇牌事件
leftPoker.node.on(PEEKING_EVENT, onPeeking);
// 重設事件
leftPoker.node.on(RESETING_EVENT, onReset);

function onPeeking(startPosition:cc.v2, dargPosition:cc.v2) {
   //做些事情
 }
 
function onReset( ) {
  //做些事情
}
 ```
