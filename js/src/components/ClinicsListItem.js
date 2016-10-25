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
                    <div className="admin-list__item">{moment.unix(this.props.data.created
                        / 1000).format('DD/MM/YYYY')}</div>
                </div>

                <div className="admin-list-block">
                    <div className="admin-list__item">{moment.unix(this.props.data.lastLogin
                        / 1000).format('DD/MM/YYYY')}</div>
                </div>

                <div className="admin-list-block">
                    <div className="admin-list__item">{this.props.data.createdBy
                    === this.props.data.clinicsUser ? 'self' : this.props.data.createdBy}</div>
                </div>

                <div
                    className={this.props.data.accountTypeId!=1?"admin-list-block status status--paid":"admin-list-block status"}
                    title="Write the correct title here">
                    <div className="admin-list__item"></div>
                </div>

                <div
                    className={this.props.data.editedProfile?"admin-list-block status status-clinic status-clinic--completed":!this.props.data.visitedProfile?"admin-list-block status status-clinic status-clinic--registered":"admin-list-block status status-clinic status-clinic--visited"}
                    title="Write the correct title here">
                    <div className="admin-list__item"></div>
                </div>

                <div
                    className={this.props.data.inactivefor10days?"admin-list-block status status-clinic status-clinic--inactive":"admin-list-block status"}
                    title="Write the correct title here">
                    <div className="admin-list__item"></div>
                </div>

                <div
                    className={this.props.data.state==='ACTIVE'?"admin-list-block status status--in-search" : "admin-list-block status status--not-in-search"}
                    title="Write the correct title here">
                    <div className="admin-list__item"></div>
                </div>



                <div className="admin-list-block">
                    <a className="edit" onClick={this.props.handleEditClinic.bind(null, this.props.data.clinic_id)}
                       title="Edit">
                        <i className="fa fa-pencil icon-edit" aria-hidden="true"></i>
                    </a>
                </div>
            </li>
        )
    }
});

module.exports = ClinicsListItem;
