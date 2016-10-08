export function mapStateToProps(state) {
    return {
        tab: state.tab,
        optionsSpecialities: state.optionsSpecialities,
        optionsRegions: state.optionsRegions,
        optionsInsuranceCompanies:state.optionsInsuranceCompanies,
        clinics: state.clinics
    };
};