import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'durationMinutes',
})
export class DurationMinutesPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
