import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({

    router: service(),
    store: service(),

    isSaving : false,
    errorMessage : null,

    actions: {

        updateField(field, event) {
            // this.model[field] = event.target.value;
             this.set(`model.${field}`, event.target.value);
        },

        async save() {
            this.isSaving = true;
            this.errorMessage = null;

            // Basic validation
            if (!this.model.name || !this.model.description) {
                this.errorMessage = 'name, descripton are required.';
                this.isSaving = false;
                return;
            }

            try {
                // save() calls POST /api/v1/employees with the model data
                await this.model.save();
                // Navigate to the newly created employee's page
                this.router.transitionTo('department', this.model.id);
            } catch (error) {
                this.errorMessage = 'Failed to create department. Please check your input.';
                // console.error(error);
            } finally {
                this.isSaving = false;
            }
        },
        cancel() {
            this.router.transitionTo('departments');
        },
    }

});
