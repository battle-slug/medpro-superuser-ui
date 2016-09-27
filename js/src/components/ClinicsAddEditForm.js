var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');

var ClinicsAddEditForm = React.createClass({

    render: function () {
        return (
          <form className="modal-form">
              <h2 className="form__title">Registar/editar clínica</h2>

              <a className="cancel" onClick={this.props.handleAddEdit}>
                  <i className="fa fa-close" aria-hidden="true"></i>
                  <span>Fechar forma e acabar mudanças</span>
              </a>

              <fieldset>
                  <legend className="modal-form__title header-form">Informação da clínica</legend>

                  <div className="modal-form__item full-width">
                      <label htmlFor="1">Escreve o nome</label>
                      <input type="text" id="1" placeholder="Nome" value={this.props.data.commercial_name}/>
                  </div>

                  <div className="modal-form__item full-width">
                      <label htmlFor="2">Endereço</label>
                      <input type="text" id="2" placeholder="Escreve a morada" value={this.props.data.region.regName}/>
                  </div>

                  <div className="modal-form__item">
                      <label htmlFor="4">NIF</label>
                      <input type="text" id="4" placeholder="Escreve o NIF" value={this.props.data.nif}/>
                  </div>

                  <div className="modal-form__item">
                      <label htmlFor="3">Telefone</label>
                      <input type="text" id="3" placeholder="Escreve o telefone" value={this.props.data.phone}/>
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
                      <input type="text" id="5" placeholder="Escreve o email principal"/>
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
                              <i className="fa fa-pencil" aria-hidden="true"></i>Escolher imagem</label>
                          <span className="upload-image__file-name"><i className="fa fa-picture-o" aria-hidden="true"></i>IMG_Tiago_Pereira_photo.jpeg</span>
                      </div>
                  </div>

                  <div className="modal-form__item">
                      <label>Especialidades</label>

                      <Select/>

                      <div className="chosen-specs">
                          <div className="chosen-specs__item">
                              <span>Especialidade</span><span className="Select-clear-zone"></span>
                          </div>
                      </div>
                  </div>

                  <div className="modal-form__item">
                      <label>Seguro</label>

                      <Select/>

                      <div className="chosen-specs">
                          <div className="chosen-specs__item">
                              <span>Subsistema</span><span className="Select-clear-zone"></span>
                          </div>
                      </div>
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
              </fieldset>

              <fieldset>
                  <legend className="modal-form__title header-form">Repor palavra passe</legend>

                  <div className="modal-form__item">
                      <label htmlFor="9">
                        <span>Email</span>
                        <a className="tip" tabIndex="0">
                          <i className="fa fa-question-circle" aria-hidden="true"></i>
                          <span className="tip__text">Write your tip here</span>
                        </a>
                      </label>
                      <input type="text" id="9" placeholder="Do something"/>
                      <button className="btn btn--right">
                          <span>Repor palavra-passe</span>
                      </button>
                  </div>

                  <div className="modal-form__item">
                      <label></label>
                      <p className="warning-text">
                        <i className="fa fa-exclamation-triangle" aria-hidden="true"></i>
                        Será enviado uma nova palavra-passe para
                        o email indicado em cima.
                      </p>
                  </div>
              </fieldset>

              <fieldset>
                  <legend className="modal-form__title header-form">Outras definições</legend>

                  <div className="modal-form__item">
                      <label>Estado</label>
                      <div className="form-options form-options-radio">
                          <div className="form__item">
                              <input type="radio" id="radio1" name="superuser-form-radio" defaultChecked/>
                              <label htmlFor="radio1">Inactiva</label>
                          </div>
                          <div className="form__item">
                              <input type="radio" id="radio2" name="superuser-form-radio"/>
                              <label htmlFor="radio2">Ativa</label>
                          </div>
                      </div>
                  </div>

                  <div className="modal-form__item">
                      <label>Pacote</label>
                      <Select/>
                  </div>

                  <div className="modal-form__item">
                      <label>Validade do pacote</label>
                      <Datetime/>
                  </div>
              </fieldset>
              <button className="btn form__btn">
                  <span>Guardar</span>
              </button>
          </form>
        )
    }
});

module.exports = ClinicsAddEditForm;
