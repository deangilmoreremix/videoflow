import React, { useState } from 'react';
import { Card, Button, Input, TextArea, Badge } from '../components/ui/Shared';
import { api } from '../services/api';
import { Upload, FileSpreadsheet, ArrowRight, Check } from 'lucide-react';

export const BulkGenerate = () => {
  const [step, setStep] = useState(1);
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [csvData, setCsvData] = useState<{ headers: string[]; rowCount: number } | null>(null);
  const [template, setTemplate] = useState("Hi {{FirstName}}, I noticed that {{Company}} is looking for...");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCsvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIsProcessing(true);
      const file = e.target.files[0];
      setCsvFile(file);
      const data = await api.bulk.uploadCsv(file);
      setCsvData(data);
      setIsProcessing(false);
      setStep(2);
    }
  };

  const insertVariable = (header: string) => {
    setTemplate(prev => `${prev} {{${header}}} `);
  };

  const handleStartJob = async () => {
    setIsProcessing(true);
    await api.bulk.startJob("New Bulk Campaign", csvData?.rowCount || 0);
    setIsProcessing(false);
    setStep(4);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Bulk Generation</h1>
        <p className="text-slate-400">Create personalized videos for hundreds of leads at once.</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className={`h-1 rounded-full ${step >= i ? 'bg-teal-500' : 'bg-slate-700'}`} />
        ))}
      </div>

      {step === 1 && (
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-8 flex flex-col items-center justify-center text-center space-y-4 border-dashed border-2 border-slate-700 bg-transparent">
            <div className="h-16 w-16 bg-slate-800 rounded-full flex items-center justify-center">
              <FileSpreadsheet className="h-8 w-8 text-teal-400" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white">Upload CSV</h3>
              <p className="text-sm text-slate-400 mt-1">Must contain headers</p>
            </div>
            <label className="w-full">
               <Button className="w-full" disabled={isProcessing} onClick={() => document.getElementById('csvInput')?.click()}>
                 {isProcessing ? 'Analyzing...' : 'Select CSV File'}
               </Button>
               <input id="csvInput" type="file" className="hidden" accept=".csv" onChange={handleCsvUpload} />
            </label>
          </Card>

          <Card className="p-8">
            <h3 className="text-lg font-medium text-white mb-4">CSV Guidelines</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-teal-500 mt-0.5" />
                Ensure the first row contains headers (e.g., FirstName, Company).
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-teal-500 mt-0.5" />
                Avoid special characters in headers.
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-teal-500 mt-0.5" />
                Max 1000 rows per batch.
              </li>
            </ul>
            <div className="mt-8 p-4 bg-slate-900 rounded-lg font-mono text-xs text-slate-400">
              FirstName,Company,Website<br/>
              John,Acme Corp,acme.com<br/>
              Sarah,TechStart,techstart.io
            </div>
          </Card>
        </div>
      )}

      {step === 2 && csvData && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-white">Review Data</h3>
            <Badge variant="success">{csvData.rowCount} Rows Found</Badge>
          </div>
          <div className="bg-slate-900 rounded-lg p-4 mb-6 overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="border-b border-slate-800 text-slate-500">
                <tr>
                  {csvData.headers.map(h => <th key={h} className="pb-2 pr-4 font-medium">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {csvData.headers.map(h => <td key={h} className="py-2 pr-4 text-slate-400 italic">Sample Data</td>)}
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex justify-end gap-4">
            <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
            <Button onClick={() => setStep(3)}>Continue to Template</Button>
          </div>
        </Card>
      )}

      {step === 3 && csvData && (
        <Card className="p-6">
           <h3 className="text-lg font-medium text-white mb-4">Create Script Template</h3>
           <p className="text-sm text-slate-400 mb-4">Click on a variable to insert it into your script.</p>
           
           <div className="flex flex-wrap gap-2 mb-4">
             {csvData.headers.map(header => (
               <button 
                key={header}
                onClick={() => insertVariable(header)}
                className="px-3 py-1 rounded-md bg-slate-700 text-teal-400 text-xs font-mono hover:bg-slate-600 transition-colors"
               >
                 {`{{${header}}}`}
               </button>
             ))}
           </div>

           <TextArea 
             value={template}
             onChange={(e) => setTemplate(e.target.value)}
             className="h-48 font-mono text-base"
           />

           <div className="mt-4 p-4 bg-slate-900 rounded-lg border border-slate-800">
             <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider">Preview (Row 1)</p>
             <p className="text-slate-300">
               {template.replace(/{{FirstName}}/g, "John").replace(/{{Company}}/g, "Acme Corp").replace(/{{.*?}}/g, "[Value]")}
             </p>
           </div>

           <div className="flex justify-end gap-4 mt-6">
            <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
            <Button onClick={handleStartJob} isLoading={isProcessing}>Start Generation Loop</Button>
          </div>
        </Card>
      )}

      {step === 4 && (
        <div className="text-center py-12">
          <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-teal-500/10 animate-pulse">
            <ArrowRight className="h-10 w-10 text-teal-500" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Bulk Job Started</h2>
          <p className="text-slate-400 max-w-md mx-auto mb-8">
            We are processing {csvData?.rowCount} videos in the background. 
            You can close this window or track progress in the dashboard.
          </p>
          <Button size="lg" onClick={() => window.location.hash = '#/'}>Go to Dashboard</Button>
        </div>
      )}
    </div>
  );
};