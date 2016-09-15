var React = require('react');

var ClinicsListItem = require('./ClinicsListItem');
// var mapStateToProps = require('./mapstatetoprops');
import {mapStateToProps} from './mapstatetoprops.js';

var ClinicsList = React.createClass({

    render: function () {

        var clinicsItemsNodes = this.props.clinics.resultList.map(listItem =>
            // you need to declare which property will be the unique key of the component
            // please read some tutorial again
          <ClinicsListItem data={listItem}/>
        );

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
            {clinicsItemsNodes}
          </ul>
        )
    }
});

module.exports = ClinicsList;
