import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Contact from '../pages/Contact'
import { createItem } from '../api/api'

vi.mock('../api/api', () => ({ createItem: vi.fn() }))

const renderContact = () =>
  render(
    <MemoryRouter>
      <Contact />
    </MemoryRouter>
  )

async function fillForm(user) {
  await user.type(screen.getByLabelText('First Name'), 'Jane')
  await user.type(screen.getByLabelText('Last Name'), 'Doe')
  await user.type(screen.getByLabelText('Contact Number'), '4165551234')
  await user.type(screen.getByLabelText('Email Address'), 'jane@example.com')
  await user.type(screen.getByLabelText('Message'), 'Hello there')
}

describe('Contact page', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.alert = vi.fn()
  })

  it('renders the heading and all form fields', () => {
    renderContact()
    expect(screen.getByRole('heading', { name: 'Contact Me' })).toBeInTheDocument()
    expect(screen.getByLabelText('First Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email Address')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send Message' })).toBeInTheDocument()
  })

  it('sends the form data and thanks the user on success', async () => {
    createItem.mockResolvedValue({ _id: '1' })
    const user = userEvent.setup()
    renderContact()
    await fillForm(user)
    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(createItem).toHaveBeenCalledWith('contacts', {
      firstname: 'Jane',
      lastname: 'Doe',
      phone: '4165551234',
      email: 'jane@example.com',
      message: 'Hello there',
    })
    expect(window.alert).toHaveBeenCalledWith('Thank you for contacting me!')
  })

  it('shows an error message when the server returns an error', async () => {
    createItem.mockResolvedValue({ error: 'Something went wrong' })
    const user = userEvent.setup()
    renderContact()
    await fillForm(user)
    await user.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(await screen.findByText('Something went wrong')).toBeInTheDocument()
  })
})