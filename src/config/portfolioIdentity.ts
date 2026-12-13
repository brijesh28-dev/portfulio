export interface PortfolioIdentity {
  name: string
  role: string
  introduction: string
  availability: string
  exhibitionTitle: string
}

/**
 * Editable personal portfolio identity placeholders.
 * Replace with final owner details before production launch.
 */
export const PORTFOLIO_IDENTITY: PortfolioIdentity = {
  name: 'YOUR NAME',
  role: 'Creative Technologist & Interactive Engineer',
  introduction:
    'Designing expressive digital spaces where real-time 3D graphics, tactile motion, and editorial typography converge.',
  availability: 'Available for select commissions',
  exhibitionTitle: 'DIGITAL MATTER',
}
