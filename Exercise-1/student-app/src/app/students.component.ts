import { Component } from '@angular/core';

@Component({
  selector: 'students',
  template: '<h2>{{ getTitle() }}</h2>'
})
export class StudentsComponent {

  title: string = 'My List of Students';

  getTitle(): string {
    const today = new Date();
    return `${this.title} - ${today.toDateString()}`;
  }

}
