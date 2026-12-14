import { Component, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-task-form',
  styleUrl: './task-form.css',
  templateUrl: './task-form.html',
})
export class TaskForm {
  taskCreated = output<string>();

  onSubmit(title: string): void {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return;
    }

    this.taskCreated.emit(trimmedTitle);
  }
}