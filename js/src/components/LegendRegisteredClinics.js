var React = require('react');

var LegendRegisteredClinics = React.createClass({

    render: function () {
        return (
            <div className="legend">
              <div className="legend-block legend-block-left">
                <span>Legendas:</span>
              </div>

              <div className="legend-block">
                <ul className="legend-list">

                  <li className="legend-list__item">
                    <img src="../images/icon-status-inactive.svg" width="16" height="16"/>
                    <span>Inativo por mais de 10 dias</span>
                  </li>

                  <li className="legend-list__item">
                    <img src="../images/icon-status-registered.svg" width="16" height="16"/>
                    <span>Registado mas nunca entrou</span>
                  </li>

                  <li className="legend-list__item">
                    <img src="../images/icon-status-visited.svg" width="16" height="16"/>
                    <span>Entrou e visitou o perfil</span>
                  </li>

                  <li className="legend-list__item">
                    <img src="../images/icon-status-completed.svg" width="16" height="16"/>
                    <span>Completou todos os campos</span>
                  </li>

                  <li className="legend-list__item">
                    <i className="fa fa-eur icon-paid" aria-hidden="true"></i>
                    <span>Cliente com pacote pago</span>
                  </li>

                  <li className="legend-list__item">
                    <i className="fa fa-check icon-in-search" aria-hidden="true"></i>
                    <span>Visível na pesquisa</span>
                  </li>

                  <li className="legend-list__item">
                    <i className="fa fa-close icon-not-in-search" aria-hidden="true"></i>
                    <span>Oculto da pesquisa</span>
                  </li>

                  <li className="legend-list__item">
                    <i className="fa fa-pencil icon-edit" aria-hidden="true"></i>
                    <span>Editar</span>
                  </li>

                </ul>
              </div>
            </div>
        )
    }
});

module.exports = LegendRegisteredClinics;
