import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({

    store: service(),

    model() {
        // create empty employee record
        return this.store.createRecord('employee');
    },

    async setupController(controller, model) {
        this._super(controller, model);

        // load departments for dropdown
        // controller.set('departments', this.store.findAll('department'));

    let departments = await this.store.findAll('department');
console.log(departments);

     controller.set('departments', departments); 
    },

    resetController(controller, isExiting) {
        if (isExiting) {
            let employee = controller.get('model');

            // rollback if user leaves without saving // isNew = true means it was never saved to the server
            if (employee.get('isNew')) {
                employee.rollbackAttributes();
            }
        }
    }

});
