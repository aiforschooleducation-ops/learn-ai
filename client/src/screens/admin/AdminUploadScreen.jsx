import { useState } from 'react';
import { adminApi } from '../../api/admin.api.js';
import AdminLayout from './AdminLayout.jsx';
import Button from '../../components/Button.jsx';

export default function AdminUploadScreen() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleUpload() {
    if (!file) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const data = await adminApi.uploadStudents(file);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AdminLayout>
      <div className="px-8 py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Upload Students</h1>
          <p className="text-slate-500 mt-1">Import your class roster from a CSV file. Credentials are auto-generated.</p>
        </div>

        {/* Instructions */}
        <div className="bg-brand-50 border border-brand-100 rounded-2xl p-5 mb-6 text-sm text-brand-800">
          <p className="font-semibold mb-2">CSV Format</p>
          <p className="font-mono text-xs bg-white/60 rounded-lg px-3 py-2 border border-brand-100 inline-block">
            display_name,class_id<br/>
            Arjun Sharma,1<br/>
            Priya Verma,1
          </p>
          <p className="mt-2 text-brand-600">Required columns: <code className="font-mono">display_name</code> and <code className="font-mono">class_id</code></p>
        </div>

        {/* Upload area */}
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center mb-4 hover:border-brand-300 transition-colors">
          <div className="text-4xl mb-3">📂</div>
          <p className="text-slate-600 font-medium mb-1">Drop your CSV file here</p>
          <p className="text-slate-400 text-sm mb-4">or click to browse</p>
          <input
            type="file"
            accept=".csv"
            onChange={e => { setFile(e.target.files[0]); setResult(null); }}
            className="block mx-auto text-sm text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-brand-50 file:text-brand-700 file:font-semibold hover:file:bg-brand-100 cursor-pointer"
          />
          {file && <p className="mt-3 text-sm font-medium text-brand-600">📄 {file.name}</p>}
        </div>

        <Button onClick={handleUpload} disabled={!file || loading} size="lg">
          {loading ? 'Uploading…' : 'Upload & Generate Credentials'}
        </Button>

        {error && (
          <div className="mt-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{error}</div>
        )}

        {result && (
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-3 bg-green-50 border border-green-100 rounded-xl px-5 py-4">
              <span className="text-2xl">✅</span>
              <p className="font-semibold text-green-800">
                {result.created} student{result.created !== 1 ? 's' : ''} created
                {result.errors?.length > 0 && <span className="ml-2 text-amber-700">· {result.errors.length} errors</span>}
              </p>
            </div>

            {result.errors?.length > 0 && (
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-sm">
                <p className="font-semibold text-amber-800 mb-2">Row Errors</p>
                {result.errors.map((e, i) => (
                  <p key={i} className="text-amber-700">Row {e.row}: {e.reason}</p>
                ))}
              </div>
            )}

            {result.credentials?.length > 0 && (
              <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="font-bold text-slate-900">Generated Credentials</h2>
                  <span className="text-xs text-amber-600 bg-amber-50 border border-amber-100 px-3 py-1 rounded-full font-semibold">⚠️ Save these now — shown once only</span>
                </div>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                      <th className="text-left px-6 py-3 font-semibold text-slate-600">Name</th>
                      <th className="text-left px-6 py-3 font-semibold text-slate-600">Username</th>
                      <th className="text-left px-6 py-3 font-semibold text-slate-600">Password</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {result.credentials.map((c, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="px-6 py-3 font-medium text-slate-900">{c.displayName}</td>
                        <td className="px-6 py-3"><code className="text-xs bg-slate-100 px-2 py-1 rounded">{c.username}</code></td>
                        <td className="px-6 py-3"><code className="text-xs bg-slate-100 px-2 py-1 rounded">{c.password}</code></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
