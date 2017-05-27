var React = require('react');
var ReactDOM = require('react-dom');
var connect = require('react-redux').connect;

var Tabs = require('./Tabs');
var SearchClinicsLine = require('./SearchClinicsLine');
var AddEditClinicButton = require('./AddEditClinicButton');
var ClinicsList = require('./ClinicsList');
var ClinicsAddEditForm = require('./ClinicsAddEditForm');
var PageList = require('./PageList');
var Footer = require('./Footer');

import {mapStateToProps} from './mapstatetoprops.js';
import {hideMessage, showMessage, loadDataFromServerAndPutToStore, loadDataFromServerAndReturn} from './utils.js';
import {INTERFACE_PIC_PATH} from './env_variables.js';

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
            <div className="container container--admin">
                <Tabs/>
                <section className="main">
                    <section className="main__header">
                        <a className="logo" href="/"></a>
                        {this.state.hideForm ?
                            <SearchClinicsLine handleAddEdit={this.handleAddEditClick} {...this.props}/> : ''}
                    </section>
                    <section className="main__content">
                        {this.state.hideForm ? <div className="legend">

                            <ul className="legend__list">

                                <li className="legend__item">
                                  <img src={INTERFACE_PIC_PATH + "icon-status-inactive.svg"} width="16" height="16"/>
                                  <span>Inativo por mais de 10 dias</span>
                                </li>

                                <li className="legend__item">
                                  <img src={INTERFACE_PIC_PATH + "icon-status-registered.svg"} width="16" height="16"/>
                                  <span>Registado mas nunca entrou</span>
                                </li>

                                <li className="legend__item">
                                  <img src={INTERFACE_PIC_PATH + "icon-status-visited.svg"} width="16" height="16"/>
                                  <span>Entrou e visitou o perfil</span>
                                </li>

                                <li className="legend__item">
                                  <img src={INTERFACE_PIC_PATH + "icon-status-completed.svg"} width="16" height="16"/>
                                  <span>Editou o perfil</span>
                                </li>

                                <li className="legend__item">
                                  <i className="fa fa-eur icon-paid" aria-hidden="true"></i>
                                  <span>Cliente com pacote pago</span>
                                </li>

                                <li className="legend__item">
                                  <i className="fa fa-check icon-in-search" aria-hidden="true"></i>
                                  <span>Visível na pesquisa</span>
                                </li>

                                <li className="legend__item">
                                  <i className="fa fa-close icon-not-in-search" aria-hidden="true"></i>
                                  <span>Oculto da pesquisa</span>
                                </li>

                                <li className="legend__item">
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
                                                         queryParams={this.props.clinics.queryParams}
                                                         pathname={'/superuser/clinics'}/> :
                            ''}
                    </section>
                </section>
                <Footer/>
            </div>
        );
    }
});

var ClinicsPage = connect(mapStateToProps)(ClinicsPageContainer);

module.exports = ClinicsPage;
