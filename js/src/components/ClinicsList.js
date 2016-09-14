var React = require('react');

var ClinicsListItem = require('./ClinicsListItem.js');

var ClinicsList = React.createClass({

    render: function () {
        return (
          <ul className="admin-list admin-list--registered-clinics">

            <li className="admin-list-line admin-list-line--labels">

              <div className="admin-list-block">
                <div className="admin-list__title">Nome da clínica</div>
              </div>

              <div className="admin-list-block">
                <div className="admin-list__title">Localidade</div>
              </div>

              <div className="admin-list-block">
                <div className="admin-list__title">Criado</div>
              </div>

              <div className="admin-list-block">
                <div className="admin-list__title">Médicos</div>
              </div>

              <div className="admin-list-block status">
                <div className="admin-list__title"></div>
              </div>

              <div className="admin-list-block status">
                <div className="admin-list__title"></div>
              </div>

              <div className="admin-list-block status">
                <div className="admin-list__title"></div>
              </div>

              <div className="admin-list-block">
                <div className="admin-list__title"></div>
              </div>

              <div className="admin-list-block">
                <div className="admin-list__title"></div>
              </div>
            </li>
            <ClinicsListItem/>
          </ul>
        )
    }
});

module.exports = ClinicsList;
