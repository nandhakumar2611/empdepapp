// import JSONAPIAdapter from '@ember-data/adapter/json-api';
// import fetch from 'fetch';

// export default JSONAPIAdapter.extend({
//     fetch
// });

import RESTAdapter from '@ember-data/adapter/rest';

export default class ApplicationAdapter extends RESTAdapter {
  namespace = '';

  buildURL(modelName, id, snapshot, requestType, query) {
    let url = super.buildURL(modelName, id, snapshot, requestType, query);
    return url.endsWith('/') ? url : `${url}/`;
  }
}