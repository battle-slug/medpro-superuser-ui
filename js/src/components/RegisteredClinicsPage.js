var React = require('react');
var ReactDOM = require('react-dom');

var Tabs = require('./Tabs.js');
var SearchRegisteredClinicsLine = require('./SearchRegisteredClinicsLine.js');
var LegendRegisteredClinics = require('./LegendRegisteredClinics.js');
var AddEditClinic = require('./AddEditClinic.js');
var RegisteredClinicsList = require('./RegisteredClinicsList.js');
var RegisteredClinicsForm = require('./RegisteredClinicsForm.js');
var PageList = require('./PageList.js');

var RegisteredClinicsPage = React.createClass({

    getInitialState: function () {
        return ({})
    },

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

module.exports = RegisteredClinicsPage;
