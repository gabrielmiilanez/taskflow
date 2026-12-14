import { Component, computed, signal, afterNextRender, effect, inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { TaskItem } from './components/task-item/task-item';
import { TaskForm } from './components/task-form/task-form';
import { TaskFilter } from './components/task-filter/task-filter';


@Component({
  imports: [RouterOutlet, TaskItem, TaskForm, TaskFilter],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  constructor() {

    // verificando se o código está sendo executado no navegador ou no servidor
    afterNextRender(() => {
      // se não estiver no navegador, retorna
      if (!isPlatformBrowser(this.platformId)) return;

      // carregando tarefas armazenadas no localStorage
      const savedTasks = localStorage.getItem('taskflow-tasks');

      // se houver tarefas armazenadas, tenta parsear o JSON e setar no sinal de tarefas
      if (savedTasks) {
        try {
          this.tasks.set(JSON.parse(savedTasks));
        } catch (error) {
          console.error('Erro ao carregar tarefas armazenadas:', error);
        }
      }
      
      // sinalizando que o armazenamento está pronto
      this.storageReady.set(true);
    });

    // efeito que salva as tarefas no localStorage sempre que o sinal de tarefas é atualizado
    effect(() => {
      // se o armazenamento não estiver pronto, retorna
      if (!this.storageReady()) return;
      //  se não estiver no navegador, retorna
      if (!isPlatformBrowser(this.platformId)) return;

      // salvando tarefas no localStorage
      localStorage.setItem('taskflow-tasks', JSON.stringify(this.tasks()));
    });
  }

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

  //função para adicionar uma nova tarefa ao array de tarefas
  protected addTask(title: string): void {
    const task = title.trim();

    if (!task) return;

    this.tasks.update((currentTasks) => [
      ...currentTasks,
      { title: task, completed: false },
    ]);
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

  // injetando o valor da plataforma (navegador ou servidor) usando o token PLATFORM_ID
  protected readonly platformId = inject(PLATFORM_ID);

  // sinal para indicar se o armazenamento está pronto
  private readonly storageReady = signal(false);

  // função para calcular a porcentagem de progresso com base no total de tarefas e no total de tarefas concluídas
  protected readonly progressPercentage = computed(() => {
    const total = this.totalTasks();
    const completed = this.completedTasks();

    // calculando a porcentagem de progresso
    return total === 0 ? 0 : (completed / total) * 100;
  });

}
