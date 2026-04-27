import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({

    router: service(),
    store: service(),

    isSaving : false,
    errorMessage : null,

    // Loads all departments for the dropdown
    // get departments() {
    //     return this.store.peekAll('department');
    // },

      departments: null,

    actions: {

        updateField(field, event) {
            // this.model[field] = event.target.value;
             this.set(`model.${field}`, event.target.value);
        },

        updateDepartment(event) {
            const deptId = event.target.value;
            const department = this.store.peekRecord('department', deptId);
            this.model.department = department;
        },

        async save() {
            this.isSaving = true;
            this.errorMessage = null;

            // Basic validation
            if (!this.model.firstName || !this.model.lastName || !this.model.email) {
                this.errorMessage = 'First name, last name and email are required.';
                this.isSaving = false;
                return;
            }

            try {
                // save() calls POST /api/v1/employees with the model data
                await this.model.save();
                // Navigate to the newly created employee's page
                this.router.transitionTo('employee', this.model.id);
            } catch (error) {
                this.errorMessage = 'Failed to create employee. Please check your input.';
                // console.error(error);
            } finally {
                this.isSaving = false;
            }
        },
        cancel() {
            this.router.transitionTo('employees');
        },
    }
});
