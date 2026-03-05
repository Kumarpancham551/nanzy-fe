// ~/utils/formatUtils.ts

// Format location
// export const formatLocation = (location: any) => {
//   if (!location) return '';
//   console.log('location', location)
//   if (location.isRemote) return 'Remote';
//   if (typeof location === 'string') return location;
//   return `${location.city}, ${location.country}`;
// };

export const formatLocation = (location: any) => {
  if (typeof location === 'string') return location;
  if (location?.isRemote) return 'Remote';
  if (location?.city) {
    return `${location?.city}, ${location?.country}`
  }

  return 'Not Disclosed';
};

// Format salary
export const SALARY_PERIODS = ['hour', 'month', 'year'] as const;

export const formatSalary = (salary: any) => {
  if (!salary || salary.isDisclosed === false) return null;
  if (typeof salary === 'string') return salary;

  const abbreviateNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return num.toString();
  };

  const min = salary.min ? abbreviateNumber(salary.min) : '';
  const max = salary.max ? abbreviateNumber(salary.max) : '';
  const currency = salary.currency || '$';
  
  // Handle all 3 period types
  const period = 
    salary.period === 'hour' ? '/hr' :
    salary.period === 'month' ? '/mo' :
    '/yr';

  return `${currency} ${min}${min && max ? ' – ' : ''}${max}${period}`;
};

// Format work details
export const formatWorkDetails = (
  location: any,
  workType: string,
  workSchedule: string,
  experienceLevel: string,
  salary: any
) => {
  const parts = [];
  
  // Add location
  const formattedLocation = formatLocation(location);
  if (formattedLocation) parts.push(formattedLocation);
  
  // Add work type
  if (!formattedLocation) parts.push(workType);
  
  // Add work schedule
  if (workSchedule) parts.push(workSchedule);
  
  // Add experience level
  if (experienceLevel) parts.push(experienceLevel);
  
  // Add salary
  const formattedSalary = formatSalary(salary);
  if (formattedSalary) parts.push(formattedSalary);
  
  return parts.join(' / ');
};

// Get date info for badge
// This function returns a string and a color based on the date difference
export const getDateInfo = (dateString: string) => {
  const now = new Date();
  const publishedDate = new Date(dateString);
  const diffInDays = Math.floor((now.getTime() - publishedDate.getTime()) / (1000 * 60 * 60 * 24));
  
  // Return both text and color
  if (diffInDays < 1) return { text: 'New today', color: '#FFE9E3' };       // Bright red
  if (diffInDays <= 3) return { text: 'Newly added', color: '#D6E6FF' };   // Orange
  if (diffInDays <= 7) return { text: `Added ${diffInDays} days ago`, color: '#E4DAF5' };
  if (diffInDays <= 14) return { text: 'Added 1 week ago', color: '#F0FFE3' };
  if (diffInDays <= 30) return { text: `Added ${Math.floor(diffInDays / 7)} weeks ago`, color: '#FFD6E1' };
  if (diffInDays <= 365) return { text: `Added ${Math.floor(diffInDays / 30)} months ago`, color: '#E4DAF5' };
  return { text: `Added ${Math.floor(diffInDays / 365)} years ago`, color: '#F0FFE3' };
};

// Generate salary ranges
export const generateSalaryRanges = (currency, frequency: string) => {
  // initial Value 'Not Disclosed'
  const ranges = [{
    label: "Not Disclosed",
    value: "Not Disclosed",
    meta: {
      min: null,
      max: null,
      isDisclosed: false
    }
  }];

  const currSymbol = currency.symbol;
  const freqMultiplierMap = {
    'year': 1,
    'month': 1/10,
    'hour': 1/(50 * 40) // 50 weeks * 40 hours
  }

  const multiplier = freqMultiplierMap[frequency] || 1;

  // country specific ranges
  for (let i = 0; i < currency.baseRanges.length; i++) {
    const currVal = currency.baseRanges[i];

    if (i === 0) {
      ranges.push({
        label: `Less than ${currSymbol}${Math.round(currVal * multiplier)}`,
        value: `Less than ${currVal}`,
        meta: {
          min: 0,
          max: currVal,
          isDisclosed: true
        }
      })
    } else if (i < currency.baseRanges.length - 1) {
      const nextVal = currency.baseRanges[i + 1];

      ranges.push({
        label: `${currSymbol}${Math.round(currVal * multiplier)} – ${currSymbol}${Math.round(nextVal * multiplier)}`,
        value: `${currVal} – ${nextVal}`,
        meta: {
          min: currVal,
          max: nextVal,
          isDisclosed: true
        }
      });
    } else {
      // last index
      ranges.push({
        label: `${currSymbol}${Math.round(currVal * multiplier)}+`,
        value: `${currVal}+`,
        meta: {
          min: currVal,
          max: null,
          isDisclosed: true
        }
      });
    }
  }

  return ranges;
}