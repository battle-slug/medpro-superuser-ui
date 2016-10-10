var React = require('react');
var ReactDOM = require('react-dom');
var connect = require('react-redux').connect;

var Tabs = require('./Tabs');
var SearchClinicsLine = require('./SearchClinicsLine');
var AddEditClinicButton = require('./AddEditClinicButton');
var ClinicsList = require('./ClinicsList');
var ClinicsAddEditForm = require('./ClinicsAddEditForm');
var PageList = require('./PageList');

import {mapStateToProps} from './mapstatetoprops.js';
import {hideMessage, showMessage, loadDataFromServerAndPutToStore, loadDataFromServerAndReturn} from './utils.js';

var ClinicsPageContainer = React.createClass({

    getInitialState: function () {
        return {
            hideForm: true, formData: {'region': {}}
        }
    },

    handleAddEditClick: function () {
        var newState = this.state.hideForm !== true;
        this.setState({
            hideForm: newState, idToEdit: undefined

        });
    },

    handleEditClinic: function (id) {
        this.setState({
            hideForm: false, idToEdit: id
        })
    },

    render: function () {
        return (
            <div className="container">
                <Tabs/>
                <section className="main">
                    <section className="main-header">
                        <a className="logo-admin" href="#"></a>
                        {this.state.hideForm ?
                            <SearchClinicsLine handleAddEdit={this.handleAddEditClick}/> : ''}
                    </section>
                    <section className="main-content">
                        {this.state.hideForm ? <div className="legend">

                            <ul className="legend-list">

                                <li className="legend-list__item">
                                    <div className="form__item">
                                        <input type="checkbox" id="check-legend1"
                                               name="legend-check"/>
                                        <label htmlFor="check-legend1">
                                            <img src="../images/icon-status-inactive.svg" width="16"
                                                 height="16"/>
                                            <span>Inativo por mais de 10 dias</span>
                                        </label>
                                    </div>
                                </li>

                                <li className="legend-list__item">
                                    <div className="form__item">
                                        <input type="checkbox" id="check-legend2"
                                               name="legend-check"/>
                                        <label htmlFor="check-legend2">
                                            <img src="../images/icon-status-registered.svg"
                                                 width="16" height="16"/>
                                            <span>Registado mas nunca entrou</span>
                                        </label>
                                    </div>
                                </li>

                                <li className="legend-list__item">
                                    <div className="form__item">
                                        <input type="checkbox" id="check-legend3"
                                               name="legend-check"/>
                                        <label htmlFor="check-legend3">
                                            <img src="../images/icon-status-visited.svg" width="16"
                                                 height="16"/>
                                            <span>Entrou e visitou o perfil</span>
                                        </label>
                                    </div>
                                </li>

                                <li className="legend-list__item">
                                    <div className="form__item">
                                        <input type="checkbox" id="check-legend4"
                                               name="legend-check"/>
                                        <label htmlFor="check-legend4">
                                            <img src="../images/icon-status-completed.svg"
                                                 width="16" height="16"/>
                                            <span>Completou todos os campos</span>
                                        </label>
                                    </div>
                                </li>

                                <li className="legend-list__item">
                                    <div className="form__item">
                                        <input type="checkbox" id="check-legend5"
                                               name="legend-check"/>
                                        <label htmlFor="check-legend5">
                                            <i className="fa fa-eur icon-paid"
                                               aria-hidden="true"></i>
                                            <span>Cliente com pacote pago</span>
                                        </label>
                                    </div>
                                </li>

                                <li className="legend-list__item">
                                    <div className="form__item">
                                        <input type="checkbox" id="check-legend6"
                                               name="legend-check"/>
                                        <label htmlFor="check-legend6">
                                            <i className="fa fa-check icon-in-search"
                                               aria-hidden="true"></i>
                                            <span>Visível na pesquisa</span>
                                        </label>
                                    </div>
                                </li>

                                <li className="legend-list__item">
                                    <div className="form__item">
                                        <input type="checkbox" id="check-legend7"
                                               name="legend-check"/>
                                        <label htmlFor="check-legend7">
                                            <i className="fa fa-close icon-not-in-search"
                                               aria-hidden="true"></i>
                                            <span>Oculto da pesquisa</span>
                                        </label>
                                    </div>
                                </li>

                                <li className="legend-list__item">
                                    <div className="form__item"></div>
                                </li>
                            </ul>

                        </div> : ''}
                        {this.state.hideForm ?
                            <AddEditClinicButton handleAddEdit={this.handleAddEditClick}/> : ''}
                        {this.state.hideForm ? <ClinicsList handleEditClinic={this.handleEditClinic}
                                                            clinics={this.props.clinics}/> :
                            <ClinicsAddEditForm handleAddEdit={this.handleAddEditClick}
                                                id={this.state.idToEdit}
                                                {...this.props}/>
                        }
                        {this.state.hideForm ? <PageList maxPage={this.props.clinics.maxPage}
                                                         currentPage={this.props.clinics.currentPage}
                                                         queryParams={this.props.clinics.queryParams}/> :
                            ''}
                    </section>
                </section>
            </div>
        );
    }
});

var ClinicsPage = connect(mapStateToProps)(ClinicsPageContainer);

module.exports = ClinicsPage;
