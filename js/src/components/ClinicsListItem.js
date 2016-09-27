var React = require('react');

import {mapStateToProps} from './mapstatetoprops.js';

var ClinicsListItem = React.createClass({

    render: function () {
        return (
          <li className="admin-list-line">

            <div className="admin-list-block">
              <div className="admin-list__item">{this.props.data.commercial_name}</div>
            </div>

            <div className="admin-list-block">
              <div className="admin-list__item">{this.props.data.region.regName}</div>
            </div>

            <div className="admin-list-block">
              <div className="admin-list__item">{this.props.data.created}</div>
            </div>

            <div className="admin-list-block">
              <div className="admin-list__item">{this.props.data.numberOfDoctors}</div>
            </div>

            <div className="admin-list-block status status--paid">
              <div className="admin-list__item"></div>
            </div>

            <div className="admin-list-block status status-clinic status-clinic--inactive">
              <div className="admin-list__item"></div>
            </div>

            <div className="admin-list-block status status--in-search">
              <div className="admin-list__item"></div>
            </div>

            <div className="admin-list-block">
              <div className="admin-list__item">self</div>
            </div>

            <div className="admin-list-block">
              <a onClick={this.props.handleEditClinic.bind(null, this.props.data.clinic_id)}>
                <i className="fa fa-pencil icon-edit" aria-hidden="true"></i>
              </a>
            </div>
          </li>
        )
    }
});

module.exports = ClinicsListItem;
