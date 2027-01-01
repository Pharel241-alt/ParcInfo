import './Field.css'

function Field({ label, multiline = false, as = 'input', className = '', ...props }) {
  const Tag = multiline ? 'textarea' : as

  return (
    <label className={`field ${className}`}>
      {label ? <span className="field__label">{label}</span> : null}
      <Tag className={`field__control ${multiline ? 'field__control--area' : ''}`} {...props} />
    </label>
  )
}

export default Field
