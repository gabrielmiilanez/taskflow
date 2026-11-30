import { Component, computed, signal } from '@angular/core';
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
    { title: 'Estudar Angular', completed: false },
    { title: 'Fazer exercícios de TypeScript', completed: false },
    { title: 'Ler documentação do Angular', completed: false },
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

    this.tasks.update((currentTasks) => [...currentTasks, { title: task, completed: false }]);
    this.newTask.set('');
  }

  // função para remover uma tarefa do array de tarefas
  protected removeTask(index: number): void {
    this.tasks.update((currentTasks) => currentTasks.filter((_, i) => i !== index));
  }

  // função para alternar o estado de conclusão de uma tarefa no array de tarefas
  protected toggleTaskCompletion(index: number): void {
    this.tasks.update((currentTasks) =>
      currentTasks.map((task, i) => (i === index ? { ...task, completed: !task.completed } : task)),
    );
  }

  // valor de filtro como "all"
  protected readonly filter = signal('all');

  // função para alterar o valor do filtro
  protected readonly filteredTasks = computed(() => {
    const filterValue = this.filter();

    // filtrando as tarefas com base no valor do filtro
    return this.tasks().filter((task) => {
      if (filterValue === 'pending') {
        return !task.completed;
      }
      if (filterValue === 'completed') {
        return task.completed;
      }
      return true;
    });
  });

  // total de tarefas como o tamanho do array de tarefas
  protected readonly totalTasks = computed(() => this.tasks().length);
  // total de tarefas pendentes 
  protected readonly pendingTasks = computed(() => this.tasks().filter((task) => !task.completed).length);
  // total de tarefas concluídas
  protected readonly completedTasks = computed(() => this.tasks().filter((task) => task.completed).length);
}
