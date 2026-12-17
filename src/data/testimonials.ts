export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company?: string;
  /** Optional photo in /public, e.g. "/testimonials/jane.jpg" */
  photo?: string;
};

/**
 * Add real testimonials here. The section stays hidden while this list is empty.
 */
export const testimonials: Testimonial[] = [];
