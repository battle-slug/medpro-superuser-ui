export function mapStateToProps(state) {
    return {
        tab: state.tab,
        optionsSpec: state.optionsSpec,
        specialityId: state.specialityId,
        clinics: state.clinics
    };
};