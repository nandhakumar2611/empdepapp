import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({

    store: service(),
    router: service(),
    
    actions: {

        goToNew() {
            this.router.transitionTo('employee-new');
        },

        viewEmployee(employee) {
            this.router.transitionTo('employee', employee.id);
        },

        editEmployee(employee) {
            this.router.transitionTo('employee-edit', employee.id);
        },

        async deleteEmployee(employee) {
            if (!window.confirm(`Delete ${employee.fullName}? This cannot be undone.`)) return;

            try {
                // destroyRecord calls DELETE /api/v1/employees/:id
                await employee.destroyRecord();
            } catch (error) {
                alert('Failed to delete employee. Please try again.');
                // console.error(error);
            }
        }
    }

});
