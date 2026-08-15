import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import ProcessForm from '../components/ProcessForm'

describe('ProcessForm', () => {
  it('renders submit button and input fields', () => {
    render(<ProcessForm />)
    expect(screen.getByRole('button', { name: /analy(se|z)/i })).toBeInTheDocument()
    // form labels are not programmatically associated with inputs in the component,
    // so assert by role instead (there should be at least 3 textboxes: name, industry, description)
    const textboxes = screen.getAllByRole('textbox')
    expect(textboxes.length).toBeGreaterThanOrEqual(3)
  })
})
