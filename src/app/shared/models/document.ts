export type FileType = 'PDF' | 'JPEG' | 'PNG' | 'WEBP';

export interface Document {
  id: number;
  fileName: string;
  fileSize: number;
  fileType: FileType;
  uploadedAt: string;
  downloadUrl: string;
}
