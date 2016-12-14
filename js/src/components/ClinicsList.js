var React = require('react');

var ClinicsListItem = require('./ClinicsListItem');

import {mapStateToProps} from './mapstatetoprops.js';

var ClinicsList = React.createClass({

    render: function () {

        var clinicsItemsNodes = this.props.clinics.resultSet.map(listItem =>
          <ClinicsListItem  key={listItem.clinic_id}
                            data={listItem}
                            handleEditClinic={this.props.handleEditClinic}/>
        );

        return (
          <ul className="admin-list admin-list--registered-clinics">

            <li className="admin-list__line admin-list__line--labels">

              <div className="admin-list__block">
                <div className="admin-list__title">Nome da clínica</div>
              </div>

              <div className="admin-list__block">
                <div className="admin-list__title">Localidade</div>
              </div>

              <div className="admin-list__block">
                <div className="admin-list__title">Criado</div>
              </div>

                <div className="admin-list__block">
                    <div className="admin-list__title">Last login</div>
                </div>

              <div className="admin-list__block">
                <div className="admin-list__title">Criado por</div>
              </div>

              <div className="admin-list__block status">
                <div className="admin-list__title"></div>
              </div>

              <div className="admin-list__block status">
                <div className="admin-list__title"></div>
              </div>

              <div className="admin-list__block status">
                <div className="admin-list__title"></div>
              </div>

              <div className="admin-list__block status">
                <div className="admin-list__title"></div>
              </div>

              <div className="admin-list__block">
                <div className="admin-list__title"></div>
              </div>
            </li>
            {clinicsItemsNodes}
          </ul>
        )
    }
});

module.exports = ClinicsList;
