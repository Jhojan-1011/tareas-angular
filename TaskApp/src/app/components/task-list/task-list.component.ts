import { Component } from '@angular/core';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {
 
  tasks: string[] = ['Crear lista', 'Eliminar lista', 'Actualizar lista', 'Modificar lista'];

  
  addTask(task: string) {
    this.tasks.push(task);
  }

  
  deleteTask(index: number) {
    if (index > -1) {
      this.tasks.splice(index, 1);
    }
  }
}
