import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({

    store: service(),

    actions: {

        goToNew() {
            this.router.transitionTo('department-new');
        },

        viewEmployee(department) {
            this.router.transitionTo('department', department.id);
        },

        editEmployee(department) {
            this.router.transitionTo('department-edit', department.id);
        },

        async deleteEmployee(department) {
            if (!window.confirm(`Delete ${department.name}? This cannot be undone.`)) return;

            try {
                // destroyRecord calls DELETE /api/v1/department/:id
                await department.destroyRecord();
            } catch (error) {
                alert('Failed to delete department. Please try again.');
                // console.error(error);
            }
        }
    }
});
