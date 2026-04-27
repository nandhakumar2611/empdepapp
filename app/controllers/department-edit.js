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

            if (!this.model.name || !this.model.description) {
                this.errorMessage = 'name, description are required.';
                this.isSaving = false;
                return;
            }

            try {
                // save() on existing record calls PATCH /api/v1/department/:id
                // Ember Data is smart — it only sends changed fields
                await this.model.save();
                this.router.transitionTo('department', this.model.id);
            } catch (error) {
                this.errorMessage = 'Failed to update department.';
                // console.error(error);
            } finally {
                this.isSaving = false;
            }
        },

        cancel() {
            // rollbackAttributes reverts all unsaved changes
            this.model.rollbackAttributes();
            this.router.transitionTo('department', this.model.id);
        }
    }

});
