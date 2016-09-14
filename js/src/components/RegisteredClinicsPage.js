var React = require('react');
var ReactDOM = require('react-dom');
var connect = require('react-redux').connect;

var Tabs = require('./Tabs.js');
var SearchRegisteredClinicsLine = require('./SearchRegisteredClinicsLine.js');
var LegendRegisteredClinics = require('./LegendRegisteredClinics.js');
var AddEditClinic = require('./AddEditClinic.js');
var RegisteredClinicsList = require('./RegisteredClinicsList.js');
var RegisteredClinicsForm = require('./RegisteredClinicsForm.js');
var PageList = require('./PageList.js');
import {mapStateToProps} from './mapstatetoprops.js';

var RegisteredClinicsPageContainer = React.createClass({

    getInitialState: function () {
        return ({})
    },
// clinics array is visible in this component as 'this.props.clinics' (without quotes)
    render: function () {
        return (
            <div className="container">
                <Tabs/>
                <section className="main">
                    <SearchRegisteredClinicsLine/>
                    <section className="main-content">
                        <LegendRegisteredClinics/>
                        <AddEditClinic/>
                        <RegisteredClinicsList/>
                        <RegisteredClinicsForm/>
                        <PageList/>
                    </section>
                </section>
            </div>
        );
    }
});

var RegisteredClinicsPage = connect(mapStateToProps)(RegisteredClinicsPageContainer);

module.exports = RegisteredClinicsPage;
