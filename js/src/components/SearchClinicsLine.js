var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');

var SearchClinicsLine = React.createClass({

    render: function () {
        return (
            <div className="select">
                <div className="select-search">
                    <Select/>
                    <Select/>
                    <Select/>
                    <Select/>
                    <Select/>
                    <Select/>
                    <Select/>
                </div>
                <div className="select-period">
                    <span className="select-period__label">Choose period</span>
                    <Datetime/>
                    <Datetime/>
                </div>
                <a className="cancel">
                  <i className="fa fa-close" aria-hidden="true"></i>
                  <span>Reset filters</span>
                </a>
            </div>
        )
    }
});

module.exports = SearchClinicsLine;
