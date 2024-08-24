import { _decorator, Component, EditBox, Node, Toggle, Vec2 } from "cc";
import { PokerCard, SQUEEZING_EVENT, RESETTING_EVENT } from "./PokerCard";
import { Pane } from "tweakpane";

const { ccclass, property } = _decorator;

@ccclass("SimpleManager")
export class SimpleManager extends Component {
  @property({ type: PokerCard })
  rightPoker: PokerCard | null = null;

  @property({ type: PokerCard })
  leftPoker: PokerCard | null = null;

  start() {
    const pane = new Pane();
    const leftFolder = pane.addFolder({ title: "leftPoker" });
    const rightFolder = pane.addFolder({ title: "rightPoker" });
    pane.addBinding(this.leftPoker, "value").on("change", (ev) => {
      this.rightPoker.value = ev.value;
    });
    leftFolder.addBinding(this.leftPoker, "isAuto");
    leftFolder.addBinding(this.leftPoker, "isSqueezable");
    leftFolder.addBinding(this.leftPoker, "isOpened", { readonly: true });
    leftFolder
      .addButton({ title: "flipUp", label: "method" })
      .on("click", () => {
        this.leftPoker.flipUp();
      });
    leftFolder
      .addButton({ title: "flipDown", label: "method" })
      .on("click", () => {
        this.leftPoker.flipDown();
      });
    leftFolder
      .addButton({ title: "reset", label: "method" })
      .on("click", () => {
        this.leftPoker.reset();
      });

    rightFolder.addBinding(this.rightPoker, "isAuto", { readonly: true });
    rightFolder.addBinding(this.rightPoker, "isSqueezable", { readonly: true });
    rightFolder.addBinding(this.rightPoker, "isOpened", { readonly: true });

    // TODO: point dragging point

    this.leftPoker.node.on(SQUEEZING_EVENT, this.onSqueeze, this);

    this.leftPoker.node.on(RESETTING_EVENT, this.onReset, this);
  }

  update(deltaTime: number) {
    if (
      this.leftPoker.isOpened != this.rightPoker.isOpened &&
      this.leftPoker.isOpened
    ) {
      this.rightPoker.flipUp();
    } else if (
      this.leftPoker.isOpened != this.rightPoker.isOpened &&
      !this.leftPoker.isOpened
    ) {
      this.rightPoker.flipDown();
    }
  }

  onSqueeze(startPosition: Vec2, dargPosition: Vec2) {
    this.rightPoker.synchronizePeeking(startPosition, dargPosition);
  }

  onReset() {
    this.rightPoker.reset();
  }
}
