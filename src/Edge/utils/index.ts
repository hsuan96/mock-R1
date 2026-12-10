interface ApiErrorShape {
  data?: {
    message?: string
  }
}

export const getApiErrorMessage = (error: unknown, fallback: string): string => {
  if (typeof error === 'object' && error !== null && 'data' in error) {
    const apiError = error as ApiErrorShape
    if (apiError.data?.message) {
      return apiError.data.message
    }
  }
  return fallback
}
