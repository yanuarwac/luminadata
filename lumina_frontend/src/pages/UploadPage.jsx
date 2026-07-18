import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function UploadPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState('');

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const validateAndProcessFile = (file) => {
    setError('');

    // Check file extension
    const allowedExtensions = ['csv', 'xls', 'xlsx'];
    const fileExtension = file.name.split('.').pop().toLowerCase();
    if (!allowedExtensions.includes(fileExtension)) {
      setError('Invalid file format. Please upload .csv, .xls, or .xlsx files only.');
      return;
    }

    // Check file size (10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      setError('File is too large. Maximum allowed size is 10MB.');
      return;
    }

    // Start simulated upload
    setUploadingFile(file);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prevProgress) => {
        if (prevProgress >= 100) {
          clearInterval(interval);
          // Redirect to mapping page after completion
          setTimeout(() => {
            navigate('/mapping');
          }, 800);
          return 100;
        }
        return prevProgress + 10;
      });
    }, 150);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="mb-stack-lg">
        <h3 className="font-display text-display text-primary mb-1">Import Dataset</h3>
        <p className="text-on-surface-variant font-body-md">
          Ingest new data pipelines into your workspace for immediate analysis.
        </p>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 bg-error-container text-on-error-container text-sm rounded-lg border border-error/20 flex items-center gap-3">
          <span className="material-symbols-outlined text-[20px]">error</span>
          <span>{error}</span>
        </div>
      )}

      {/* Upload Area */}
      <section className="flex-grow flex flex-col items-center justify-center p-6 bg-surface-container-lowest rounded-xl border border-outline-variant">
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current.click()}
          className={`w-full max-w-2xl aspect-[16/9] rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all border-2 border-dashed group ${isDragActive
              ? 'border-primary bg-primary/5'
              : 'border-outline-variant hover:bg-secondary-container/10'
            }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.xls,.xlsx"
            className="hidden"
            onChange={handleFileChange}
          />

          {uploadingFile ? (
            <div className="w-full max-w-md px-6 text-center space-y-4">
              <div className="p-4 bg-primary-fixed rounded-full inline-block">
                <span className="material-symbols-outlined text-[36px] text-primary animate-bounce">
                  cloud_upload
                </span>
              </div>
              <h4 className="font-semibold text-on-surface">{uploadingFile.name}</h4>
              <p className="text-xs text-on-surface-variant">Uploading and validating dataset...</p>

              <div className="w-full bg-outline-variant h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-full transition-all duration-150"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-primary">{uploadProgress}%</span>
            </div>
          ) : (
            <>
              <div className="p-6 bg-primary-fixed rounded-full mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[48px] text-primary">
                  cloud_upload
                </span>
              </div>
              <h4 className="font-headline-md text-on-surface mb-2 font-semibold">
                Drag and drop your Excel or CSV file here
              </h4>
              <p className="text-on-surface-variant">
                or <span className="text-primary font-semibold underline underline-offset-4">click to browse</span> your local storage
              </p>
              <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-on-surface-variant opacity-80">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span>CSV, XLS, XLSX</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span>Max size: 10MB</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span>Secure encryption</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Process Tip */}
        <div className="mt-8 p-4 bg-surface-container rounded-lg border border-outline-variant flex gap-4 max-w-2xl">
          <span className="material-symbols-outlined text-primary">info</span>
          <div>
            <p className="font-semibold text-sm text-on-surface">Did you know?</p>
            <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
              You can directly map column headers to your data schema in the next step.
              Ensure your first row contains the property names for the fastest processing.
            </p>
            <div className="mt-3 border-t border-outline-variant pt-3">
              <p className="text-xs font-semibold text-on-surface-variant mb-2">Required Data Columns:</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-surface rounded text-[11px] font-mono-data border border-outline-variant text-on-surface">cust_id_ref</span>
                <span className="px-2 py-1 bg-surface rounded text-[11px] font-mono-data border border-outline-variant text-on-surface">full_name</span>
                <span className="px-2 py-1 bg-surface rounded text-[11px] font-mono-data border border-outline-variant text-on-surface">trans_date_iso</span>
                <span className="px-2 py-1 bg-surface rounded text-[11px] font-mono-data border border-outline-variant text-on-surface">amount_usd</span>
                <span className="px-2 py-1 bg-surface rounded text-[11px] font-mono-data border border-outline-variant text-on-surface">location_tag</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Uploads Summary */}
      <section className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h5 className="font-headline-md text-on-surface flex items-center gap-2 font-semibold">
            <span className="material-symbols-outlined">history</span>
            Recent Uploads
          </h5>
          <button
            onClick={() => navigate('/history')}
            className="text-sm font-semibold text-primary hover:underline cursor-pointer"
          >
            View all history
          </button>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-surface-container text-on-surface-variant border-b border-outline-variant">
              <tr>
                <th className="px-6 py-3 font-label-md text-label-md uppercase tracking-wider">File Name</th>
                <th className="px-6 py-3 font-label-md text-label-md uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 font-label-md text-label-md uppercase tracking-wider">Records</th>
                <th className="px-6 py-3 font-label-md text-label-md uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 font-label-md text-label-md uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              <tr>
                <td colSpan="5" className="px-6 py-12 text-center text-on-surface-variant font-medium text-sm">
                  No recent uploads found.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
