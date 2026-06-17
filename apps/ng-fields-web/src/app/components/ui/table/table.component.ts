import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'ui-table', standalone: true, imports: [CommonModule], template: `<div class="relative w-full overflow-auto"><table class="w-full caption-bottom text-sm"><ng-content /></table></div>` })
export class TableComponent {}

@Component({ selector: 'ui-thead', standalone: true, imports: [CommonModule], template: `<thead class="[&_tr]:border-b"><ng-content /></thead>` })
export class TableHeadComponent {}

@Component({ selector: 'ui-tbody', standalone: true, imports: [CommonModule], template: `<tbody class="[&_tr:last-child]:border-0"><ng-content /></tbody>` })
export class TableBodyComponent {}

@Component({ selector: 'ui-tr', standalone: true, imports: [CommonModule], template: `<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"><ng-content /></tr>` })
export class TableRowComponent {}

@Component({ selector: 'ui-th', standalone: true, imports: [CommonModule], template: `<th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0"><ng-content /></th>` })
export class TableHeaderComponent {}

@Component({ selector: 'ui-td', standalone: true, imports: [CommonModule], template: `<td class="p-4 align-middle [&:has([role=checkbox])]:pr-0"><ng-content /></td>` })
export class TableCellComponent {}

@Component({ selector: 'ui-caption', standalone: true, imports: [CommonModule], template: `<caption class="mt-4 text-sm text-muted-foreground"><ng-content /></caption>` })
export class TableCaptionComponent {}
