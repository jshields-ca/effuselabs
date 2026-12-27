import React, { useId } from 'react'

const FIELD_CLASSES =
  'w-full rounded-lg border border-surface-border bg-surface-raised px-4 py-3 text-effuse-parchment placeholder:text-effuse-parchment/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-effuse-teal'

interface FormFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'email'
  /** Renders a textarea of this many rows instead of a single line. */
  rows?: number
  /** Fields are required unless marked; the label says which are not. */
  optional?: boolean
  autoComplete?: string
  placeholder?: string
}

/** One labelled field, shared by the contact and early-access forms. */
export function FormField({
  label,
  value,
  onChange,
  type = 'text',
  rows,
  optional = false,
  autoComplete,
  placeholder,
}: FormFieldProps) {
  const id = useId()
  const shared = {
    id,
    value,
    required: !optional,
    autoComplete,
    placeholder,
    className: FIELD_CLASSES,
  }

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-body-sm font-medium text-effuse-parchment"
      >
        {label}
        {optional && (
          <>
            {' '}
            <span className="text-effuse-parchment/50">(optional)</span>
          </>
        )}
      </label>
      {rows ? (
        <textarea
          {...shared}
          rows={rows}
          onChange={e => onChange(e.target.value)}
        />
      ) : (
        <input
          {...shared}
          type={type}
          onChange={e => onChange(e.target.value)}
        />
      )}
    </div>
  )
}
