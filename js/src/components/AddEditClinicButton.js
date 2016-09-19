var React = require('react');

var AddEditClinicButton = React.createClass({

    render: function () {
        return (
          <a className="add-edit" onClick={this.props.handleAddEdit}>
            <i className="fa fa-plus" aria-hidden="true"></i>
            <span>Registar nova clínica</span>
          </a>
        )
    }
});

module.exports = AddEditClinicButton;
