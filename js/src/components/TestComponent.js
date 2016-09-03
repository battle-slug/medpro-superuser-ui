var React = require('react');
var ReactDOM = require('react-dom');

var TestComponent = React.createClass({

    render: function () {
        return (
            <div className="container">
                Привет, Алёна!
            </div>
        );
    }
});

module.exports = TestComponent;
