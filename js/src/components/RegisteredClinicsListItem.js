var React = require('react');

var RegisteredClinicsListItem = React.createClass({

    render: function () {
        return (
          <li className="admin-list-line">

            <div className="admin-list-block">
              <div className="admin-list__item">Cardiobraga Cardiobraga Cardiobraga Cardiobraga</div>
            </div>

            <div className="admin-list-block">
              <div className="admin-list__item">Braga</div>
            </div>

            <div className="admin-list-block">
              <div className="admin-list__item">24/08/16</div>
            </div>

            <div className="admin-list-block">
              <div className="admin-list__item">3</div>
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
              <a>
                <i className="fa fa-pencil icon-edit" aria-hidden="true"></i>
              </a>
            </div>
          </li>
        )
    }
});

module.exports = RegisteredClinicsListItem;
