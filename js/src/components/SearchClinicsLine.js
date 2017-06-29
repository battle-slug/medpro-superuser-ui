var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');
import{formUrl, setValueToState, hideMessage, showMessage, showSpinner, hideSpinner, getAsyncSearchResults} from './utils.js'
import {setClinicsList} from './actions.js'

var SearchClinicsLine = React.createClass({

    getInitialState: function () {
        return {
            activitiesOptions: [{value: 'neverVisited', label: 'Registado mas nunca entrou'},
                {value: 'inactivefor10days', label: 'Inativo por mais de 10 dias'},
                {value: 'visitedProfile', label: 'Entrou e visitou o perfil'},
                {value: 'editedProfile', label: 'Edito o perfil'}],
            stateOptions: [{value: 'ACTIVE', label: 'active'},
                {value: 'inactive', label: 'not active'}],
            orderOptions: [{value: 'date', label: 'by date'}, {value: 'doctor', label: 'by doctor'},
                {value: 'regions', label: 'by region'},
                {value: 'commercial_name', label: 'by name'}], clinicNameFound: ''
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
            [fieldName]: newValue, filterSet: true
        });
    },

    resetFilters: function () {
        this.setState({
            filterSet: false, specialityId: undefined, regionId: undefined, createdBy: undefined,
            accountTypeId: undefined, showInSearch: undefined, lastActivities: undefined,
            orderBy: undefined, beginning: undefined, end: undefined, commercial_name: undefined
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
                name: 'commercial_name', value: this.state.commercial_name
            }, {
                name: 'inactivefor10days',
                value: this.state.lastActivities == 'inactivefor10days' ? 'true' : 'all'
            }, {
                name: 'editedProfile',
                value: this.state.lastActivities == 'editedProfile' ? 'true' : 'all'
            }, {
                name: 'visitedProfile',
                value: this.state.lastActivities == 'visitedProfile' ? 'true' :
                    this.state.lastActivities == 'neverVisited' ? 'false' : 'all'
            }, {
                name: 'beginning', value: this.state.beginning == undefined ? undefined :
                    this.state.beginning.format("YYYY-MM-DD")
            }, {
                name: 'end',
                value: this.state.end == undefined ? undefined : this.state.end.format("YYYY-MM-DD")
            }
            ]);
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
                showMessage('fail', 'Erro ao carregar as clínicas', 'Por favor, tente novamente mais tarde.');
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    render: function () {
        return (
            <div className="select">
                <div className="select__search">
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
                            asyncOptions={getAsyncSearchResults.bind(this, '/api/findClinicByName?input='
            , 'commercial_nameFound')}
                            value={this.state.commercial_name}
                            onChange={this.updateFilterValue.bind(this, 'commercial_name')}
                            noResultsText="No result found"
                            clearAllText="Clear value"
                            searchingText="searching text"
                            searchPromptText="start typing to search"
                            placeholder="clinic name"
                            cacheAsyncResults={true}/>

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

                </div>
                <div className="select__period">
                    <span className="select__period-label">Choose period of last change</span>
                    <Datetime onChange={this.updateFilterValue.bind(this, 'beginning')}
                              timeFormat={false} value={this.state.beginning}
                              locale="pt-pt"
                              input={true}
                              closeOnSelect={true}/>

                    <Datetime onChange={this.updateFilterValue.bind(this, 'end')}
                              timeFormat={false} value={this.state.end}
                              locale="pt-pt"
                              input={true}
                              closeOnSelect={true}/>
                </div>
                {this.state.filterSet ? <button type="reset" className="cancel" onClick={this.resetFilters}>
                    <i className="fa fa-close" aria-hidden="true"></i>
                    <span>Reset filters</span>
                </button> : null}

            </div>
        )
    }
});

module.exports = SearchClinicsLine;
