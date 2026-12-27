import { Routes } from '@angular/router';

import { Dashboard } from './components/dashboard/dashboard';
import { StudentList } from './components/student-list/student-list';
import { AddStudent } from './components/add-student/add-student';
import { SearchStudent } from './components/search-student/search-student';
import { UpdateStudent } from './components/update-student/update-student';
import { DeleteStudent } from './components/delete-student/delete-student';
export const routes: Routes = [

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  {
    path: 'dashboard',
    component: Dashboard
  },

  {
    path: 'students',
    component: StudentList
  },

  {
    path: 'students/add',
    component: AddStudent
  },

  {
    path: 'students/search',
    component: SearchStudent
  },
  {
  path: 'students/update',
  component: UpdateStudent
},
{
  path: 'students/delete',
  component: DeleteStudent
},

  {
    path: '**',
    redirectTo: 'dashboard'
  }

];