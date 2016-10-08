var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Provider = require('react-redux').Provider;
import { browserHistory } from 'react-router'

require('../../sass/full.scss');
import {setTabReducer} from './components/reducers.js'
var createStore = require('redux').createStore;
var ClinicsPage = require('./components/ClinicsPage.js');

import {setClinicsList, setOptionsInsuranceCompanies, setSpecialities, setOptionsRegions} from './components/actions.js'
import {hideMessage, showMessage, loadDataFromServer} from './components/utils.js'

window.onload = init;

var initialState = {
    clinics: {
        'totalFound': 12,
        'currentPage': 4,
        'maxPage': 12,
        'queryParams': {},
        'resultSet': [{
            'clinic_id': 100,
            'commercial_name': 'Completely new very very long name',
            'image': 'sony',
            'region': {
                'region_id': 5,
                'regName': 'Braga'
            },
            'nif': '1234567890',
            'phone': '+79265554433',
            'numberOfDoctors': 3,
            'state': {
                'state_id': 1,
                'type': 'ACTIVE'
            },
            'package': null,
            'created': '05/11/2011',
            'createdUser': null,
            'lastLogin': '05/11/2011',
            'lastEdited': '05/11/2011',
            'lastEditedUser': 'Tiago'
        }, {
            'clinic_id': 101,
            'commercial_name': 'This is Sparta!!!',
            'image': 'sony',
            'region': {
                'region_id': 5,
                'regName': 'Braga'
            },
            'nif': '0987654321',
            'phone': '+79265552211',
            'numberOfDoctors': 3,
            'state': {
                'state_id': 1, 'type': 'ACTIVE'
            }, 'package': null,
            'created': '05/11/2011',
            'createdUser': null,
            'lastLogin': '05/11/2011',
            'lastEdited': '05/11/2011',
            'lastEditedUser': 'Tiago'
        }, {
            'clinic_id': 102, 'commercial_name': 'Another clinic', 'image': 'sony', 'region': {
                'region_id': 5, 'regName': 'Braga'
            }, 'numberOfDoctors': 3, 'state': {
                'state_id': 1, 'type': 'ACTIVE'
            }, 'package': null, 'created': '05/11/2011', 'createdUser': null,
            'lastLogin': '05/11/2011', 'lastEdited': '05/11/2011', 'lastEditedUser': 'Tiago'
        }, {
            'clinic_id': 103, 'commercial_name': 'Fucking clinic', 'image': 'sony', 'region': {
                'region_id': 5, 'regName': 'Braga'
            }, 'numberOfDoctors': 3, 'state': {
                'state_id': 1, 'type': 'ACTIVE'
            }, 'package': null, 'created': '05/11/2011', 'createdUser': null,
            'lastLogin': '05/11/2011', 'lastEdited': '05/11/2011', 'lastEditedUser': 'Tiago'
        }]
    }
};


const store = createStore(setTabReducer, initialState);

function init() {
    document.getElementById('fail-alert-close').addEventListener('click',
        hideMessage.bind(null, 'fail'));
    document.getElementById('success-alert-close').addEventListener('click',
        hideMessage.bind(null, 'success'));
    document.getElementById('confirm-alert-close').addEventListener('click',
        hideMessage.bind(null, 'confirm'));
    document.getElementById('fail-alert-closeButton').addEventListener('click',
        hideMessage.bind(null, 'fail'));
    document.getElementById('success-alert-closeButton').addEventListener('click',
        hideMessage.bind(null, 'success'));
    document.getElementById('confirm-alert-closeButton').addEventListener('click',
        hideMessage.bind(null, 'confirm'));

    loadDataFromServer('/api/inscompanies', store.dispatch, setOptionsInsuranceCompanies);
    loadDataFromServer('/api/specialities', store.dispatch, setSpecialities);
    loadDataFromServer('/api/regions/', store.dispatch, setOptionsRegions);
    loadDataFromServer('/api/superuser/clinics', store.dispatch, setClinicsList);

}

ReactDOM.render(<Provider store={store}>
    <Router history={browserHistory}>
        <Route path='/' component={ClinicsPage}/>
        <Route path='/superuser_administration/' component={ClinicsPage}/>
    </Router>
</Provider >, document.getElementById('react_target'));
