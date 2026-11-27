import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // definindo valor de titulo da aplicação como "Taskflow" e definindo valor de tarefas como um array de strings
  protected readonly title = signal('Taskflow');

  // definindo valor de tarefas como um array de strings
  protected readonly tasks = signal([
    'Estudar Angular',
    'Aprender TypeScript',
    'Criar meu primeiro projeto',
  ]);

  // função que altera o valor do titulo da aplicação para "Taskflow | Minhas Tarefas"
  protected changeTitle(): void {
    this.title.set('Taskflow | Minhas Tarefas');
  }

  // definindo valor de nova tarefa como uma string vazia
  protected readonly newTask = signal('');

  //função para adicionar uma nova tarefa ao array de tarefas
  protected addTask(): void {
    const task = this.newTask().trim();

    if (!task) return;

    this.tasks.update((currentTasks) => [...currentTasks, task]);
    this.newTask.set('');
  }

  // função para remover uma tarefa do array de tarefas
  protected removeTask(index: number): void {
    this.tasks.update((currentTasks) => currentTasks.filter((_, i) => i !== index));
  }
}
