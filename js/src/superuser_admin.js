var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Provider = require('react-redux').Provider;
import { browserHistory } from 'react-router'

require("../../sass/full.scss");
import {setTabReducer} from './components/reducers.js'
var createStore = require('redux').createStore;
import RegisteredClinicsPage from './components/RegisteredClinicsPage.js';


var initialState = {

};

window.__INITIAL_STATE__ = initialState;
const store = createStore(setTabReducer, window.__INITIAL_STATE__);

ReactDOM.render(<Provider store={store}>
        <Router history={browserHistory}>
            <Route path="/" component={RegisteredClinicsPage}/>
            <Route path="/superuser_administration/" component={RegisteredClinicsPage}/>
        </Router>
    </Provider >, document.getElementById("react_target"));
