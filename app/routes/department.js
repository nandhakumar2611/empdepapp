import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({

        store: service(),

    async model(params) {
        return this.store.findRecord('department', params.department_id);
    },

    async afterModel(department) {
        if (!department) {
            this.router.transitionTo('departments');
        }
    }
});
