
const statusPriority = {
    'Eligible': 4,
    'Potentially Eligible': 3,
    'Needs Verification': 2,
    'Not Eligible': 1
};

// Convert scholarship benefit into a valid number
const getBenefitAmount = (scholarship) => {
    const amount = Number(scholarship.benefit_amount);

    return Number.isFinite(amount) && amount > 0
        ? amount
        : 0;
};

// Convert application deadline into a timestamp
const getDeadline = (scholarship) => {
    if (!scholarship.application_deadline) {
        return Infinity;
    }

    const deadline = new Date(
        scholarship.application_deadline
    ).getTime();

    return Number.isFinite(deadline)
        ? deadline
        : Infinity;
};

// Rank scholarship recommendations
const rankScholarships = (scholarships) => {
    if (!Array.isArray(scholarships)) {
        return [];
    }

    const ranked = [...scholarships].sort((a, b) => {

        // Priority 1: Eligibility status
        const statusA =
            statusPriority[a.eligibility_status] || 0;

        const statusB =
            statusPriority[b.eligibility_status] || 0;

        if (statusA !== statusB) {
            return statusB - statusA;
        }

        // Priority 2: Eligibility score
        const scoreA = Number(a.eligibility_score) || 0;
        const scoreB = Number(b.eligibility_score) || 0;

        if (scoreA !== scoreB) {
            return scoreB - scoreA;
        }

        // Priority 3: Nearest application deadline
        const deadlineA = getDeadline(a);
        const deadlineB = getDeadline(b);

        if (deadlineA !== deadlineB) {
            return deadlineA < deadlineB ? -1 : 1;
        }

        // Priority 4: Higher scholarship benefit
        const benefitA = getBenefitAmount(a);
        const benefitB = getBenefitAmount(b);

        return benefitB - benefitA;
    });

    return ranked.map((scholarship, index) => ({
        ...scholarship,
        rank: index + 1
    }));
};

// Group scholarships by eligibility status
const groupScholarships = (scholarships) => {
    const ranked = rankScholarships(scholarships);

    return {
        total: ranked.length,

        eligible: ranked.filter(
            s => s.eligibility_status === 'Eligible'
        ),

        potentially_eligible: ranked.filter(
            s => s.eligibility_status === 'Potentially Eligible'
        ),

        needs_verification: ranked.filter(
            s => s.eligibility_status === 'Needs Verification'
        ),

        not_eligible: ranked.filter(
            s => s.eligibility_status === 'Not Eligible'
        )
    };
};

module.exports = {
    rankScholarships,
    groupScholarships
};
