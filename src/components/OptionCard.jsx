import { useState } from 'react';
import './styles.css';
import Button from './Button';

export default function OptionCard({
  title,
  status,
  img,
  buttonLabel,
  className = '',
}) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [generateValue, setGenerateValue] = useState('');
  const accessibleButtonLabel = buttonLabel || `Open ${title}`;

  const onReGenerateImage = () => {
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setGenerateValue('');
  };

  const generateImage = () => {
    const url = `/api/regenerate-image?value=${encodeURIComponent(generateValue)}&option=${encodeURIComponent(title)}`;
    console.log('Generate image POST URL:', url);
    void fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value: generateValue, optionTitle: title }),
    })
      .then((response) => {
        console.log('Generate image POST response:', response.status);
      })
      .catch((error) => {
        console.info('Dummy regenerate-image endpoint is unavailable:', error);
      });
    closeDialog();
  };

  return (
    <>
      <article className={`option-card ${className}`.trim()}>
        <div className="option-card__content">
          {status && <span className="option-card__status">{status}</span>}
          <h3 className="option-card__title">{title}</h3>
        </div>

        <div className="option-card__image-wrap">
          <img className="option-card__image" src={img} alt={title} />
          <div className="card-option-img-btn">
            <Button
              variant="secondary"
              icon="load"
              aria-label={accessibleButtonLabel}
              onClick={onReGenerateImage}
            ></Button>
          </div>
        </div>
      </article>

      {isDialogOpen && (
        <div className="text-input-dialog-backdrop">
          <section
            className="text-input-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="option-card-dialog-title"
          >
            <p id="option-card-dialog-title">Adjusting image and 3D model</p>
            <textarea
              className="text-input__field dialog-textarea"
              value={generateValue}
              onChange={(event) => setGenerateValue(event.target.value)}
              placeholder="What would you like to generate?"
            />
            <div className="text-input-dialog__actions">
              <Button variant="terciary" onClick={closeDialog}>
                Cancel
              </Button>
              <Button variant="secondary" onClick={generateImage}>
                Generate
              </Button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
