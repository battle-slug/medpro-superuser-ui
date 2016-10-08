export function setTabReducer(state = initialState, action = {}) {
    switch (action.type) {

        case 'OPTIONS_SPECIALITIES':
            return {
                ...state,
                optionsSpecialities: action.data
            };

        case 'CLINIC_INFO':
            return {
                ...state,
                clinicInfo: action.data
            };

        case 'USER_INFO':
            return {
                ...state,
                userInfo: action.data
            };

        case 'CLINIC_EDIT_FLAG':
            return {
                ...state,
                clinicEditFlag: action.data
            };

        case 'OPTIONS_INSURANCE_COMPANIES':
            return {
                ...state,
                optionsInsuranceCompanies: action.data
            };

        case 'OPTIONS_REGIONS':
            return {
                ...state,
                optionsRegions: action.data
            };

        case 'CLINICS':
            return {
                ...state,
                clinics: action.data
            };

        default:
            return state;
    }
}