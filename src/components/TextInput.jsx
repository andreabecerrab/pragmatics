import { useState } from 'react';
import Button from './Button';

export default function TextInput({
  value,
  defaultValue = '',
  onChange,
  placeholder = 'Write something...',
  firstIcon = 'load',
  secondIcon = 'trash',
  firstActionLabel = 'First action',
  secondActionLabel = 'Send',
  onFirstAction,
  onSecondAction,
  showActions = true,
  questionNumber = 1,
  rows = 4,
  disabled = false,
  className = '',
  id,
  name,
  ...props
}) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [pendingAction, setPendingAction] = useState(null);
  const [regenerateValue, setRegenerateValue] = useState('');
  const isControlled = value !== undefined;
  const inputValue = isControlled ? value : internalValue;

  const handleChange = (event) => {
    const nextValue = event.target.value;
    if (!isControlled) setInternalValue(nextValue);
    onChange?.(nextValue);
  };

  const confirmAction = () => {
    if (pendingAction === 'regenerate') onFirstAction?.(regenerateValue);
    if (pendingAction === 'delete') onSecondAction?.();
    setPendingAction(null);
    setRegenerateValue('');
  };

  const dialogTitle = pendingAction === 'delete'
    ? 'Are you sure you wish to delete the question and options?'
    : `Are you sure you want to generate Question ${questionNumber} again?`;

  const dialogMessage = pendingAction === 'delete'
    ? 'This action cannot be undone and will make the activity one question shorter.'
    : `You can also just edit specific parts of the question or answers without generating a new one.`;

  return (
    <div className={`text-input ${showActions ? '' : 'text-input--no-actions'} ${className}`.trim()}>
      <textarea
        id={name}
        name={name}
        className="text-input__field"
        value={inputValue}
        onChange={handleChange}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        {...props}
      />

      {showActions && (
        <div className="text-input__actions">
          <Button
            variant="secondary"
            icon={firstIcon}
            aria-label={firstActionLabel}
            onClick={() => setPendingAction('regenerate')}
          />
          <Button
            variant="primary"
            icon={secondIcon}
            aria-label={secondActionLabel}
            onClick={() => setPendingAction('delete')}
          />
        </div>
      )}

      {pendingAction && (
        <div className="text-input-dialog-backdrop">
          <section
            className="text-input-dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="text-input-dialog-message"
          >
            <div className="pages-cols">
              <p id="text-input-dialog-message">{dialogTitle}</p>
              <p>{dialogMessage} </p>
              {pendingAction === 'regenerate' && (
                <textarea
                  id="text-to-generate"
                  className="text-input__field dialog-textarea"
                  value={regenerateValue}
                  onChange={(e) => setRegenerateValue(e.target.value)}
                  placeholder="Write what would you like to generate..."
                />
              )}
            </div>
            <div className="text-input-dialog__actions">
              <Button variant="terciary" onClick={() => setPendingAction(null)}>
                Cancel
              </Button>
              <Button variant="secondary" onClick={confirmAction}>
                Generate
              </Button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
