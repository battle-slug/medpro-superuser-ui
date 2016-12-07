var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');
var moment = require('moment');
require('moment/locale/pt');

import {PIC_PATH} from './env_variables.js'

import {setClinicsList} from './actions.js'

import {hideMessage, showMessage, loadDataFromServerAndPutToStore, loadDataFromServerAndReturn, showSpinner, hideSpinner} from './utils.js';

var ClinicsAddEditForm = React.createClass({

    getInitialState: function () {
        return {
            clinic: {
                clinic: {
                    accountType: {}, 'regions': {}, state: {}, insuranceCompanies: [],
                    specialities: []
                }, user: {}
            }, wrongFields: {}, insuranceCompanies: this.props.insuranceCompaniesOptions,
            specialities: this.props.specialitiesOptions
        }
    },

    //shouldComponentUpdate: function (nextProps, nextState) {
    //
    //},

    componentDidMount: function () {

        // If passed data is existing appointment, get its full details.
        if (this.props.id != undefined) {
            this.getClinicInfo(this.props.id, this.prepareSelects);
            document.getElementById('confirm-button').addEventListener("click",
                this.handleDelete.bind(this, this.props.id));
        }

    },

    handleDelete: function (id) {
        showSpinner();
        var tokenValue = $("meta[name='_csrf']").attr("content");
        $.ajax({
            url: "/api/superuser/deleteClinic?id=" + id, dataType: 'json', headers: {
                'Accept': 'application/json', 'X-CSRF-TOKEN': tokenValue
            }, type: 'DELETE', cache: false, success: function (data) {
                hideSpinner();
                this.props.handleAddEdit();
                hideMessage('confirm');
                this.removeFromClinicsList(id);
            }.bind(this), error: function (xhr, status, err) {
                hideSpinner();
                hideMessage('confirm');
                showMessage('fail', 'Failed to delete the clinic', 'Try again later');
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    removeFromClinicsList: function (id) {
        var tempClinics = JSON.parse(JSON.stringify(this.props.clinics));
        for (var i = 0; i < tempClinics.resultSet.length; i++) {
            if (tempClinics.resultSet[i].clinic_id == id) {
                tempClinics.resultSet.splice(i, 1);
                break;
            }
        }
        this.props.dispatch(setClinicsList(tempClinics));

    },

    renderSelectedOptions: function (mode, options) {
        if (options === undefined || options === null) {
            return;
        }
        var deleteSelectedSpec = this.deleteSelectedOption;
        var nodes = options.map(function (option) {
            var id = mode === "specialities" ? option.speciality_id : option.id;
            var name = mode === "specialities" ? option.specName : option.name;
            return (<div className="chosen-specs__item" key={id}>
                <span>{name}</span>
                <span className="Select-clear-zone"
                      onClick={deleteSelectedSpec.bind(null, id, mode)}></span>
            </div>);
        });
        return <div className="chosen-specs">{nodes.length === 0 ? 'no options chosen' :
            nodes}</div>;
    },

    onFileChange: function (e) {
        if (e.target.files[0].size > 200000) {
            this.setState({
                logoName: "Sorry, file size should not exceed 200 kb"
            })
        }
        else {
            this.setState({
                logoName: e.target.files[0].name
            });
            this.getBase64Image(e.target.files[0], this.setStateCallback);
        }
    },

    setStateCallback: function(object) {
        this.setState({imageBase64: object});
    },

    validatePassword: function (value) {
        var errors = [];

        if (value.length < 8) {
            errors.push("Your password must be at least 8 characters")
        }
        if (value.search(/[a-z]/i) < 0) {
            errors.push("Your password must contain at least one letter.")
        }
        if (value.search(/[0-9]/) < 0) {
            errors.push("Your password must contain at least one digit.")
        }
        if (errors.length > 0) {
            return false;
        }
        return true;
    },

    dispatchFields: function (fieldName, wrong, value, type) {

        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        var tempClinicFields = (JSON.parse(JSON.stringify(this.state.clinic)));
        if (fieldName === 'state') {
            tempClinicFields.clinic.state.type = value;
        }
        else {
            tempWrongFields[fieldName] = wrong;
            tempClinicFields[type][fieldName] = value;
        }
        console.log('dispatchFields', tempClinicFields);
        this.setState({
            wrongFields: tempWrongFields, clinic: tempClinicFields
        })
    },

    addFieldToInfo(fieldName, type, event) {
        if (fieldName == 'stateACTIVE' || fieldName == 'stateNotActive') {
            var value = event.target.checked;
        }
        else {

            var value = event.target.value;
        }

        switch (fieldName) {

            case 'schedule':
                if (value.length < 5) {
                    this.dispatchFields(fieldName, true, value, type)
                }
                else {
                    this.dispatchFields(fieldName, false, value, type)
                }
                break;

            case 'address':
                if (value.length < 1) {
                    this.dispatchFields(fieldName, true, value, type)
                }
                else {
                    this.dispatchFields(fieldName, false, value, type)
                }
                break;

            case 'commercial_name':

                if (value.length < 1) {
                    this.dispatchFields(fieldName, true, value, type)
                }
                else {
                    this.dispatchFields(fieldName, false, value, type)
                }
                break;

            case 'nif':

                if (!/^[0-9]{9,9}$/.test(value)) {
                    this.dispatchFields(fieldName, true, value, type)
                }
                else {
                    this.dispatchFields(fieldName, false, value, type)
                }
                break;

            case 'phone':

                if (!/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(value)) {
                    this.dispatchFields(fieldName, true, value, type)
                }
                else {
                    this.dispatchFields(fieldName, false, value, type)
                }
                break;

            case 'stateACTIVE':
                this.dispatchFields('state', false, 'ACTIVE', type);
                console.log('stateACTIVE');
                break;

            case 'stateNotActive':
                this.dispatchFields('state', false, 'inactive', type);
                console.log('stateNotActive');
                break;

            case 'email':

                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    this.dispatchFields(fieldName, true, value, type)
                }
                else {
                    this.dispatchFields(fieldName, false, value, type)
                }
                break;
            case 'emailRepeat':

                if (value != this.props.UserInfo.email) {
                    this.dispatchFields(fieldName, true, value, type)
                }
                else {
                    this.dispatchFields(fieldName, false, value, type)
                }
                break;

            case 'currentPassword':
                this.dispatchFields(fieldName, false, value, type);
                break;
            case 'passwordNew':

                if (value != undefined && value.length > 0 && !this.validatePassword(value)) {
                    this.dispatchFields(fieldName, true, value, type)
                }
                else {
                    this.dispatchFields(fieldName, false, value, type)
                }
                break;
            case 'passwordNewRepeat':

                if (value != this.props.UserInfo.passwordNew) {
                    this.dispatchFields(fieldName, true, value, type)
                }
                else {
                    this.dispatchFields(fieldName, false, value, type)
                }
                break;
            default:
                this.dispatchFields(fieldName, false, value, type)
                break;
        }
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
            tempWrongFields[mode] = true;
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
                tempOptions.push({value: allOptions[i].value, label: allOptions[i].label});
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

            tempWrongFields[fieldName] = false;
            tempClinic.clinic[fieldName].push(newOption);

            var tempOptions = this.deleteFromArrayById((JSON.parse(JSON.stringify(this.state[fieldName]))),
                newValue, 'options');
            this.setState({
                clinic: tempClinic, wrongFields: tempWrongFields, [fieldName]: tempOptions
            });

        }
    },

    sendPassword: function () {
        event.preventDefault();
        showSpinner();
        var tokenValue = $("meta[name='_csrf']").attr("content");
        $.ajax({
            url: "/api/sendMailWithPassword?clinicId=" + this.state.clinic.clinic.clinic_id
            + "&email=" + this.state.clinic.user.email, dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST', data: JSON.stringify({}), cache: false, success: function (data) {

                hideSpinner();
                showMessage('success', 'Success', 'Email with new password sent successfully');
            }.bind(this), error: function (xhr, status, err) {
                console.log("Error", xhr, status, err);
                hideSpinner();
                showMessage('fail', 'Error', 'Error sending email, please try again');
            }.bind(this)
        });
    },

    updateAccountType: function (newValue) {
        var tempClinic = (JSON.parse(JSON.stringify(this.state.clinic)));
        tempClinic.clinic.accountType.id = newValue;
        this.setState({
            clinic: tempClinic
        });
    },

    saveAccountType: function () {
        event.preventDefault();
        if (this.state.clinic.clinic.clinic_id == undefined) {
            showMessage('fail', 'Save clinic first', 'Really.');
            return;
        }
        showSpinner();
        var tokenValue = $("meta[name='_csrf']").attr("content");
        $.ajax({
            url: "/api/superuser/setPackage?clinicId=" + this.state.clinic.clinic.clinic_id
            + "&accountTypeId=" + this.state.clinic.clinic.accountType.id + "&validity="
            + this.state.clinic.clinic.paidTill, dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST', data: JSON.stringify({}), cache: false, success: function (data) {
                this.updateClinicListAfterAddingNew(data);
                hideSpinner();
                showMessage('success', 'Success', 'Package changed successfully');
            }.bind(this), error: function (xhr, status, err) {
                console.log("Error", xhr, status, err);
                hideSpinner();
                showMessage('fail', 'Error', 'Error changing package, please try again');
            }.bind(this)
        });

    },

    getClinicInfo: function (id, callback) {
        showSpinner();

        $.ajax({
            url: "/api/getClinic?id=" + id, dataType: 'json', cache: false,
            success: function (data) {
                data.clinic.paidTill = moment.utc(data.clinic.paidTill).format("MM/DD/YYYY");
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

    handleValidityDateChange (date) {
        var tempClinic = (JSON.parse(JSON.stringify(this.state.clinic)));
        tempClinic.clinic.paidTill = moment.utc(date).format("MM/DD/YYYY");
        this.setState({
            clinic: tempClinic
        })
    },

    isValidityDateValid: function (current) {
        var yesterday = Datetime.moment().subtract(1, 'day');
        return current.isAfter(yesterday);
    },

    checkBeforeSave: function () {
        for (var key in this.state.wrongFields) {
            if (this.state.wrongFields[key]) {
                console.log('Found wrong field', key);
                return false;
            }
        }
        return true;
    },

    updateClinicListAfterAddingNew: function (data) {
        var tempClinics = JSON.parse(JSON.stringify(this.props.clinics));
        var clinicExistsInTheArray = false;
        for (var i = 0; i < tempClinics.resultSet.length; i++) {
            if (tempClinics.resultSet[i].clinic_id == data.clinic_id) {
                tempClinics.resultSet[i] = data;
                clinicExistsInTheArray = true;
                break;
            }
        }
        if (!clinicExistsInTheArray) {
            tempClinics.resultSet.unshift(data);
        }
        this.props.dispatch(setClinicsList(tempClinics));
    },

    //getBase64Image: function (imgElem) {
    //    var canvas = document.createElement("canvas");
    //    canvas.width = imgElem.clientWidth;
    //    canvas.height = imgElem.clientHeight;
    //    var ctx = canvas.getContext("2d");
    //    ctx.drawImage(imgElem, 0, 0);
    //    var dataURL = canvas.toDataURL("image/png");
    //    //return dataURL.replace(/^data:image\/(png|jpg);base64,/, "");
    //    return dataURL;
    //},

    getBase64Image: function (imgElem, callback) {
        var reader = new FileReader();
        reader.addEventListener("load", function () {
            callback(reader.result);
        }, false);
        reader.readAsDataURL(imgElem);
    },

    prepareForSaving: function (data) {
        console.log('prepareForSaving', data);
        data.clinic.paidTill = moment.utc(data.clinic.paidTill, "MM/DD/YYYY").toDate();

        data.clinic.imageBase64 = this.state.imageBase64;
        console.log("Now it's in clinic", data.clinic.imageBase64);
        return data;
    },

    saveClinic: function (event) {
        event.preventDefault();
        if (!this.checkBeforeSave()) {
            showMessage('fail', 'Error', 'Please check entered data');
            this.setState({
                saveError: true, justSaved: true, saveMessages: ["Error, please check entered data"]
            });
            return;
        }

        showSpinner();
        var tokenValue = $("meta[name='_csrf']").attr("content");

        $.ajax({
            url: "/api/saveClinic", dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST', data: JSON.stringify(this.prepareForSaving(this.state.clinic)),
            cache: false, success: function (data) {
                //this.setState({
                //    clinic: {
                //        clinic: {
                //            accountType: {}, 'regions': {}, state: {}
                //        }, user: {}
                //    }, wrongFields: {}
                //});
                this.updateClinicListAfterAddingNew(data);
                hideSpinner();
                showMessage('success', 'Success', 'Clinic saved successfully');
            }.bind(this), error: function (xhr, status, err) {
                console.log("Error", xhr, status, err);
                hideSpinner();
                showMessage('fail', 'Error', 'Error saving clinic, please try again');
            }.bind(this)
        });
    },

    updateRegion: function (value) {
        var tempClinic = JSON.parse(JSON.stringify(this.state.clinic));
        for (var i = 0; i < this.props.regionsOptions.length; i++) {
            if (this.props.regionsOptions[i].value === value) {
                var regName = this.props.regionsOptions[i].label;
                tempClinic.clinic.regions = {region_id: value, regName: regName};
                this.setState({clinic: tempClinic});
                break;
            }
        }
    },

    render: function () {

        return (
            <form className="form form--modal">
                <h2 className="form__title">Registar/editar clínica</h2>

                <a className="cancel" onClick={this.props.handleAddEdit}>
                    <i className="fa fa-close" aria-hidden="true"></i>
                    <span>Fechar forma. All unsaved changes will be lost.</span>
                </a>

                <fieldset>
                    <legend className="form__header">
                        <span>Informação da clínica</span>
                        <a className="edit edit--cancel"
                           onClick={showMessage.bind(null, 'confirm', 'Delete this clinic?', 'Are you sure?')}><i
                            className="fa fa-trash" aria-hidden="true"></i>Delete
                            clinic</a>
                    </legend>

                    <div
                        className={this.state.wrongFields.commercial_name?"form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
                        <label htmlFor="1">Escreve o nome</label>
                        <input type="text" id="1" placeholder="Nome"
                               value={this.state.clinic.clinic.commercial_name}
                               onChange={this.addFieldToInfo.bind(this, 'commercial_name', 'clinic')}/>
                    </div>

                    <div
                        className={this.state.wrongFields.address?"form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
                        <label htmlFor="2">Endereço</label>
                        <input type="text" id="2" placeholder="Escreve a morada"
                               value={this.state.clinic.clinic.address}
                               onChange={this.addFieldToInfo.bind(this, 'address', 'clinic')}/>
                    </div>

                    <div
                        className={this.state.wrongFields.nif?"form__item invalid-input":"form__item"}>
                        <label htmlFor="4">NIF</label>
                        <input type="text" id="4" placeholder="Escreve o NIF"
                               value={this.state.clinic.clinic.nif}
                               onChange={this.addFieldToInfo.bind(this, 'nif', 'clinic')}/>
                    </div>

                    <div
                        className={this.state.wrongFields.phone?"form__item invalid-input":"form__item"}>
                        <label htmlFor="3">Telefone</label>
                        <input type="text" id="3" placeholder="Escreve o telefone"
                               value={this.state.clinic.clinic.phone}
                               onChange={this.addFieldToInfo.bind(this, 'phone', 'clinic')}/>
                        <a className="add-new-line">Adicionar</a>
                    </div>

                    <div
                        className={this.state.wrongFields.email?"form__item invalid-input":"form__item"}>
                        <label htmlFor="5">Contacto email</label>
                        <input type="text" id="5" placeholder="Escreve o email principal"
                               value={this.state.clinic.clinic.email}
                               onChange={this.addFieldToInfo.bind(this, 'email', 'clinic')}/>
                        <a className="add-new-line">Adicionar</a>
                    </div>

                    <div className="form__item form__item--image">
                        <label>Logotipo</label>
                        {this.state.clinic.clinic.image?<img src={PIC_PATH+this.state.clinic.clinic.image} alt="Imagem" width="70" height="70"/>:<span className="no-image">
                          <i className="fa fa-camera" aria-hidden="true"></i>
                        </span>}

                        <div className="upload-image">
                            <input type="file" id="6" accept="image/gif, image/jpeg, image/png"
                                   onChange={this.onFileChange}/>
                            <label htmlFor="6">
                                <i className="fa fa-pencil"
                                   aria-hidden="true"></i>{this.state.logoName == undefined ?
                                'Escoger imagem' : this.state.logoName}</label>
                            <span className="upload-image__file-name invisible"><i
                                className="fa fa-picture-o"
                                aria-hidden="true"></i>IMG_Tiago_Pereira_photo.jpeg</span>
                        </div>
                    </div>

                    <div className="form__item">
                        <label>Region</label>
                        <Select ref="stateSelect"
                                value={this.state.clinic.clinic.regions.region_id}
                                options={this.props.regionsOptions}
                                onChange={this.updateRegion}
                                searchable={true}
                                clearable={false}
                                placeholder="enter region"/>
                    </div>

                    <div className={this.state.clinic.clinic.specialities === undefined
                        || this.state.clinic.clinic.specialities === null
                        || this.state.clinic.clinic.specialities.length === 0?"form__item invalid-input":"form__item"}>
                        <label>Especialidades</label>

                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.state.specialities}
                                onChange={this.updateSelectedValues.bind(this, "specialities")}
                                searchable={true}
                                placeholder="enter speciality"/>

                        {this.renderSelectedOptions("specialities",
                            this.state.clinic.clinic.specialities)}
                    </div>

                    <div className={this.state.clinic.clinic.insuranceCompanies === undefined
                        || this.state.clinic.clinic.insuranceCompanies === null
                        || this.state.clinic.clinic.insuranceCompanies.length === 0?"form__item invalid-input":"form__item"}>
                        <label>Seguro</label>

                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.state.insuranceCompanies}
                                onChange={this.updateSelectedValues.bind(this, "insuranceCompanies")}
                                searchable={true}
                                placeholder="enter insurance company"/>


                        {this.renderSelectedOptions("insuranceCompanies",
                            this.state.clinic.clinic.insuranceCompanies)}

                    </div>

                    <div
                        className={this.state.wrongFields.description?"form__item invalid-input":"form__item"}>
                        <label htmlFor="7">Informação</label>
                        <textarea id="7" value={this.state.clinic.clinic.description}
                                  onChange={this.addFieldToInfo.bind(this, 'description', 'clinic')}/>
                    </div>

                    <div
                        className={this.state.wrongFields.schedule?"form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
                        <label htmlFor="8">Hórario</label>
                        <input type="text" id="8" placeholder="Escreve o hórario da clinica"
                               value={this.state.clinic.clinic.schedule}
                               onChange={this.addFieldToInfo.bind(this, 'schedule', 'clinic')}/>
                    </div>
                    <div className="form__item">
                        <label>Estado</label>

                        <div className="form__options form__options--radio">
                            <div className="form__item">
                                <input type="radio" id="radio1" name="superuser-form-radio"
                                       checked={this.state.clinic.clinic.state.type !='ACTIVE'}
                                       onChange={this.addFieldToInfo.bind(this, 'stateNotActive', 'clinic')}/>
                                <label htmlFor="radio1">Inactiva</label>
                            </div>
                            <div className="form__item">
                                <input type="radio" id="radio2" name="superuser-form-radio"
                                       checked={this.state.clinic.clinic.state.type ==='ACTIVE'}
                                       onChange={this.addFieldToInfo.bind(this, 'stateACTIVE', 'clinic')}/>
                                <label htmlFor="radio2">Ativa</label>
                            </div>
                        </div>
                    </div>


                </fieldset>

                <fieldset>
                    <legend className="form__header">Repor palavra passe</legend>

                    <div className="form__item">
                        <label htmlFor="9">
                            <span>Email</span>
                            <a className="tip" tabIndex="0">
                                <i className="fa fa-question-circle" aria-hidden="true"></i>
                                <span className="tip__text">Write your tip here</span>
                            </a>
                        </label>
                        <input type="text" id="9" placeholder="Do something"
                               value={this.state.clinic.user.email}
                               onChange={this.addFieldToInfo.bind(this, 'email', 'user')}/>
                        <button type="button" className="btn btn--right"
                                onClick={this.sendPassword}>
                            <span>Repor palavra-passe</span>
                        </button>
                    </div>

                    <div className="form__item">
                        <label></label>

                        <p className="warning-text">
                            <i className="fa fa-exclamation-triangle" aria-hidden="true"></i>
                            <span>Entered email will be associated with this clinic as user login
                            Será enviado uma nova palavra-passe para
                            o email indicado em cima.</span>
                        </p>
                    </div>

                    <button type="button" className="btn form__btn"
                            onClick={this.saveClinic}>
                        <span>Guardar</span>
                    </button>
                </fieldset>

                <fieldset>
                    <legend className="form__header">Account payment information
                    </legend>
                    <div className="form__item">
                        <label>Pacote</label>
                        <Select ref="stateSelect"
                                value={this.state.clinic.clinic.accountType.id}
                                options={this.props.accountTypesOptions}
                                onChange={this.updateAccountType}
                                searchable={true}
                                clearable={false}
                                placeholder="select account Type"/>
                    </div>

                    <div className="form__item">
                        <label>Validade do pacote</label>
                        <Datetime onChange={this.handleValidityDateChange}
                                  isValidDate={this.isValidityDateValid}
                                  timeFormat={false}
                                  dateFormat={"MM/DD/YYYY"}
                                  value={this.state.clinic.clinic.paidTill}
                                  locale="pt-pt"
                                  input={true}
                                  closeOnSelect={true}/>
                    </div>

                    <button type="button" className="btn form__btn"
                            onClick={this.saveAccountType}>
                        <span>Guardar pacote</span>
                    </button>
                </fieldset>
            </form>
        )
    }
});

module.exports = ClinicsAddEditForm;
