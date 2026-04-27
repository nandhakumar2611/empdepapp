import EmberRouter from '@ember/routing/router';
import config from './config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function() {
  // this.route('employees', {path: '/employees'});
  this.route('employees');
  this.route('employee', {path: '/employees/:employee_id'});
  this.route('employee-new', {path: '/employees/new'});
  this.route('employee-edit', {path: '/employees/:employee_id/edit'});

  this.route('departments');
  this.route('department', {path: '/departments/:department_id'});
  this.route('department-new', {path: '/departments/new'});
  this.route('department-edit', {path: '/departments/:department_id/edit'});

  this.route('index', {path: '/'});
  this.route('rentals');
});
