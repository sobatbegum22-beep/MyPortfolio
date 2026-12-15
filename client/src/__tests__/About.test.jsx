import { render, screen } from '@testing-library/react'
import About from '../pages/About'

describe('About page', () => {
  it('shows the page heading', () => {
    render(<About />)
    expect(screen.getByRole('heading', { name: 'About Me' })).toBeInTheDocument()
  })

  it('shows the profile image with alt text', () => {
    render(<About />)
    expect(screen.getByAltText('Sobat Begum')).toBeInTheDocument()
  })

  it('has a resume link that opens in a new tab', () => {
    render(<About />)
    const link = screen.getByRole('link', { name: /view my resume/i })
    expect(link).toHaveAttribute('target', '_blank')
  })
})
