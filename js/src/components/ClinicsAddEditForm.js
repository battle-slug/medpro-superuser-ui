var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');
var moment = require('moment');
var DOMPurify = require('dompurify');
require('moment/locale/pt');
import {USER_PIC_PATH, GOOGLE_MAPS_API_KEY} from './env_variables.js'

import {setClinicsList} from './actions.js'

import {hideMessage, showMessage, loadDataFromServerAndPutToStore, loadDataFromServerAndReturn, showSpinner, hideSpinner} from './utils.js';

import {Constraints} from './validation_constrains.js';

var ClinicsAddEditForm = React.createClass({

    getInitialState: function () {
        return {
            clinic: {
                clinic: {
                    accountType: {}, 'regions': {}, state: {}, insuranceCompanies: [],
                    specialities: []
                }, user: {}
            }, wrongFields: {clinic:{}, user:{}}, insuranceCompanies: this.props.insuranceCompaniesOptions,
            specialities: this.props.specialitiesOptions
        }
    },

    componentDidMount: function () {
        // If passed data is existing appointment, get its full details.
        if (this.props.id != undefined) {
            this.getClinicInfo(this.props.id, this.prepareSelects);
            document.getElementById('confirm-button').addEventListener("click",
                this.handleDeleteClinic.bind(this, this.props.id));
        }

    },

    handleDeleteClinic: function (id) {
        showSpinner();
        var tokenValue = $("meta[name='_csrf']").attr("content");
        $.ajax({
            url: "/api/superuser/deleteClinic?id=" + id, dataType: 'json', headers: {
                'Accept': 'application/json', 'X-CSRF-TOKEN': tokenValue
            }, type: 'DELETE', cache: false, success: function (data) {
                hideSpinner();
                this.props.handleAddEdit();
                hideMessage('confirm');
                this.removeDeletedFromClinicsList(id);
            }.bind(this), error: function (xhr, status, err) {
                hideSpinner();
                hideMessage('confirm');
                showMessage('fail', 'Falha a apagar o clínica', ['Por favor, tente novamente mais tarde']);
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    removeDeletedFromClinicsList: function (id) {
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

    dispatchFields: function (fieldName, wrong, value, type) {
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        var tempClinicFields = (JSON.parse(JSON.stringify(this.state.clinic)));
        if (fieldName === 'state') {
            tempClinicFields.clinic.state.type = value;
        }
        else {
            tempWrongFields[type][fieldName] = wrong;
            tempClinicFields[type][fieldName] = value;
        }
        console.log('dispatchFields', tempClinicFields);
        this.setState({
            wrongFields: tempWrongFields, clinic: tempClinicFields
        })
    },

    addBooleanField(fieldName, type, event) {
        switch (fieldName) {
            case 'stateACTIVE':
                this.dispatchFields('state', false, 'ACTIVE', type);
                break;

            case 'stateNotActive':
                this.dispatchFields('state', false, 'inactive', type);
                break;
            case 'invitationEmailSent':
                this.dispatchFields('invitationEmailSent', false, true, 'user');
                break;
        }
    },

    addFieldToInfo(fieldName, type, event) {
        var value = event.target.value;
        // Validate value with a function of which name coincides with the field name.
        // Returns error message or undefined.
        var validationResult = false;
        var sanitizedValue = value;
        if (type != 'user') {
            validationResult = Constraints[fieldName](value);
            sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
        } else if (value && value.length > 0) {
            validationResult = Constraints[fieldName](value);
            sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
        }
        // Sanitize value. No html tags allowed. If the value contains html tags,
        // the result will differ. If the value is safe, the same value will be returned.
        var valueWasSanitized = sanitizedValue != value;
        console.log('value', value, 'sanitizedValue', sanitizedValue, valueWasSanitized);
        this.dispatchFields(fieldName, validationResult||valueWasSanitized, value, type);
    },

    // Function for preparing list for selects. If an item is part of the clinic then
    // it should not appear in select list and be accessible for selecting, otherwise
    // the user can try to select already selected item which is very confusing.
    prepareSelects: function () {
        // Take actual list of all items.
        var tempInsurance = JSON.parse(JSON.stringify(this.props.insuranceCompaniesOptions));
        // Iterate through the list of items
        for (var i = tempInsurance.length - 1; i > -1; i--) {
            // and try to find each of them in the corresponding list of the clinic.
            for (var j = 0; j < this.state.clinic.clinic.insuranceCompanies.length; j++) {
                // If found,
                if (tempInsurance[i].value == this.state.clinic.clinic.insuranceCompanies[j].id) {
                    // then delete from the select list.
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

    // Function for deletion selected items from the clinic object. After deletion
    // the item returned to the select list to be shown in select and be accessible
    // for selecting by user again.
    deleteSelectedOption: function (id, mode) {
        var tempClinic = (JSON.parse(JSON.stringify(this.state.clinic)));
        var toDelete = JSON.parse(JSON.stringify(this.state.clinic.clinic[mode]));

        var selectedOptions = this.deleteFromArrayById(toDelete, id, mode);

        tempClinic.clinic[mode] = selectedOptions;
        this.setState({
            clinic: tempClinic
        });
        // All the selects we have here are obligatory. That means that if any of them
        // contains no elements, the field should be marked as wrong.
        // Turned off for insurance companies since they don't always show them on the websites and a superuser doesn't have them.
        if (selectedOptions.length === 0 && mode != 'insuranceCompanies') {
            var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
            tempWrongFields.clinic[mode] = true;
            this.setState({
                wrongFields: tempWrongFields
            });
        }
        this.addDeletedOptionToSelect(id, mode);
    },

    // Helper function for returning the item that was deleted from the clinic object
    // back to the corresponding select list.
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

    // Checks if value already exists in the array.
    valueExists (array, id, mode) {
        var fieldName = mode === "specialities" ? "speciality_id" : "id";
        for (var i = 0; i < array.length; i++) {
            if (array[i][fieldName] == id) {
                return true
            }
        }
        return false
    },

    // Function for adding selected items to the clinic object. The selected values
    // will be deleted from the corresponding select list and will not appear and
    // accessible for selection until they are not deleted from the clinic object.
    updateSelectedValues: function (fieldName, newValue) {
        var tempValue = newValue == "" ? 'all' : newValue;
        // Check if empty value selected or somehow selected a value that was already
        // selected before, and do not proceed if any.
        if (tempValue !== 'all' && !this.valueExists(this.state.clinic.clinic[fieldName], tempValue,
                fieldName)) {

            var optionName = this.getOptionName(tempValue, fieldName);

            var newOption = fieldName === "specialities" ? {
                speciality_id: tempValue, specName: optionName
            } : {id: tempValue, name: optionName};

            var tempClinic = (JSON.parse(JSON.stringify(this.state.clinic)));
            var tempWrongFields = (JSON.parse(JSON.stringify(this.state.wrongFields)));

            // if a value selected then at least one item is selected and field should
            // not longer be marked as wrong.
            tempWrongFields.clinic[fieldName] = false;
            tempClinic.clinic[fieldName].push(newOption);

            // Remove from the corresponding list of items accessible for selecting.
            var tempOptions = this.deleteFromArrayById((JSON.parse(JSON.stringify(this.state[fieldName]))),
                newValue, 'options');

            this.setState({
                clinic: tempClinic, wrongFields: tempWrongFields, [fieldName]: tempOptions
            });
        }
    },

    sendPassword: function () {
        event.preventDefault();

        var userErrors = this.validateAllUserFieldBeforeSaving();

        if (userErrors.length > 0) {
            showMessage('fail', 'Erro', userErrors);
            this.setState({
                saveError: true, justSaved: true, saveMessages: ["Verifique os dados inseridos"]
            });
            return;
        }

        showSpinner();
        var tokenValue = $("meta[name='_csrf']").attr("content");
        $.ajax({
            url: "/api/sendMailWithPassword?clinicId=" + this.state.clinic.clinic.clinic_id
            + "&email=" + this.state.clinic.user.email, dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST', data: JSON.stringify({}), cache: false, success: function (data) {

                hideSpinner();
                showMessage('success', 'Sucesso', ['Email com a nova senha foi enviada com sucesso']);
            }.bind(this), error: function (xhr, status, err) {
                console.log("Error", xhr, status, err);
                hideSpinner();
                switch (err.toString) {
                    case 'Forbidden':
                        showMessage('fail', 'Erro', ['Faça o login primeiro']);
                        break;
                    default:
                        showMessage('fail', 'Erro', ['Erro ao enviar e-mail. Por favor, tente novamente mais tarde']);
                }
            }.bind(this)
        });
    },

    sendInvitationEmail: function () {
        event.preventDefault();

        var userErrors = this.validateAllUserFieldBeforeSaving();

        if (userErrors.length > 0) {
            showMessage('fail', 'Erro', userErrors);
            this.setState({
                saveError: true, justSaved: true, saveMessages: ["Verifique os dados inseridos"]
            });
            return;
        }

        showSpinner();
        var tokenValue = $("meta[name='_csrf']").attr("content");
        $.ajax({
            url: "/api/sendInvitationEmail?clinicId=" + this.state.clinic.clinic.clinic_id+ "&email=" + this.state.clinic.user.email, dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST', data: JSON.stringify({}), cache: false, success: function (data) {
                this.addBooleanField('invitationEmailSent');

                hideSpinner();
                showMessage('success', 'Sucesso', ['Invitation email was sent successfully']);

            }.bind(this), error: function (xhr, status, err) {
                console.log("Error", xhr, status, err);
                hideSpinner();
                switch (err.toString) {
                    case 'Forbidden':
                        showMessage('fail', 'Erro', ['Faça o login primeiro']);
                        break;
                    default:
                        showMessage('fail', 'Erro', ['Erro ao enviar e-mail. Por favor, tente novamente mais tarde']);
                }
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

        var errors = [];

        if (this.state.clinic.clinic.clinic_id == undefined) {
            errors.push('Salve a clínica antes de salvar o pacote');
        }

        // Check if valid date is set in clinic.paidTill field.
        var tempClinic = (JSON.parse(JSON.stringify(this.state.clinic)));
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        var validDate = moment.utc(tempClinic.clinic.paidTill).isValid();
        // If the date is invalid - mark the field wrong, show error message and
        // return (do not proceed saving account).
        if (!validDate) {
            tempWrongFields.clinic.paidTill = 'A data de validade do pacote é inválida';
            errors.push('A data de validade do pacote é inválida');
        }
        else {
            tempWrongFields.clinic.paidTill = false;
        }

        this.setState({
            wrongFields: tempWrongFields
        });

        if (errors.length > 0) {
            showMessage('fail', 'Erro', errors);
            this.setState({
                saveError: true, justSaved: true, saveMessages: ["Verifique os dados inseridos"]
            });
            return;
        }

        showSpinner();
        var tokenValue = $("meta[name='_csrf']").attr("content");
        $.ajax({
            url: "/api/superuser/setPackage?clinicId=" + tempClinic.clinic.clinic_id
            + "&accountTypeId=" + tempClinic.clinic.accountType.id + "&validity="
            + moment.utc(tempClinic.clinic.paidTill).format('MM/DD/YYYY'), dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST', data: JSON.stringify({}), cache: false, success: function (data) {
                this.updateClinicListAfterAddingNew(data);
                hideSpinner();
                showMessage('success', 'Sucesso', ['O pacote foi alterado com sucesso']);
            }.bind(this), error: function (xhr, status, err) {
                console.log("Error", xhr, status, err);
                hideSpinner();
                showMessage('fail', 'Erro', xhr.response);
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
                switch (err.toString) {
                    case 'Forbidden':
                        showMessage('fail', 'Erro', ['Faça o login primeiro']);
                        break;
                    default:
                        showMessage('fail', 'Erro', ['Erro ao obter detalhes da clínica']);
                }
            }.bind(this)
        });
    },

    handleValidityDateChange (date) {
        var tempClinic = (JSON.parse(JSON.stringify(this.state.clinic)));
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        //tempClinic.clinic.paidTill = moment.utc(date).format("DD/MM/YYYY");
        tempClinic.clinic.paidTill = date;
        var invalidDate = Constraints.validityDateIsInvalid(date);
        if (invalidDate) {
            tempWrongFields.clinic.paidTill = invalidDate;
        }
        else {
            tempWrongFields.clinic.paidTill = false;
        }
        this.setState({
            clinic: tempClinic, wrongFields: tempWrongFields
        })
    },

    isDateValid: function (current) {
        var yesterday = Datetime.moment().subtract(1, 'day');
        return current.isAfter(yesterday);
    },

    validateAllClinicFieldBeforeSaving: function () {
        var requiredFieldsInClinic = ['commercial_name','email','nif','phone','address','schedule','regions','specialities'];
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        var errors = [];
        for (var i=0; i<requiredFieldsInClinic.length;i++) {
            var error = Constraints[requiredFieldsInClinic[i]](this.state.clinic.clinic[requiredFieldsInClinic[i]]);
            if (error) {
                tempWrongFields.clinic[requiredFieldsInClinic[i]] = error;
                errors.push(error);
            }
            else {
                tempWrongFields.clinic[requiredFieldsInClinic[i]] = false;
            }
        }

        // Validate the only user field before proceeding. If the email is not empty
        // it should be valid email.
        if (this.state.clinic.user.email && this.state.clinic.user.email.length > 0) {
            var userEmailError = Constraints.email(this.state.clinic.user.email);
            if (userEmailError && userEmailError.length>0) {
                console.log('email error: ', userEmailError);
                tempWrongFields.user.email = 'User email: ' + userEmailError;
                errors.push('User email: ' + userEmailError);
            }
            else {
                tempWrongFields.user.email = false;
            }
        }
        else {
            tempWrongFields.user.email = false;
        }

        this.setState({
            wrongFields: tempWrongFields
        });
        return errors;
    },

    validateAllUserFieldBeforeSaving: function () {
        var requiredFieldsInUser = ['email'];
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        var errors = [];
        for (var i=0; i<requiredFieldsInUser.length;i++) {
            var error = Constraints[requiredFieldsInUser[i]](this.state.clinic.user[requiredFieldsInUser[i]]);
            if (error) {
                tempWrongFields.user[requiredFieldsInUser[i]] = error;
                errors.push(error);
            }
            else {
                tempWrongFields.user[requiredFieldsInUser[i]] = false;
            }
        }
        // We also need to be sure that clinic is already saved to avoid sending
        // password before.
        if (this.state.clinic.clinic.clinic_id == undefined) {
            errors.push('Salve a clínica antes de enviar a senha');
        }
        this.setState({
            wrongFields: tempWrongFields
        });
        return errors;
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
        return data;
    },

    saveClinic: function (event) {
        event.preventDefault();

        var clinicErrors = this.validateAllClinicFieldBeforeSaving();

        if (clinicErrors.length > 0) {
            showMessage('fail', 'Erro', clinicErrors);
            this.setState({
                saveError: true, justSaved: true, saveMessages: ["Verifique os dados inseridos"]
            });
            return;
        }

        showSpinner();
        var tokenValue = $("meta[name='_csrf']").attr("content");

        $.ajax({
            url: this.state.clinic.clinic.clinic_id ? "/api/saveClinic" : "/api/createClinic",
            dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST', data: JSON.stringify(this.prepareForSaving(this.state.clinic)),
            cache: false, success: function (data) {
                this.updateClinicListAfterAddingNew(data);
                this.dispatchFields('clinic_id', false, data.clinic_id, 'clinic');
                hideSpinner();
                showMessage('success', 'Sucesso', ['Informações sobre a clínica foram guardadas com sucesso']);
            }.bind(this), error: function (xhr, status, err) {
                console.log("Error", xhr, status, err);
                hideSpinner();
                switch (xhr.status) {
                    case 422:
                        showMessage('fail', 'Erro', xhr.responseJSON);
                        break;
                    default:
                        showMessage('fail', 'Erro',
                            ['Falha informações salvar sobre a clínica', 'Por favor, tente novamente mais tarde']);
                }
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
        console.log('Wrong fields: ', this.state.wrongFields);
        return (
            <form className="form form--modal">
                <h2 className="form__title">Registar/editar clínica</h2>

                <button type="reset" className="cancel" onClick={this.props.handleAddEdit}>
                    <i className="fa fa-close" aria-hidden="true"></i>
                    <span>Fechar forma. Todas as alterações não salvas serão perdidas.</span>
                </button>

                <fieldset>
                    <legend className="form__header">
                        <span>Informação da clínica</span>
                        <button type="button" className="edit edit--cancel"
                           onClick={showMessage.bind(null, 'confirm', 'Eliminar esta clínica?', ['Tem certeza de que deseja excluir esta clínica?'])}><i className="fa fa-trash" aria-hidden="true"></i>Eliminar clínica
                        </button>
                    </legend>

                    <div
                        className={this.state.wrongFields.clinic.commercial_name?"form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
                        <label htmlFor="1">Nome</label>
                        <input type="text" id="1" placeholder="Escreve o nome"
                               value={this.state.clinic.clinic.commercial_name}
                               onChange={this.addFieldToInfo.bind(this, 'commercial_name', 'clinic')}/>
                    </div>

                    <div
                        className={this.state.wrongFields.clinic.address?"form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
                        <label htmlFor="2">Endereço</label>
                        <input type="text" id="2" placeholder="Escreve a morada"
                               value={this.state.clinic.clinic.address}
                               onChange={this.addFieldToInfo.bind(this, 'address', 'clinic')}/>
                    </div>

                    <div className="map">
                        <iframe
                            src= {"https://www.google.com/maps/embed/v1/place?q="+encodeURIComponent(this.state.clinic.clinic.address)+"&key="+GOOGLE_MAPS_API_KEY}
                            width="540" height="450" allowFullScreen></iframe>
                    </div>

                    <div
                        className={this.state.wrongFields.clinic.nif?"form__item invalid-input":"form__item"}>
                        <label htmlFor="4">NIF</label>
                        <input type="text" id="4" placeholder="Escreve o NIF"
                               value={this.state.clinic.clinic.nif}
                               onChange={this.addFieldToInfo.bind(this, 'nif', 'clinic')}/>
                    </div>

                    <div
                        className={this.state.wrongFields.clinic.phone?"form__item invalid-input":"form__item"}>
                        <label htmlFor="3">Telefone</label>
                        <input type="text" id="3" placeholder="Escreve o telefone"
                               value={this.state.clinic.clinic.phone}
                               onChange={this.addFieldToInfo.bind(this, 'phone', 'clinic')}/>
                        <a className="add-new-line">Adicionar</a>
                    </div>

                    <div
                        className={this.state.wrongFields.clinic.email?"form__item invalid-input":"form__item"}>
                        <label htmlFor="5">Contacto email</label>
                        <input type="text" id="5" placeholder="Escreve o email principal"
                               value={this.state.clinic.clinic.email}
                               onChange={this.addFieldToInfo.bind(this, 'email', 'clinic')}/>
                        <a className="add-new-line">Adicionar</a>
                    </div>

                    <div className="form__item form__item--image">
                        <label>Logotipo</label>
                        {this.state.clinic.clinic.image?<img src={USER_PIC_PATH+this.state.clinic.clinic.image} alt="Imagem" width="70" height="70"/>:<span className="no-image">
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

                    <div className={this.state.wrongFields.clinic.regions?"form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
                        <label>Region</label>
                        <Select ref="stateSelect"
                                value={this.state.clinic.clinic.regions.region_id}
                                options={this.props.regionsOptions}
                                onChange={this.updateRegion}
                                searchable={true}
                                clearable={false}
                                placeholder=""/>
                    </div>

                    <div className={this.state.wrongFields.clinic.specialities?"form__item invalid-input":"form__item"}>
                        <label>Especialidades</label>

                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.state.specialities}
                                onChange={this.updateSelectedValues.bind(this, "specialities")}
                                searchable={true}
                                placeholder=""/>

                        {this.renderSelectedOptions("specialities",
                            this.state.clinic.clinic.specialities)}
                    </div>

                    <div className={this.state.wrongFields.clinic.insuranceCompanies?"form__item invalid-input":"form__item"}>
                        <label>Seguro</label>

                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.state.insuranceCompanies}
                                onChange={this.updateSelectedValues.bind(this, "insuranceCompanies")}
                                searchable={true}
                                placeholder=""/>


                        {this.renderSelectedOptions("insuranceCompanies",
                            this.state.clinic.clinic.insuranceCompanies)}

                    </div>

                    <div
                        className={this.state.wrongFields.clinic.description?"form__item invalid-input":"form__item"}>
                        <label htmlFor="7">Informação</label>
                        <textarea id="7" value={this.state.clinic.clinic.description}
                                  onChange={this.addFieldToInfo.bind(this, 'description', 'clinic')}/>
                    </div>

                    <div
                        className={this.state.wrongFields.clinic.schedule?"form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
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
                                       onChange={this.addBooleanField.bind(this, 'stateNotActive', 'clinic')}/>
                                <label htmlFor="radio1">Inactiva</label>
                            </div>
                            <div className="form__item">
                                <input type="radio" id="radio2" name="superuser-form-radio"
                                       checked={this.state.clinic.clinic.state.type ==='ACTIVE'}
                                       onChange={this.addBooleanField.bind(this, 'stateACTIVE', 'clinic')}/>
                                <label htmlFor="radio2">Ativa</label>
                            </div>
                        </div>
                    </div>


                </fieldset>

                <fieldset>


                    <legend className="form__header">User login email y repor palavra passe</legend>

                    <p className="warning-text">
                        <i className="fa fa-exclamation-triangle" aria-hidden="true"></i>
                        <span>Entered email will be associated with this clinic as user login. Please save the clinic after each change of this email before pressing the button sending the invitation email or the button sending the password recovery message.<br></br><br></br>After pressing the button to the left from the email field the password recovery message will be sent to the email. You can do this as many times as you need, so please don't abuse.</span>
                    </p>

                    <div className={this.state.wrongFields.user.email?"form__item invalid-input":"form__item"}>
                        <label htmlFor="9">
                            <span>Email</span>
                            <a className="tip" tabIndex="0">
                                <i className="fa fa-question-circle" aria-hidden="true"></i>
                                <span className="tip__text">Entered email will be associated with this clinic as user login. Please save the clinic after each change of this email before pressing the button sending the invitation email or the button sending the password recovery message.</span>
                            </a>
                        </label>
                        <input type="text" id="9" placeholder=""
                               value={this.state.clinic.user.email}
                               onChange={this.addFieldToInfo.bind(this, 'email', 'user')}/>
                        <button type="button" className="btn btn--right"
                                onClick={this.sendPassword}>
                            <span>Repor palavra-passe</span>
                        </button>
                    </div>

                </fieldset>
            <fieldset>

                <legend className="form__header">Guardar la clinica</legend>

                <p className="warning-text">
                    <i className="fa fa-exclamation-triangle" aria-hidden="true"></i>
                    <span>After you press this button the clinic will be saved. After getting message of success you are safe to send an invitation email or a recovery password message, or close the form entirely by pressing the scary long red button on the top and start working with another clinic.</span>
                </p>

                <button type="button" className="btn form__btn"
                        onClick={this.saveClinic}>
                    <span>Guardar clinica</span>
                </button>

            </fieldset>

               <fieldset>

                   <legend className="form__header">Send invitation email</legend>

                   {this.state.clinic.user.invitationEmailSent?
                       <p className="warning-text">
                           <i className="fa fa-exclamation-triangle" aria-hidden="true"></i>
                           <span>Invitation email has already be sent, the button that was here is hidden. Don't try to send such email again no matter what.</span>
                       </p>
                   : <div>
                       <p className="warning-text">
                           <i className="fa fa-exclamation-triangle" aria-hidden="true"></i>
                           <span>Pressing the button you are going to send invitation email to the address above (not clinic's address, but alleged user's address).<br></br>Please be sure to save the clinic with all final and good looking data before pressing this button, otherwise the email either will not be sent or a potential user will login and see total crap in their account.<br></br>If there is no email address, you will get an error message.<br></br>If you changed the user's email address and didn't save the clinic, you'll get the error.<br></br>If you already pressed this button and the email was successfully sent then you should not be able to see the button.<br></br>If you still managed to command sending the email again, the system will not do anything and you will get an error message.</span>
                       </p>
                       <button type="button" className="btn form__btn"
                               onClick={this.sendInvitationEmail}>
                           <span>Send invitation email</span>
                       </button>
                   </div>
                   }
                </fieldset>

                <fieldset>
                    <legend className="form__header">Informação de pagamento da conta</legend>
                    <div className="form__item">
                        <label>Pacote</label>
                        <Select ref="stateSelect"
                                value={this.state.clinic.clinic.accountType.id}
                                options={this.props.accountTypesOptions}
                                onChange={this.updateAccountType}
                                searchable={true}
                                clearable={false}
                                placeholder=""/>
                    </div>

                    <div className={this.state.wrongFields.clinic.paidTill?"form__item invalid-input":"form__item"}>
                        <label>Validade do pacote</label>
                        <Datetime onChange={this.handleValidityDateChange}
                                  isValidDate={this.isDateValid}
                                  timeFormat={false}
                                  dateFormat={"MM/DD/YYYY"}
                                  value={this.state.clinic.clinic.paidTill}
                                  locale="pt-pt"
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
