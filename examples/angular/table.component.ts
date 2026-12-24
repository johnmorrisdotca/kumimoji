import { afterNextRender, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";
import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

@Component({
  selector: "app-table",
  template: `<div #box style="max-width: 480px"></div>`,
})
export class TableComponent implements OnDestroy {
  @ViewChild("box", { static: true }) private box!: ElementRef<HTMLElement>;
  private table?: ReturnType<typeof mountKumimoji>;
  constructor() {
    afterNextRender(() => {
      this.table = mountKumimoji(this.box.nativeElement, { language: "english", hand: 7, level: "medium", keep: false });
    });
  }
  ngOnDestroy() {
    this.table?.destroy();
  }
}
