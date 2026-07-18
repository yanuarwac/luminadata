import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function MappingPage() {
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);

  // Mapping State
  const [mappings, setMappings] = useState({});

  // Validation Simulation State
  const [isValidating, setIsValidating] = useState(false);
  const [validationProgress, setValidationProgress] = useState(0);
  const [validationComplete, setValidationComplete] = useState(false);
  const [validationErrors, setValidationErrors] = useState([]);

  // Auto-detect toast triggers on load
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowToast(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleMappingChange = (sourceColumn, value) => {
    setMappings((prev) => ({
      ...prev,
      [sourceColumn]: value,
    }));
  };

  const getStatusBadge = (value) => {
    if (value === 'ignore') {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded bg-surface-container-highest text-secondary text-[10px] font-bold uppercase tracking-widest border border-outline-variant">
          Ignored
        </span>
      );
    }
    if (value === 'transaction_date') {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded bg-[#FFFBEB] text-[#92400E] text-[10px] font-bold uppercase tracking-widest border border-[#FEF3C7]">
          Review
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2 py-1 rounded bg-[#F0FDF4] text-[#166534] text-[10px] font-bold uppercase tracking-widest border border-[#DCFCE7]">
        Matched
      </span>
    );
  };

  const startValidation = () => {
    setIsValidating(true);
    setValidationProgress(0);
    setValidationComplete(false);
    setValidationErrors([]);

    const interval = setInterval(() => {
      setValidationProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setValidationComplete(true);
          // Insert mock validation errors according to the PRD requirement
          setValidationErrors([]);
          return 100;
        }
        return prev + 20;
      });
    }, 200);
  };

  const handleAutoDetect = () => {
    setMappings({});
    setShowToast(true);
  };

  const handleProcessImport = () => {
    // Navigate directly to history page representing success
    setIsValidating(false);
    navigate('/history');
  };

  return (
    <div className="space-y-6 pb-32">
      {/* Top Section: Progress Stepper */}
      <section className="flex items-center justify-between px-12 py-6 bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm">
        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-bold">
            <span className="material-symbols-outlined">check</span>
          </div>
          <span className="font-label-md text-primary uppercase text-xs">Upload</span>
        </div>
        <div className="stepper-line active"></div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold">
            2
          </div>
          <span className="font-label-md text-primary uppercase text-xs">Mapping</span>
        </div>
        <div className="stepper-line"></div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 rounded-full border-2 border-outline-variant text-outline flex items-center justify-center font-bold">
            3
          </div>
          <span className="font-label-md text-outline uppercase text-xs">Preview</span>
        </div>
        <div className="stepper-line"></div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 rounded-full border-2 border-outline-variant text-outline flex items-center justify-center font-bold">
            4
          </div>
          <span className="font-label-md text-outline uppercase text-xs">Import</span>
        </div>
      </section>

      {/* Middle Section: Mapping Table */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface font-semibold">Match Columns</h2>
            <p className="text-body-sm text-outline">
              Identify which file columns belong to the specific database fields.
            </p>
          </div>
          <div>
            <button
              onClick={handleAutoDetect}
              className="px-4 py-2 border border-outline-variant rounded-lg text-body-sm font-semibold text-secondary hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              Auto-detect
            </button>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container border-b border-outline-variant">
              <tr>
                <th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider text-xs">
                  File Column (Source)
                </th>
                <th className="px-2 py-4"></th>
                <th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider text-xs">
                  Database Field (Destination)
                </th>
                <th className="px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider text-center text-xs">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {/* Row 1 */}
              <tr className="hover:bg-surface transition-colors cursor-default">
                <td className="px-6 py-5">
                  <div className="flex flex-col">
                    <span className="font-body-md font-semibold text-on-surface">cust_id_ref</span>
                    <span className="text-xs text-outline font-mono-data">Example: "100293"</span>
                  </div>
                </td>
                <td className="px-2 py-5 text-outline">
                  <span className="material-symbols-outlined text-[18px]">trending_flat</span>
                </td>
                <td className="px-6 py-5">
                  <select
                    value={mappings.cust_id_ref}
                    onChange={(e) => handleMappingChange('cust_id_ref', e.target.value)}
                    className="w-full max-w-xs bg-surface-container-low border border-outline-variant rounded-lg text-body-md px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  >
                    <option value="customer_id">customer_id (Primary Key)</option>
                    <option value="account_no">account_no</option>
                    <option value="email">email</option>
                    <option value="ignore">-- Skip Column --</option>
                  </select>
                </td>
                <td className="px-6 py-5 text-center">
                  {getStatusBadge(mappings.cust_id_ref)}
                </td>
              </tr>

              {/* Row 2 */}
              <tr className="hover:bg-surface transition-colors cursor-default">
                <td className="px-6 py-5">
                  <div className="flex flex-col">
                    <span className="font-body-md font-semibold text-on-surface">full_name</span>
                    <span className="text-xs text-outline font-mono-data">Example: "Sarah Jenkins"</span>
                  </div>
                </td>
                <td className="px-2 py-5 text-outline">
                  <span className="material-symbols-outlined text-[18px]">trending_flat</span>
                </td>
                <td className="px-6 py-5">
                  <select
                    value={mappings.full_name}
                    onChange={(e) => handleMappingChange('full_name', e.target.value)}
                    className="w-full max-w-xs bg-surface-container-low border border-outline-variant rounded-lg text-body-md px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  >
                    <option value="">Select target...</option>
                    <option value="first_name">first_name</option>
                    <option value="full_name">full_name</option>
                    <option value="last_name">last_name</option>
                    <option value="ignore">-- Skip Column --</option>
                  </select>
                </td>
                <td className="px-6 py-5 text-center">
                  {getStatusBadge(mappings.full_name)}
                </td>
              </tr>

              {/* Row 3 */}
              <tr className="hover:bg-surface transition-colors cursor-default">
                <td className="px-6 py-5">
                  <div className="flex flex-col">
                    <span className="font-body-md font-semibold text-on-surface">trans_date_iso</span>
                    <span className="text-xs text-outline font-mono-data">Example: "2023-10-24"</span>
                  </div>
                </td>
                <td className="px-2 py-5 text-outline">
                  <span className="material-symbols-outlined text-[18px]">trending_flat</span>
                </td>
                <td className="px-6 py-5">
                  <select
                    value={mappings.trans_date_iso}
                    onChange={(e) => handleMappingChange('trans_date_iso', e.target.value)}
                    className="w-full max-w-xs bg-surface-container-low border border-outline-variant rounded-lg text-body-md px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  >
                    <option value="transaction_date">transaction_date</option>
                    <option value="created_at">created_at</option>
                    <option value="ignore">-- Skip Column --</option>
                  </select>
                </td>
                <td className="px-6 py-5 text-center">
                  {getStatusBadge(mappings.trans_date_iso)}
                </td>
              </tr>

              {/* Row 4 */}
              <tr className="hover:bg-surface transition-colors cursor-default">
                <td className="px-6 py-5">
                  <div className="flex flex-col">
                    <span className="font-body-md font-semibold text-on-surface">amount_usd</span>
                    <span className="text-xs text-outline font-mono-data">Example: "1250.00"</span>
                  </div>
                </td>
                <td className="px-2 py-5 text-outline">
                  <span className="material-symbols-outlined text-[18px]">trending_flat</span>
                </td>
                <td className="px-6 py-5">
                  <select
                    value={mappings.amount_usd}
                    onChange={(e) => handleMappingChange('amount_usd', e.target.value)}
                    className="w-full max-w-xs bg-surface-container-low border border-outline-variant rounded-lg text-body-md px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  >
                    <option value="amount">amount</option>
                    <option value="total_value">total_value</option>
                    <option value="ignore">-- Skip Column --</option>
                  </select>
                </td>
                <td className="px-6 py-5 text-center">
                  {getStatusBadge(mappings.amount_usd)}
                </td>
              </tr>

              {/* Row 5 */}
              <tr className="hover:bg-surface transition-colors cursor-default">
                <td className="px-6 py-5">
                  <div className="flex flex-col">
                    <span className="font-body-md font-semibold text-on-surface">location_tag</span>
                    <span className="text-xs text-outline font-mono-data">Example: "NY-Branch-01"</span>
                  </div>
                </td>
                <td className="px-2 py-5 text-outline">
                  <span className="material-symbols-outlined text-[18px]">trending_flat</span>
                </td>
                <td className="px-6 py-5">
                  <select
                    value={mappings.location_tag}
                    onChange={(e) => handleMappingChange('location_tag', e.target.value)}
                    className="w-full max-w-xs bg-surface-container-low border border-outline-variant rounded-lg text-body-md px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  >
                    <option value="location_id">location_id</option>
                    <option value="branch_name">branch_name</option>
                    <option value="ignore">-- Skip Column --</option>
                  </select>
                </td>
                <td className="px-6 py-5 text-center">
                  {getStatusBadge(mappings.location_tag)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom Section: Data Preview */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <h2 className="font-headline-md text-headline-md text-on-surface font-semibold">Data Preview</h2>
          <span className="text-xs bg-primary-container text-on-primary-container px-2 py-0.5 rounded-full">
            First 5 rows
          </span>
        </div>

        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-x-auto shadow-sm">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead className="bg-surface-container border-b border-outline-variant">
              <tr>
                <th className="px-4 py-3 font-label-md text-on-surface-variant uppercase text-xs">cust_id_ref</th>
                <th className="px-4 py-3 font-label-md text-on-surface-variant uppercase text-xs">full_name</th>
                <th className="px-4 py-3 font-label-md text-on-surface-variant uppercase text-xs">trans_date_iso</th>
                <th className="px-4 py-3 font-label-md text-on-surface-variant uppercase text-xs">amount_usd</th>
                <th className="px-4 py-3 font-label-md text-on-surface-variant uppercase text-xs">location_tag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-mono-data text-xs">
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-on-surface-variant font-medium text-sm">
                  No preview data available.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Sticky Footer Actions */}
      <div className="fixed bottom-0 left-64 right-0 p-6 bg-white/80 backdrop-blur-md border-t border-outline-variant flex justify-between items-center z-30 shadow-lg">
        <button
          onClick={() => navigate('/upload')}
          className="flex items-center gap-2 text-secondary hover:text-primary transition-all font-semibold cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          <span>Back to Upload</span>
        </button>
        <div className="flex gap-4">
          <button
            onClick={() => alert('Mapping template saved successfully.')}
            className="px-6 py-2.5 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-all cursor-pointer"
          >
            Save Mapping Template
          </button>
          <button
            onClick={startValidation}
            className="px-8 py-2.5 bg-primary text-white rounded-lg font-bold flex items-center gap-2 hover:bg-primary-container transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <span>Next: Validate &amp; Preview</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>

      {/* Auto-mapping Toast */}
      {showToast && (
        <div className="fixed top-20 right-8 z-50 animate-in slide-in-from-right duration-300">
          <div className="bg-surface-container-lowest border-l-4 border-primary shadow-lg p-4 rounded-lg flex items-start gap-4 min-w-[320px]">
            <div className="text-primary mt-1">
              <span className="material-symbols-outlined">info</span>
            </div>
            <div className="flex flex-col flex-grow">
              <span className="text-body-md font-bold text-on-surface">Auto-mapping Successful</span>
              <span className="text-body-sm text-outline">
                3 out of 4 columns were automatically matched based on your last workspace.
              </span>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="text-outline hover:text-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        </div>
      )}

      {/* Validation Dialog / Modal */}
      {isValidating && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 border border-outline-variant shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-outline-variant pb-4">
              <h3 className="font-headline-md font-bold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">analytics</span>
                Data Validation &amp; Error Report
              </h3>
              {!validationComplete && (
                <span className="text-xs text-primary font-semibold animate-pulse">Running checks...</span>
              )}
            </div>

            {!validationComplete ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto" />
                <p className="font-semibold">Validating rows structure, type check, and checking duplicates...</p>
                <div className="w-full max-w-md bg-outline-variant h-2 rounded-full overflow-hidden mx-auto">
                  <div className="bg-primary h-full transition-all duration-150" style={{ width: `${validationProgress}%` }} />
                </div>
                <span className="text-sm font-semibold text-primary">{validationProgress}%</span>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-error-container/40 border border-error/20 rounded-lg text-on-error-container flex items-start gap-3">
                  <span className="material-symbols-outlined text-error mt-0.5">warning</span>
                  <div>
                    <h4 className="font-semibold text-sm">Validation Issues Found!</h4>
                    <p className="text-xs mt-1">
                      Detected 2 rows with errors from 5,000 processed rows.
                    </p>
                  </div>
                </div>

                <div className="border border-outline-variant rounded-lg overflow-hidden max-h-48 overflow-y-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-surface-container border-b border-outline-variant sticky top-0">
                      <tr>
                        <th className="px-4 py-2 uppercase font-semibold text-on-surface-variant">Baris</th>
                        <th className="px-4 py-2 uppercase font-semibold text-on-surface-variant">Kolom</th>
                        <th className="px-4 py-2 uppercase font-semibold text-on-surface-variant">Nilai Input</th>
                        <th className="px-4 py-2 uppercase font-semibold text-on-surface-variant">Keterangan Kesalahan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant font-mono-data">
                      {validationErrors.map((err, idx) => (
                        <tr key={idx} className="hover:bg-error-container/10">
                          <td className="px-4 py-2.5 font-bold text-error">{err.row}</td>
                          <td className="px-4 py-2.5 text-secondary">{err.column}</td>
                          <td className="px-4 py-2.5 text-secondary">"{err.value}"</td>
                          <td className="px-4 py-2.5 text-on-surface font-sans font-medium">{err.message}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-surface-container p-3 rounded-lg flex items-center justify-between text-xs">
                  <span className="text-on-surface-variant">
                    Bagaimana Anda ingin menangani baris yang bermasalah?
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsValidating(false)}
                      className="px-3 py-1.5 border border-outline-variant bg-white rounded font-medium hover:bg-surface-container-high cursor-pointer"
                    >
                      Batal Semua
                    </button>
                    <button
                      onClick={handleProcessImport}
                      className="px-3 py-1.5 bg-primary text-white rounded font-semibold hover:bg-primary-container cursor-pointer"
                    >
                      Lewati &amp; Proses Sisanya
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
