// Constants
export const MIN_DATE_OFFSET_DAYS = 3
export const MAX_DATE_OFFSET_MONTHS = 6
export const DEFAULT_DATE_OFFSET_MONTHS = 1

// Utility functions

/**
 * Get today's date (start of the day)
 * @returns Today's date with time set to 00:00:00.000
 * @example getToday() => new Date('2023-01-01T00:00:00.000Z')
 */
export const getToday = (): Date => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return today
}

/**
 * Add days to a date
 * @param date - The date to add days to
 * @param days - The number of days to add (can be negative)
 * @returns The new date with the added days
 * @example addDays(new Date('2023-01-01'), -5) => new Date('2022-12-27')
 */
export const addDays = (date: Date, days: number): Date => {
    const result = new Date(date)
    result.setDate(result.getDate() + days)
    return result
}

/**
 * Add months to a date
 */
export const addMonths = (date: Date, months: number): Date => {
    const result = new Date(date)
    result.setMonth(result.getMonth() + months)
    return result
}

/**
 * Format date to "Month Day, Year" format
 * @param date - The date to format
 * @returns The formatted date string
 * @example formatDate(new Date('2023-01-01')) => 'January 1, 2023'
 */
export const formatDate = (date: Date): string =>
    new Intl.DateTimeFormat('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    }).format(date)
