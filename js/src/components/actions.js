export function setSpecialities(optionsSpecialities) {
    return {
        type: 'OPTIONS_SPECIALITIES',
        data: optionsSpecialities
    }
};

export function setClinicInfo(clinicInfo) {
    return {
        type: 'CLINIC_INFO',
        data: clinicInfo
    }
};

export function setUserInfo(userInfo) {
    return {
        type: 'USER_INFO',
        data: userInfo
    }
};

export function setClinicEditFlag(clinicEditFlag) {
    return {
        type: 'CLINIC_EDIT_FLAG',
        data: clinicEditFlag
    }
};

export function setOptionsInsuranceCompanies(optionsInsuranceCompanies) {
    return {
        type: 'OPTIONS_INSURANCE_COMPANIES',
        data: optionsInsuranceCompanies
    }
};

export function setClinicsList(clinicsList) {
    return {
        type: 'CLINICS_LIST',
        data: clinicsList
    }
};

export function setOptionsRegions(optionsRegions) {
    return {
        type: 'OPTIONS_REGIONS',
        data: optionsRegions
    }
};