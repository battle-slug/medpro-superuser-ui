var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');

var SearchRegisteredClinicsLine = React.createClass({

    render: function () {
        return (
            <section className="main-header">

              <a className="logo-admin" href="#"></a>
              <div className="select-search">
                <Select/>
                <Select/>
              </div>

              <div className="select-period">
                <span className="select-period__label">Choose period</span>
                <Datetime/>
                <Datetime/>
              </div>
            </section>
        )
    }
});

module.exports = SearchRegisteredClinicsLine;
