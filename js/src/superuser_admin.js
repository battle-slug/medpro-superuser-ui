var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Provider = require('react-redux').Provider;
var createBrowserHistory = require('history/lib/createBrowserHistory');
var moment = require('moment');
require('moment/locale/pt');
require("../../sass/full.scss");
import {setTabReducer} from './components/reducers.js'
var createStore = require('redux').createStore;
import TestComponent from './components/TestComponent.js';


var initialState = {

};

window.__INITIAL_STATE__ = initialState;
const store = createStore(setTabReducer, window.__INITIAL_STATE__);
var history = createBrowserHistory();

ReactDOM.render(<Provider store={store}>
        <Router history={history}>
            <Route path="/" component={TestComponent}/>
            <Route path="/superuser_administration/" component={TestComponent}/>
        </Router>
    </Provider >, document.getElementById("react_target"));