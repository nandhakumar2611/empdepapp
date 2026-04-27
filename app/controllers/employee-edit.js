import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({

    router: service(),
    store: service(),

    isSaving : false,
    errorMessage : null,

    get departments() {
        return this.store.peekAll('department');
    },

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

            if (!this.model.firstName || !this.model.lastName || !this.model.email) {
                this.errorMessage = 'First name, last name and email are required.';
                this.isSaving = false;
                return;
            }

            try {
                // save() on existing record calls PATCH /api/v1/employees/:id
                // Ember Data is smart — it only sends changed fields
                await this.model.save();
                this.router.transitionTo('employee', this.model.id);
            } catch (error) {
                this.errorMessage = 'Failed to update employee.';
                // console.error(error);
            } finally {
                this.isSaving = false;
            }
        },
        cancel() {
            // rollbackAttributes reverts all unsaved changes
            this.model.rollbackAttributes();
            this.router.transitionTo('employee', this.model.id);
        }
    }

});
