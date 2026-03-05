interface JobTitle {
    _id: string;
    icon: string;
    title: string;
}

interface JobCreationState {
  companyId: string;
  userId: string;
  step1: {
    jobTitle: JobTitle | null;
  }
  step2: {
    experienceLevel: string
    workType: string
    workSchedule: string
    applicantLimit: number
    postEndDate: string | null
    customQuestions: string[]
  }
  preview?: {
    jobDetails?: any;
    jobDescription?: any;
  }
  isLoading: boolean
}

export const useJobCreation = () => {
  const state = useState<JobCreationState>('jobCreation', () => ({
    companyId: '',
    userId: '',
    step1: {
      jobTitle: null
    },
    step2: {
      experienceLevel: '',
      workType: '',
      workSchedule: '',
      applicantLimit: 100,
      postEndDate: null,
      customQuestions: []
    },
    isLoading: false
  }));

  // State persistence
  const persistState = () => {
    if (process.client) {
      const { isLoading, ...persistedState } = state.value;
      localStorage.setItem('jobCreationState', JSON.stringify(persistedState));
    }
  }

  // Initialize from localStorage
  if (process.client) {
    const savedState = localStorage.getItem('jobCreationState')
    if (savedState) {
      const parsed = JSON.parse(savedState);
      // Handle legacy string jobTitle
      if (typeof parsed.step1?.jobTitle === 'string') {
        parsed.step1.jobTitle = null;
      }
      state.value = { ...state.value, ...parsed, isLoading: false };
    }
  }

  // Watch and save state changes (excluding isLoading)
  watch(
    () => ({
      companyId: state.value.companyId,
      userId: state.value.userId,
      step1: state.value.step1,
      step2: state.value.step2,
      preview: state.value.preview
    }),
    persistState,
    { deep: true }
  );

  const setLoading = (loading: boolean) => {
    state.value.isLoading = loading;
  }

  const resetJobCreation = () => {
    state.value = {
      ...state.value,
      step1: { jobTitle: null },
      step2: {
        experienceLevel: '',
        workType: '',
        workSchedule: '',
        applicantLimit: 50,
        postEndDate: null,
        customQuestions: []
      },
    };
    if (process.client) {
      localStorage.removeItem('jobCreationState');
    }
  };

  const updatePreview = (data: {
    jobDetails?: Record<string, any>;
    jobDescription?: Record<string, any>;
  }) => {
    // Ensure preview exists
    if (!state.value.preview) {
      state.value.preview = {};
    }

    // Merge jobDetails
    if (data.jobDetails) {
      state.value.preview.jobDetails = {
        ...state.value.preview.jobDetails,
        ...data.jobDetails,
      };
    }

    // Merge jobDescription
    if (data.jobDescription) {
      state.value.preview.jobDescription = {
        ...state.value.preview.jobDescription,
        ...data.jobDescription,
      };
    }

    persistState();
  };


  return { state, resetJobCreation, setLoading, persistState, updatePreview };
};