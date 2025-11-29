import { useState } from 'react';
import { Upload, X, File } from 'lucide-react';

interface FileUploadProps {
  label: string;
  accept: string;
  multiple?: boolean;
  maxFiles?: number;
  value: string[];
  onChange: (urls: string[]) => void;
  helperText?: string;
}

export default function FileUpload({
  label,
  accept,
  multiple = false,
  maxFiles = 1,
  value,
  onChange,
  helperText,
}: FileUploadProps) {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);

    try {
      const fileUrls: string[] = [];

      for (let i = 0; i < Math.min(files.length, maxFiles); i++) {
        const file = files[i];
        const base64 = await fileToBase64(file);
        fileUrls.push(base64);
      }

      if (multiple) {
        onChange([...value, ...fileUrls].slice(0, maxFiles));
      } else {
        onChange([fileUrls[0]]);
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Error uploading file. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const removeFile = (index: number) => {
    const newFiles = value.filter((_, i) => i !== index);
    onChange(newFiles);
  };

  const isPDF = accept.includes('pdf');
  const isImage = accept.includes('image');

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>

      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-emerald-500 transition-colors">
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileChange}
          className="hidden"
          id={`file-upload-${label}`}
          disabled={uploading || (!multiple && value.length >= maxFiles)}
        />

        <label
          htmlFor={`file-upload-${label}`}
          className={`cursor-pointer ${
            uploading || (!multiple && value.length >= maxFiles) ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-sm text-gray-600 mb-1">
            {uploading ? 'Uploading...' : 'Click to upload'}
          </p>
          {helperText && (
            <p className="text-xs text-gray-500">{helperText}</p>
          )}
        </label>
      </div>

      {value.length > 0 && (
        <div className="mt-4 space-y-2">
          {value.map((file, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
            >
              {isImage && (
                <img
                  src={file}
                  alt={`Upload ${index + 1}`}
                  className="w-16 h-16 object-cover rounded"
                />
              )}
              {isPDF && (
                <File className="w-8 h-8 text-red-500" />
              )}
              <div className="flex-1">
                <p className="text-sm text-gray-700 truncate">
                  {isPDF ? 'PDF Document' : `Image ${index + 1}`}
                </p>
                <p className="text-xs text-gray-500">
                  {(file.length / 1024).toFixed(2)} KB
                </p>
              </div>
              <button
                onClick={() => removeFile(index)}
                className="text-red-500 hover:text-red-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
