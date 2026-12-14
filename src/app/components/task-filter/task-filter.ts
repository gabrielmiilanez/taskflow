import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-task-filter',
  styleUrl: './task-filter.css',
  templateUrl: './task-filter.html',
})
export class TaskFilter {
  selectedFilter = input.required<'all' | 'pending' | 'completed'>();

  filterChanged = output<'all' | 'pending' | 'completed'>();

  changeFilter(filter: 'all' | 'pending' | 'completed'): void {
    this.filterChanged.emit(filter);
  }
}