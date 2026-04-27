import Model, { attr }  from '@ember-data/model';
export default class DepartmentModel extends Model{
      @attr('string') name;
  @attr('string') description;
}
// export default Model.extend({

//     name: attr('string'),
//     description: attr('string'),

// });
