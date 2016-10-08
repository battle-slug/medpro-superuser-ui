var React = require('react');

var moment = require('moment');
require('moment/locale/pt');

import {mapStateToProps} from './mapstatetoprops.js';

var ClinicsListItem = React.createClass({

    render: function () {
        return (
          <li className="admin-list-line">

            <div className="admin-list-block">
              <div className="admin-list__item">{this.props.data.commercial_name}</div>
            </div>

            <div className="admin-list-block">
              <div className="admin-list__item">{this.props.data.regions}</div>
            </div>

            <div className="admin-list-block">
              <div className="admin-list__item">{moment(this.props.data.created).format('DD/MM/YYYY')}</div>
            </div>

            <div className="admin-list-block">
              <div className="admin-list__item"></div>
            </div>

            <div className={this.props.data.accountTypeId===1?"admin-list-block status status--paid":"admin-list-block status"}>
              <div className="admin-list__item"></div>
            </div>

            <div className={this.props.data.inactivefor10days?"admin-list-block status status-clinic status-clinic--inactive":"admin-list-block status status-clinic"}>
              <div className="admin-list__item"></div>
            </div>

            <div className={this.props.data.state==='ACTIVE'?"admin-list-block status status--in-search" : "admin-list-block status status--not-in-search"}>
              <div className="admin-list__item"></div>
            </div>

            <div className="admin-list-block">
              <div className="admin-list__item">{this.props.data.regions}</div>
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
