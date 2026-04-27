import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({

        store: service(),

    model() {
        // create empty employee record
        return this.store.createRecord('department');
    },


    resetController(controller, isExiting) {
        if (isExiting) {
            let department = controller.get('model');

            // rollback if user leaves without saving // isNew = true means it was never saved to the server
            if (department.get('isNew')) {
                department.rollbackAttributes();
            }
        }
    }
});
