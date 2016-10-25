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

import {setClinicsList, setOptionsInsuranceCompanies, setSpecialities, setOptionsRegions, setOptionsAccountTypes} from './components/actions.js'
import {hideMessage, showMessage, loadDataFromServerAndPutToStore, fetch} from './components/utils.js'

window.onload = init;

var initialState = {
    accountTypesOptions: [{"value": '1', "label": "Free"},
        {"value": '2', "label": "Very Expensive"}],

    insuranceCompaniesOptions: [{"value": '1', "label": "Insurance1111"},
        {"value": '2', "label": "Insurance 222"}],
    specialitiesOptions: [{"value": 1, "label": "Anatomia Patológica"},
        {"value": 2, "label": "Anestesiologia"}, {
            "value": 3, "label": "Angiologia e Cirurgia Vascular"
        }, {"value": 4, "label": "Cardiologia"}, {"value": 5, "label": "Cardiologia Pediátrica"}, {
            "value": 6, "label": "Cirurgia Cardiotorácica"
        }, {"value": 7, "label": "Cirurgia Geral"}, {"value": 8, "label": "Cirurgia Maxilo-Facial"},
        {
            "value": 9, "label": "Cirurgia Pediátrica"
        }, {"value": 10, "label": "Cirurgia Plástica Reconstrutiva e Estética"}, {
            "value": 11, "label": "Dermato-Venereologia"
        }, {"value": 12, "label": "Doenças Infecciosas"}, {"value": 13, "label": "Endocrinologia"},
        {
            "value": 14, "label": "Nutrição"
        }, {"value": 15, "label": "Estomatologia"}, {"value": 16, "label": "Gastrenterologia"}],
    regionsOptions: [], accountTypesOptions: [], clinics: {
        'totalFound': 12, 'currentPage': 4, 'maxPage': 12, 'queryParams': {}, 'resultSet': [{
            'clinic_id': 100, 'commercial_name': 'Completely new very very long name',
            'image': 'sony', 'region': {
                'region_id': 5, 'regName': 'Braga'
            }, 'nif': '1234567890', 'phone': '+79265554433', 'numberOfDoctors': 3, 'state': {
                'state_id': 1, 'type': 'ACTIVE'
            }, 'package': null, 'created': '05/11/2011', 'createdUser': null,
            'lastLogin': '05/11/2011', 'lastEdited': '05/11/2011', 'lastEditedUser': 'Tiago'
        }, {
            'clinic_id': 101, 'commercial_name': 'This is Sparta!!!', 'image': 'sony', 'region': {
                'region_id': 5, 'regName': 'Braga'
            }, 'nif': '0987654321', 'phone': '+79265552211', 'numberOfDoctors': 3, 'state': {
                'state_id': 1, 'type': 'ACTIVE'
            }, 'package': null, 'created': '05/11/2011', 'createdUser': null,
            'lastLogin': '05/11/2011', 'lastEdited': '05/11/2011', 'lastEditedUser': 'Tiago'
        }, {
            'clinic_id': 102, 'inactivefor10days': true,'commercial_name': 'Another clinic', 'image': 'sony', 'region': {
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

function loadSpecialities(callback1, callback2) {

    function option(value, label, color) {
        this.value = value;
        this.label = label;
        this.color = color;
    }

    $.ajax({
        url: "/api/specialities", dataType: 'json', cache: false, success: function (data) {
            var options = [];
            for (var i = 0; i < data.length; i++) {
                options.push(new option(data[i].speciality_id, data[i].specName))
            }
            ;
            callback1(callback2(options));
        }.bind(this), error: function (xhr, status, err) {
            console.error(this.props.url, status, err.toString());
        }.bind(this)
    });
}

function loadInsuranceCompanies(callback1, callback2) {

    function option(value, label, color) {
        this.value = value;
        this.label = label;
        this.color = color;
    }

    $.ajax({
        url: "/api/inscompanies", dataType: 'json', headers: {
            'Accept': 'application/json', 'Content-Type': 'application/json'
        }, type: 'GET', cache: false, success: function (data) {
            var options = [];
            for (var i = 0; i < data.length; i++) {
                options.push(new option(data[i].id, data[i].name))
            }
            ;
            callback1(callback2(options));
        }.bind(this), error: function (xhr, status, err) {
            console.error(xhr, status, err);
        }.bind(this)
    });
}

function loadRegionsFromServer(callback1, callback2) {

    function option(value, label, color) {
        this.value = value;
        this.label = label;
        this.color = color;
    }

    $.ajax({
        url: "/api/regions/", dataType: 'json', cache: false, success: function (data) {
            var options = [];
            for (var i = 0; i < data.length; i++) {
                var opt = new option(data[i].district_id + data[i].distName,
                    data[i].distName + ":");
                opt.disabled = true;
                options.push(opt);
                var regs = data[i].regions;
                for (var j = 0; j < regs.length; j++) {
                    var opt = new option(regs[j].region_id, "-" + regs[j].regName);

                    options.push(opt);
                }
                ;
            }
            ;
            callback1(callback2(options));
        }.bind(this), error: function (xhr, status, err) {
            console.error(this.props.url, status, err.toString());
        }.bind(this)
    });
}

function loadAccountTypesFromServer(callback1, callback2) {

    function option(value, label, color) {
        this.value = value;
        this.label = label;
        this.color = color;
    }

    $.ajax({
        url: "/api/accountTypes", dataType: 'json', headers: {
            'Accept': 'application/json', 'Content-Type': 'application/json'
        }, type: 'GET', cache: false, success: function (data) {
            var options = [];
            for (var i = 0; i < data.length; i++) {
                options.push(new option(data[i].id, data[i].name + ', price: ' + data[i].price))
            }
            ;
            callback1(callback2(options));
        }.bind(this), error: function (xhr, status, err) {
            console.error(xhr, status, err);
        }.bind(this)
    });
}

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

    loadInsuranceCompanies(store.dispatch, setOptionsInsuranceCompanies);
    loadSpecialities(store.dispatch, setSpecialities);
    loadRegionsFromServer(store.dispatch, setOptionsRegions);
    loadAccountTypesFromServer(store.dispatch, setOptionsAccountTypes);
    loadDataFromServerAndPutToStore('/api/superuser/clinics', store.dispatch, setClinicsList);

}


browserHistory.listen(() => fetch(store, location));

ReactDOM.render(<Provider store={store}>
    <Router history={browserHistory}>
        <Route path='/' component={ClinicsPage}/>
        <Route path='/superuser_administration/' component={ClinicsPage}/>
        <Route path='/superuser/clinics' component={ClinicsPage}/>
    </Router>
</Provider >, document.getElementById('react_target'));
