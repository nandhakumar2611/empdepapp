import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Route | department-new', function(hooks) {
  setupTest(hooks);

  test('it exists', function(assert) {
    let route = this.owner.lookup('route:department-new');
    assert.ok(route);
  });
});
