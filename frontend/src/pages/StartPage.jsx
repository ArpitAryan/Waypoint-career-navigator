import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { useApp } from '../context/AppContext';

const ACCEPTED_EXTENSIONS = ['.pdf', '.docx', '.doc'];

export default function StartPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const {
    resumeInfo,
    targetRole,
    timeAvailable,
    handleResumeUpload,
    runProfileAnalysis,
  } = useApp();

  const [roleInput, setRoleInput] = useState(targetRole);
  const [timeInput, setTimeInput] = useState(timeAvailable);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [fileError, setFileError] = useState('');

  async function processFile(file) {
    if (!file) return;
    const lowerName = file.name.toLowerCase();
    const isValid = ACCEPTED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));

    if (!isValid) {
      setFileError('Please select a PDF or DOCX file.');
      return;
    }

    setFileError('');
    setIsUploading(true);
    try {
      await handleResumeUpload(file);
    } catch {
      setFileError('Could not read that file. Please try another.');
    } finally {
      setIsUploading(false);
    }
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    const droppedFile = event.dataTransfer.files?.[0];
    processFile(droppedFile);
  }

  function handleFileChange(event) {
    const selectedFile = event.target.files?.[0];
    processFile(selectedFile);
  }

  function handleDropzoneKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      fileInputRef.current?.click();
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isAnalyzing) return;

    setIsAnalyzing(true);
    try {
      await runProfileAnalysis(roleInput, timeInput);
      navigate('/gaps');
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    <main className="page-container">
      <div className="start-layout">
        <section aria-labelledby="start-heading">
          <p className="eyebrow">FOR STUDENTS AND EARLY-CAREER</p>
          <h1 id="start-heading" className="start-headline">
            Know what stands between you and the job.
          </h1>
          <p className="start-subcopy">
            Upload your resume, name the role you want, and get an honest read on your skills
            plus a plan for the next four months.
          </p>

          <ol className="start-steps">
            <li className="start-step">
              <span className="start-step-number">1</span>
              <span>We read your resume and list what you can already do</span>
            </li>
            <li className="start-step">
              <span className="start-step-number">2</span>
              <span>We compare it with what the role asks for</span>
            </li>
            <li className="start-step">
              <span className="start-step-number">3</span>
              <span>You get a week-by-week plan and a mock interview</span>
            </li>
          </ol>
        </section>

        <Card>
          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="resume-upload" className="eyebrow">
                RESUME
              </label>

              <input
                ref={fileInputRef}
                id="resume-upload"
                type="file"
                accept=".pdf,.doc,.docx"
                className="sr-only"
                onChange={handleFileChange}
              />

              <div
                role="button"
                tabIndex={0}
                aria-label="Drop a PDF or DOCX resume here, or press Enter to browse"
                className={`dropzone${isDragging ? ' dropzone--active' : ''}`}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={handleDropzoneKeyDown}
                onDragOver={(event) => {
                  event.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
              >
                <span>
                  {isUploading
                    ? 'Reading resume...'
                    : 'Drop a PDF or DOCX here, or browse'}
                </span>
              </div>

              <div className="dropzone-file-row">
                <span className="dropzone-filename">{resumeInfo.fileName}</span>
                <span className="dropzone-filestatus">
                  {isUploading ? 'reading...' : resumeInfo.statusText}
                </span>
              </div>

              {fileError ? (
                <p className="form-error" role="alert">
                  {fileError}
                </p>
              ) : null}
            </div>

            <hr className="divider" />

            <div className="form-field">
              <label htmlFor="target-role" className="eyebrow">
                TARGET ROLE
              </label>
              <input
                id="target-role"
                type="text"
                className="form-input"
                value={roleInput}
                onChange={(event) => setRoleInput(event.target.value)}
                placeholder="e.g. Data Scientist"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="time-available" className="eyebrow">
                TIME YOU CAN GIVE
              </label>
              <input
                id="time-available"
                type="text"
                className="form-input"
                value={timeInput}
                onChange={(event) => setTimeInput(event.target.value)}
                placeholder="e.g. 4 months, 10 hours a week"
                required
              />
            </div>

            <Button type="submit" fullWidth disabled={isAnalyzing || isUploading}>
              {isAnalyzing ? 'Analysing resume and role...' : 'Build my roadmap'}
            </Button>

            {isAnalyzing ? (
              <p className="analyzing-status" role="status" aria-live="polite">
                Comparing your skills with current job postings...
              </p>
            ) : null}
          </form>
        </Card>
      </div>
    </main>
  );
}
