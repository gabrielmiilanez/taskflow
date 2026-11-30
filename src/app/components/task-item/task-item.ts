import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-task-item',
  styleUrl: './task-item.css',
  templateUrl: './task-item.html',
})
export class TaskItem {
  task = input.required<{ title: string; completed: boolean }>();

  toggle = output<void>();
  remove = output<void>();
}
