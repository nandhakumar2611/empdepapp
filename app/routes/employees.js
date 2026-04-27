import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({

    store: service(),

    async model() {
        // return this.store.findAll('employee');
        let data = await this.store.findAll('employee');
        // console.log('LOADED:', data.toArray());
        return data;
    },

});
