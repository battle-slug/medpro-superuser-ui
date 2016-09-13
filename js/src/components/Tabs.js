var React = require('react');

var Tabs = React.createClass({

    render: function () {
        return (
            <header className="page-header">
              <nav className="header-nav">
                <ul className="header-nav-list">

                  <li className="active">
                    <a className="header-nav-list__item" href="#"><span>Clínicas</span></a>
                  </li>

                  <li>
                    <a className="header-nav-list__item" href="#"><span>Médicos</span></a>
                  </li>

                </ul>

                <a href="/logout" className="header-nav__sign-out" title="Log out">
                  <i className="fa fa-sign-out" aria-hidden="true"></i>
                </a>

              </nav>
            </header>
        )
    }
});

module.exports = Tabs;
