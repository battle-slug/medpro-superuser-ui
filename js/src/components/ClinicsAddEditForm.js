var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');

import {hideMessage, showMessage, loadDataFromServerAndPutToStore, loadDataFromServerAndReturn, showSpinner, hideSpinner} from './utils.js';

var ClinicsAddEditForm = React.createClass({

    getInitialState: function () {
        return {
            clinic: {
                clinic: {
                    accountType: {},
                    'regions': {}
                }, user: {}},
            wrongFields: {}
        }
    },

    componentDidMount: function () {

        // If passed data is existing appointment, get its full details.
        if (this.props.id != undefined) {
            this.getClinicInfo(this.props.id, this.prepareSelects);
            //document.getElementById('confirm-button').addEventListener("click",
            //    this.handleDelete.bind(this, this.props.id));
        }

    },

    renderSelectedOptions: function (mode, options) {
        if (options === undefined || options === null) {
            return;
        }
        var deleteSelectedSpec = this.deleteSelectedOption;
        var specNodes = options.map(function (option) {
            var id = mode === "specialities" ? option.speciality_id : option.id;
            var name = mode === "specialities" ? option.specName : option.name;
            return (<div className="chosen-specs__item" key={id}>
                <span>{name}</span>
                <span className="Select-clear-zone"
                      onClick={deleteSelectedSpec.bind(null, id, mode)}></span>
            </div>);
        });
        return <div className="chosen-specs">{specNodes}</div>;
    },

    prepareSelects: function () {
        var tempInsurance = JSON.parse(JSON.stringify(this.props.insuranceCompaniesOptions));
        for (var i = tempInsurance.length - 1; i > -1; i--) {
            for (var j = 0; j < this.state.clinic.clinic.insuranceCompanies.length; j++) {
                if (tempInsurance[i].value == this.state.clinic.clinic.insuranceCompanies[j].id) {
                    tempInsurance.splice(i, 1);
                    break;
                }
            }
        }
        var tempSpecialities = JSON.parse(JSON.stringify(this.props.specialitiesOptions));
        for (var i = tempSpecialities.length - 1; i > -1; i--) {
            for (var j = 0; j < this.state.clinic.clinic.specialities.length; j++) {
                if (tempSpecialities[i].value
                    == this.state.clinic.clinic.specialities[j].speciality_id) {
                    tempSpecialities.splice(i, 1);
                    break;
                }
            }
        }
        this.setState({
            insuranceCompanies: tempInsurance, specialities: tempSpecialities
        });
    },

    getOptionName: function (id, mode) {
        for (var i = 0; i < this.state[mode].length; i++) {
            if (this.state[mode][i].value === id) {
                return this.state[mode][i].label;
            }
        }
    },

    deleteSelectedOption: function (id, mode) {
        var tempClinic = (JSON.parse(JSON.stringify(this.state.clinic)));
        var toDelete = JSON.parse(JSON.stringify(this.state.clinic.clinic[mode]));

        var selectedOptions = this.deleteFromArrayById(toDelete, id, mode);

        tempClinic.clinic[mode] = selectedOptions;
        this.setState({
            clinic: tempClinic
        });
        if (selectedOptions.length === 0) {
            var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
            tempWrongFields[mode + "Wrong"] = true;
            this.setState({
                wrongFields: tempWrongFields
            });
        }
        this.addDeletedOptionToSelect(id, mode);

    },

    addDeletedOptionToSelect: function (id, mode) {
        var tempOptions = JSON.parse(JSON.stringify(this.state[mode]));
        var allOptions = this.props[mode + 'Options'];
        for (var i = 0; i < allOptions.length; i++) {
            if (id == allOptions[i].value) {
                tempOptions.push({value: allOptions[i].value, label: allOptions[i].label})
                break;
            }
        }
        tempOptions = tempOptions.sort(function (a, b) {
            var keyA = a.label, keyB = b.label;
            return keyA.localeCompare(keyB);
        });
        this.setState({[mode]: tempOptions});
    },

    deleteFromArrayById: function (array, id, mode) {

        var fieldName = mode === "specialities" ? "speciality_id" :
            mode === 'options' ? 'value' : "id";
        var i = 0;
        while (i < array.length) {
            console.log('deleteFromArrayById', array[i][fieldName]);
            if (array[i][fieldName] == id) {
                console.log('found to delete ', id);
                array.splice(i, 1);
                break
            }
            i++
        }
        return array;
    },

    valueExists (array, id, mode) {

        var fieldName = mode === "specialities" ? "speciality_id" : "id";
        for (var i = 0; i < array.length; i++) {
            if (array[i][fieldName] == id) {
                return true
            }
        }
        return false
    },

    updateSelectedValues: function (fieldName, newValue) {
        var tempValue = newValue == "" ? 'all' : newValue;
        if (tempValue === 'all' || this.valueExists(this.state.clinic.clinic[fieldName], tempValue,
                fieldName)) {
            this.setState(this.state);
        }
        else {
            var optionName = this.getOptionName(tempValue, fieldName);
            var newOption = fieldName === "specialities" ? {
                speciality_id: tempValue, specName: optionName
            } : {id: tempValue, name: optionName};

            var tempClinic = (JSON.parse(JSON.stringify(this.state.clinic)));
            var tempWrongFields = (JSON.parse(JSON.stringify(this.state.wrongFields)));

            tempWrongFields[fieldName + "Wrong"] = false;
            tempClinic.clinic[fieldName].push(newOption);

            var tempOptions = this.deleteFromArrayById((JSON.parse(JSON.stringify(this.state[fieldName]))),
                newValue, 'options');
            this.setState({
                clinic: tempClinic, wrongFields: tempWrongFields, [fieldName]: tempOptions
            });

        }
    },

    updateAccountType: function (newValue) {
        var tempClinic = (JSON.parse(JSON.stringify(this.state.clinic)));
        tempClinic.clinic.accountType.id = newValue;
        this.setState({
            clinic: tempClinic
        });
    },

    getClinicInfo: function (id, callback) {
        showSpinner();

        $.ajax({
            url: "/api/getClinic?id=" + id, dataType: 'json', cache: false,
            success: function (data) {
                this.setState({
                    clinic: data
                });
                this.forceUpdate();
                hideSpinner();
                callback()
            }.bind(this), error: function (xhr, status, err) {
                hideSpinner();

                console.error(this.props.url, status, err.toString());
                switch (err.toString) {
                    case 'Forbidden':
                        showMessage('fail', "Please login first");
                        break;
                    default:
                        showMessage('fail', "Error getting clinic details");
                }
            }.bind(this)
        });
    },

    render: function () {
        var redText = {
            color: 'red'
        };
console.log('render', this.props);
        return (
            <form className="modal-form">
                <h2 className="form__title">Registar/editar clínica</h2>

                <a className="cancel" onClick={this.props.handleAddEdit}>
                    <i className="fa fa-close" aria-hidden="true"></i>
                    <span>Fechar forma e acabar mudanças</span>
                </a>

                <fieldset>
                    <legend className="form__header">
                      <span>Informação da clínica</span>
                      <a className="edit"><i className="fa fa-trash" aria-hidden="true"></i>Delete clinic</a>
                    </legend>

                    <div className="modal-form__item full-width">
                        <label htmlFor="1">Escreve o nome</label>
                        <input type="text" id="1" placeholder="Nome"
                               value={this.state.clinic.clinic.commercial_name}/>
                    </div>

                    <div className="modal-form__item full-width">
                        <label htmlFor="2">Endereço</label>
                        <input type="text" id="2" placeholder="Escreve a morada"
                               value={this.state.clinic.clinic.regions.regName}/>
                    </div>

                    <div className="modal-form__item">
                        <label htmlFor="4">NIF</label>
                        <input type="text" id="4" placeholder="Escreve o NIF"
                               value={this.state.clinic.clinic.nif}/>
                    </div>

                    <div className="modal-form__item">
                        <label htmlFor="3">Telefone</label>
                        <input type="text" id="3" placeholder="Escreve o telefone"
                               value={this.state.clinic.clinic.phone}/>
                        <a className="add-new-line">Adicionar</a>
                    </div>

                    <div className="modal-form-list">

                        <div className="modal-form__item modal-form-list__item">
                            <label></label>
                            <span>Telefone number</span>
                            <a href="" className="add-new-line">
                                <i className="fa fa-trash" aria-hidden="true"></i>
                            </a>
                        </div>

                        <div className="modal-form__item modal-form-list__item">
                            <label></label>
                            <span>Telefone number</span>
                            <a href="" className="add-new-line">
                                <i className="fa fa-trash" aria-hidden="true"></i>
                            </a>
                        </div>
                    </div>

                    <div className="modal-form__item">
                        <label htmlFor="5">Contacto email</label>
                        <input type="text" id="5" placeholder="Escreve o email principal"
                               value={this.state.clinic.clinic.email}/>
                        <a className="add-new-line">Adicionar</a>
                    </div>

                    <div className="modal-form-list">

                        <div className="modal-form__item modal-form-list__item">
                            <label></label>
                            <span>Email</span>
                            <a href="" className="add-new-line">
                                <i className="fa fa-trash" aria-hidden="true"></i>
                            </a>
                        </div>

                        <div className="modal-form__item modal-form-list__item">
                            <label></label>
                            <span>Email</span>
                            <a href="" className="add-new-line">
                                <i className="fa fa-trash" aria-hidden="true"></i>
                            </a>
                        </div>
                    </div>

                    <div className="modal-form__item modal-form__image">
                        <label>Logotipo</label>
                        <img src="../images/person/photo1.png" alt="Imagem" width="70" height="70"/>

                        <div className="upload-image">
                            <input type="file" id="6"/>
                            <label htmlFor="6">
                                <i className="fa fa-pencil" aria-hidden="true"></i>Escolher
                                imagem</label>
                            <span className="upload-image__file-name"><i className="fa fa-picture-o"
                                                                         aria-hidden="true"></i>IMG_Tiago_Pereira_photo.jpeg</span>
                        </div>
                    </div>

                    <div className="modal-form__item">
                        <label>Especialidades</label>

                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.state.specialities}
                                onChange={this.updateSelectedValues.bind(this, "specialities")}
                                searchable={true}
                                placeholder="enter speciality"/>

                        {this.state.clinic.clinic.specialities === undefined
                        || this.state.clinic.clinic.specialities === null
                        || this.state.clinic.clinic.specialities.length === 0 ?
                            <div className="chosen-specs" style={redText}>No
                                specialities
                                chosen</div> : this.renderSelectedOptions("specialities",
                            this.state.clinic.clinic.specialities)}
                    </div>

                    <div className="modal-form__item">
                        <label>Seguro</label>

                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.state.insuranceCompanies}
                                onChange={this.updateSelectedValues.bind(this, "insuranceCompanies")}
                                searchable={true}
                                placeholder="enter insurance company"/>


                        {this.state.clinic.clinic.insuranceCompanies === undefined
                        || this.state.clinic.clinic.insuranceCompanies === null
                        || this.state.clinic.clinic.insuranceCompanies.length === 0 ?
                            <div className="chosen-specs" style={redText}>No
                                insurance companies
                                chosen</div> : this.renderSelectedOptions("insuranceCompanies",
                            this.state.clinic.clinic.insuranceCompanies)}

                    </div>

                    <div className="modal-form__item">
                        <label htmlFor="7">Informação</label>
                      <textarea id="7" defaultValue="Ele é especialista no tratamento, diagnóstico de doenças do aparelho geniturinário no homem, do trato urinário em mulheres. Profissionalmente tratar a infertilidade masculina, adenoma de próstata, impotência, disfunção erétil, litíase
                          urinária, e outros. Dr. Pereira cirurgia urológica carrega diferentes graus de complexidade."></textarea>
                    </div>

                    <div className="modal-form__item full-width">
                        <label htmlFor="8">Hórario</label>
                        <input type="text" id="8" placeholder="Escreve o hórario da clinica"/>
                    </div>
                    <div className="modal-form__item">
                        <label>Estado</label>

                        <div className="form-options form-options-radio">
                            <div className="form__item">
                                <input type="radio" id="radio1" name="superuser-form-radio"
                                       defaultChecked/>
                                <label htmlFor="radio1">Inactiva</label>
                            </div>
                            <div className="form__item">
                                <input type="radio" id="radio2" name="superuser-form-radio"/>
                                <label htmlFor="radio2">Ativa</label>
                            </div>
                        </div>
                    </div>

                    <button className="btn form__btn">
                        <span>Guardar</span>
                    </button>
                </fieldset>

                <fieldset>
                    <legend className="form__header">Account payment information
                    </legend>
                    <div className="modal-form__item">
                        <label>Pacote</label>
                        <Select ref="stateSelect"
                                value={this.state.clinic.clinic.accountType.id}
                                options={this.props.accountTypesOptions}
                                onChange={this.updateAccountType}
                                searchable={true}
                                clearable={false}
                                placeholder="select account Type"/>
                    </div>

                    <div className="modal-form__item">
                        <label>Validade do pacote</label>
                        <Datetime/>
                    </div>

                    <button className="btn form__btn">
                        <span>Guardar</span>
                    </button>
                </fieldset>

                <fieldset>
                    <legend className="form__header">Repor palavra passe</legend>

                    <div className="modal-form__item">
                        <label htmlFor="9">
                            <span>Email</span>
                            <a className="tip" tabIndex="0">
                                <i className="fa fa-question-circle" aria-hidden="true"></i>
                                <span className="tip__text">Write your tip here</span>
                            </a>
                        </label>
                        <input type="text" id="9" placeholder="Do something"
                               value={this.state.clinic.user.email}/>
                        <button className="btn btn--right">
                            <span>Repor palavra-passe</span>
                        </button>
                    </div>

                    <div className="modal-form__item">
                        <label></label>

                        <p className="warning-text">
                            <i className="fa fa-exclamation-triangle" aria-hidden="true"></i>
                            Entered email will be associated with this clinic as user login
                            Será enviado uma nova palavra-passe para
                            o email indicado em cima.
                        </p>
                    </div>
                </fieldset>
            </form>
        )
    }
});

module.exports = ClinicsAddEditForm;
