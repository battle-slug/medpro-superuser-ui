var React = require('react');
var moment = require('moment');

import {setClinicsList, setOptionsInsuranceCompanies, setSpecialities, setOptionsRegions, setOptionsAccountTypes} from './actions.js'

export function formUrl(pathname, parameters) {
    console.log('FormUrl parameters are ', parameters);
    var url = pathname;
    for (var i = 0; i < parameters.length; i++) {
        if (parameters[i].value == null || parameters[i].value == undefined || parameters[i].value == '' || parameters[i].value == 'all') {
            continue;
        }
        else {
            url = url.indexOf('?') > 0 ? url.concat('&', parameters[i].name, '=', parameters[i].value) : url.concat('?', parameters[i].name, '=', parameters[i].value)
        }
    }
    console.log('FormUrl final url is ', url);
    return url
}

export function setValueToState(name, value) {
    this.setState({
        [name]: value
    })
}

export function renderOption(option) {
    return <span>{option.label} </span>;
}

export function renderValue(option) {
    return <span>{option.label}</span>;
}

export function loadDataFromServerAndPutToStore(url, callback1, callback2) {
    showSpinner();
    $.ajax({
        url: url,
        dataType: 'json',
        cache: false,
        success: function (data) {
            callback1(callback2(data));
            hideSpinner();
        }.bind(this),
        error: function (xhr, status, err) {
            console.error(url, status, err.toString());
            hideSpinner();
            switch (err.toString) {
                case 'Forbidden':
                    showMessage('fail', "Erro ao obter dados do servidor", ["Faça o login primeiro"]);
                    break;
                default:
                    showMessage('fail', "Erro ao obter dados do servidor", ["Por favor, recarregue a página e tente denovo"]);
            }
        }.bind(this)
    });
}

export function loadDataFromServerAndReturn(url) {
    showSpinner();
    $.ajax({
        url: url,
        dataType: 'json',
        cache: false,
        success: function (data) {
            hideSpinner();
            return(data);
        }.bind(this),
        error: function (xhr, status, err) {
            console.error(url, status, err.toString());
            hideSpinner();
            switch (err.toString) {
                case 'Forbidden':
                    showMessage('fail', "Faça o login primeiro");
                    break;
                default:
                    showMessage('fail', "Erro ao obter dados do servidor", "Por favor, recarregue a página e tente denovo.");
            }
        }.bind(this)
    });
}

export function showMessage(name, header, text) {
    var headerNode = document.getElementById(name + "-header");
    while (headerNode.firstChild) {
        headerNode.removeChild(headerNode.firstChild);
    }
    headerNode.appendChild(document.createTextNode(header));
    var textNode = document.getElementById(name + "-text");
    while (textNode.firstChild) {
        textNode.removeChild(textNode.firstChild);
    }
    if (typeof text !== 'string') {
        for (var i = 0; i < text.length; i++) {
            textNode.appendChild(document.createTextNode(text[i]));
            textNode.appendChild(document.createElement('BR'));
        }
    }
    else {
        textNode.appendChild(document.createTextNode(text[i]));
    }


    var alertElement = document.getElementById(name+"-alert");
    alertElement.classList.remove("invisible");
}

export function hideMessage(name) {
    var headerNode = document.getElementById(name+"-header");
    while (headerNode.firstChild) {
        headerNode.removeChild(headerNode.firstChild);
    }
    var textNode = document.getElementById(name+"-text");
    while (textNode.firstChild) {
        textNode.removeChild(textNode.firstChild);
    }
    var el = document.getElementById(name+"-alert");
    el.classList.add("invisible");
}

export function getAsyncSearchResults (url, fieldName, input, callback) {
    console.log("getSearchResults", url, fieldName, input);
    var result = {
        complete: false
    };
    if (typeof(input) === 'string' && input.replace(/^\s+|\s+$/g, '').length != 0) {
        input = input.toLowerCase();
        $.ajax({
            url: url + input,
            dataType: 'json',
            cache: false,
            success: function (data) {
                result.options = data;
                //this.setState({[fieldName]: result});
                callback(null, result);
            }.bind(this),
            error: function (xhr, status, err) {
                callback(err);
            }.bind(this)
        });
    }
    result.options = [];
    callback(null, result);
}

export function findNameById(fielName, id) {
    var options = this.state[fielName].options;
    for (var i = 0; i < options.length; i++) {
        if (options[i].value == id) {
            return options[i].label;
            break;
        }
    }
}

export function showSpinner() {
    var el = document.getElementById("spinner");
    el.classList.remove("invisible");
}

export function hideSpinner() {
    var el = document.getElementById("spinner");
    el.classList.add("invisible");
}

export function fetch(store, location) {
    var url = "/api" + location.pathname + location.search;
    if (location.pathname.indexOf("clinics") > -1) {
        loadDataFromServerAndPutToStore(url, store.dispatch, setClinicsList);
    }

}
