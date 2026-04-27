import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({
    store: service(),

    model(params) {
        return this.store.findRecord('employee', params.employee_id, {
            include: 'department'
        });
    },

  // If user cancels edit, rollback any unsaved changes
  resetController(controller, isExiting) {
        if (isExiting) {
            const employee = controller.model;
            // hasDirtyAttributes = true means user changed something but did not save
            if (employee.hasDirtyAttributes) {
                employee.rollbackAttributes(); // revert to last saved state
            }
        }
    }
});
