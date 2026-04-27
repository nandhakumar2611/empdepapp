import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({

    store: service(),

    async model(params) {
        return this.store.findRecord('employee', params.employee_id);
    },

    async afterModel(employee) {
        if (!employee) {
            this.router.transitionTo('employees');
        }
    }
});
