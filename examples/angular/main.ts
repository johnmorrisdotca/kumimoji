import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { TableComponent } from "./table.component";

void bootstrapApplication(TableComponent, { providers: [provideZonelessChangeDetection()] });
