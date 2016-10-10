export function mapStateToProps(state) {
    return {
        tab: state.tab,
        specialitiesOptions: state.specialitiesOptions,
        regionsOptions: state.regionsOptions,
        insuranceCompaniesOptions:state.insuranceCompaniesOptions,
        clinics: state.clinics,
        accountTypesOptions: state.accountTypesOptions
    };
};