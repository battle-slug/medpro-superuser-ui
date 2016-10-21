var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');
import{formUrl, setValueToState, hideMessage, showMessage, showSpinner, hideSpinner} from './utils.js'
import {setClinicsList} from './actions.js'

var SearchClinicsLine = React.createClass({

    getInitialState: function () {
        return {
            activitiesOptions: [{value: 'registered', label: 'Registado mas nunca entrou'},
                {value: 'inactivefor10days', label: 'Inativo por mais de 10 dias'},
                {value: 'loggedIn', label: 'Entrou e visitou o perfil'},
                {value: 'registered', label: 'Registado mas nunca entrou'},
                {value: 'editedProfile', label: 'Completou todos os campos'}],
            stateOptions: [{value: 'ACTIVE', label: 'active'},
                {value: 'inactive', label: 'not active'}],
            orderOptions: [{value: 'date', label: 'by date'}, {value: 'doctor', label: 'by doctor'},
                {value: 'regions', label: 'by region'},
                {value: 'commercial_name', label: 'by name'}]
        }
    },

    renderOption: function (option) {
        return <span>{option.label} </span>;
    },

    renderValue: function (option) {
        return <span>{option.label}</span>;
    },

    updateFilterValue (fieldName, newValue) {

        this.setState({
            [fieldName]: newValue
        });
    },

    resetFilters: function () {
        this.setState ({
            specialityId: undefined,
            regionId: undefined,
            createdBy: undefined,
            accountTypeId: undefined,
            showInSearch: undefined,
            lastActivities: undefined,
            orderBy: undefined,
            beginning: undefined,
            end: undefined
        })
    },

    componentDidUpdate: function (prevProps, prevState) {
        if (JSON.stringify(prevState) != JSON.stringify(this.state)) {
            var url = formUrl('/api/superuser/clinics', [{
                name: 'specialityId', value: this.state.specialityId
            }, {
                name: 'regionId', value: this.state.regionId
            }, {
                name: 'createdBy', value: this.state.createdBy
            }, {
                name: 'accountTypeId', value: this.state.accountTypeId
            }, {
                name: 'state', value: this.state.showInSearch
            }, {
                name: 'lastActivities', value: this.state.lastActivities
            }, {
                name: 'orderBy', value: this.state.orderBy
            }]);
            this.loadClinics(url);
        }
    },

    loadClinics: function (url) {
        showSpinner();
        $.ajax({
            url: url, dataType: 'json', cache: false, success: function (data) {
                hideSpinner();
                this.props.dispatch(setClinicsList(data));
            }.bind(this), error: function (xhr, status, err) {
                hideSpinner();
                showMessage('fail', 'Error loading clinics', 'Try again later');
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    render: function () {
        return (
            <div className="select">
                <div className="select-search">
                    <Select ref="stateSelect"
                            options={this.props.specialitiesOptions}
                            optionRenderer={this.renderOption}
                            value={this.state.specialityId}
                            onChange={this.updateFilterValue.bind(this, 'specialityId')}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            placeholder="speciality"/>


                    <Select ref="stateSelect"
                            options={this.props.regionsOptions}
                            optionRenderer={this.renderOption}
                            value={this.state.regionId}
                            onChange={this.updateFilterValue.bind(this, 'regionId')}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            placeholder="region"/>


                    <Select ref="stateSelect"
                            options={this.state.createdByOptions}
                            optionRenderer={this.renderOption}
                            value={this.state.createdBy}
                            onChange={this.updateFilterValue.bind(this, 'createdBy')}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            placeholder="created by"/>

                    <Select ref="stateSelect"
                            options={this.props.accountTypesOptions}
                            optionRenderer={this.renderOption}
                            value={this.state.accountTypeId}
                            onChange={this.updateFilterValue.bind(this, 'accountTypeId')}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            placeholder="Package"/>

                    <Select ref="stateSelect"
                            options={this.state.stateOptions}
                            optionRenderer={this.renderOption}
                            value={this.state.showInSearch}
                            onChange={this.updateFilterValue.bind(this, 'showInSearch')}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            placeholder="State"/>

                    <Select ref="stateSelect"
                            options={this.state.activitiesOptions}
                            optionRenderer={this.renderOption}
                            value={this.state.lastActivities}
                            onChange={this.updateFilterValue.bind(this, 'lastActivities')}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            placeholder="last activities"/>

                    <Select ref="stateSelect"
                            options={this.state.orderOptions}
                            optionRenderer={this.renderOption}
                            value={this.state.orderBy}
                            onChange={this.updateFilterValue.bind(this, 'orderBy')}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            placeholder="order by"/>

                </div>
                <div className="select-period">
                    <span className="select-period__label">Choose period</span>
                    <Datetime onChange={setValueToState.bind(this, 'beginning')}
                              timeFormat={false} value={this.state.beginning}
                              locale="pt-pt"
                              input={true}
                              closeOnSelect={true}/>

                    <Datetime onChange={setValueToState.bind(this, 'end')}
                              timeFormat={false} value={this.state.end}
                              locale="pt-pt"
                              input={true}
                              closeOnSelect={true}/>
                </div>
                <a className="cancel" onClick={this.resetFilters}>
                    <i className="fa fa-close" aria-hidden="true"></i>
                    <span>Reset filters</span>
                </a>
            </div>
        )
    }
});

module.exports = SearchClinicsLine;
