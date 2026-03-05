// utils/markdownParser.ts

// Define interfaces for the parsing results
export interface ParsedSection {
  type: string;
  title?: string;
  content: string | string[];
}

export interface FormattedSection {
  title: string;
  type: 'bullets' | 'paragraph';
  items: string[];
}

export interface FormattedContent {
  jobTitle: string;
  jobSummary: string;
  sections: FormattedSection[];
}

/**
 * Parse markdown text into structured sections
 */
export function parseMarkdown(markdown: string): ParsedSection[] {
  if (!markdown || typeof markdown !== 'string') return [];
  
  const lines = markdown
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean); // remove empty lines
    
  const parsed: ParsedSection[] = [];
  let currentSection: { title: string; bullets: string[] } | null = null;
  
  for (const line of lines) {
    // Check if the line is a section title
    const isTitle = (line.startsWith('**') && line.endsWith('**')) || /^[A-Z][\w\s]+:$/.test(line);
    
    if (isTitle) {
      const title = line
        .replace(/\*\*/g, '') // remove **
        .replace(/:$/, '')    // remove trailing :
        .trim();
        
      // Save previous section if exists
      if (currentSection) {
        parsed.push({
          type: 'section',
          title: currentSection.title,
          content: currentSection.bullets,
        });
      }
      
      currentSection = { title, bullets: [] };
    }
    else if (line.startsWith('-')) {
      // Bullet Point
      const point = line.replace(/^-\s*/, '').trim();
      if (currentSection) {
        currentSection.bullets.push(point);
      }
    }
    else {
      // Plain text (not bullet, not title)
      if (currentSection) {
        currentSection.bullets.push(line.trim());
      } else {
        parsed.push({ type: 'paragraph', content: line.trim() });
      }
    }
  }
  
  // Push the last collected section
  if (currentSection) {
    parsed.push({
      type: 'section',
      title: currentSection.title,
      content: currentSection.bullets,
    });
  }
  
  return parsed;
}

/**
 * Format parsed markdown into job description structure
 * 
 * @param parsed The parsed markdown sections
 * @param jobTitle Default job title if not found in content
 * @returns Formatted job content
 */
export function formatJobDescription(
  parsed: ParsedSection[], 
  jobTitle: string = ''
): FormattedContent {
  const formattedContent: FormattedContent = {
    jobTitle,
    jobSummary: '',
    sections: []
  };
  
  // Process the parsed sections
  parsed.forEach((item: ParsedSection) => {
    // Extract job title
    if (item.title?.toLowerCase().includes('job title')) {
      if (Array.isArray(item.content) && item.content.length > 0) {
        formattedContent.jobTitle = item.content[0];
      } else if (typeof item.content === 'string') {
        formattedContent.jobTitle = item.content;
      }
    } 
    // Handle job summary section - replace title with "Role Overview"
    else if (item.title?.toLowerCase().includes('job summary')) {
      // Extract summary text
      formattedContent.jobSummary = Array.isArray(item.content) 
        ? item.content.join(' ') 
        : item.content;
      
      // Create a section for Role Overview
      formattedContent.sections.push({
        title: 'Role Overview',
        type: 'paragraph',
        items: Array.isArray(item.content) ? item.content : [item.content]
      });
    } 
    // Handle other sections
    else if (item.type === 'section' && item.title) {
      formattedContent.sections.push({
        title: item.title,
        type: Array.isArray(item.content) ? 'bullets' : 'paragraph',
        items: Array.isArray(item.content) ? item.content : [item.content]
      });
    }
  });
  
  return formattedContent;
}

/**
 * Parse markdown job description and format it
 * 
 * @param markdown The markdown text
 * @param defaultJobTitle Default job title if not found in content
 * @returns Formatted job content
 */
export function parseJobDescription(
  markdown: string,
  defaultJobTitle: string = ''
): FormattedContent {
  if (!markdown) {
    return {
      jobTitle: defaultJobTitle,
      jobSummary: '',
      sections: []
    };
  }
  
  const parsed = parseMarkdown(markdown);
  return formatJobDescription(parsed, defaultJobTitle);
}