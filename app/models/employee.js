import Model, { attr, belongsTo } from '@ember-data/model';

export default Model.extend({

    first_name: attr('string'),
    last_name: attr('string'),
    email: attr('string'),
    phone_number: attr('string'),
    joined_at: attr('string'),
    department__name: attr('string'),
    department: belongsTo('department'),
    
    get fullName() {
        return `${this.first_name} ${this.last_name}`;
    }

});
