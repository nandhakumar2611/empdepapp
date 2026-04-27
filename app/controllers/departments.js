import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({

    store: service(),
    router: service(),
    
    actions: {

        goToNew() {
            this.router.transitionTo('department-new');
        },

        viewDepartment(department) {
            this.router.transitionTo('department', department.id);
        },

        editDepartment(department) {
            this.router.transitionTo('department-edit', department.id);
        },

        async deleteDepartment(department) {
            if (!window.confirm(`Delete ${department.fullName}? This cannot be undone.`)) return;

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
