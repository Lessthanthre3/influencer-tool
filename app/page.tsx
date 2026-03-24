import { UploadZone } from "@/components/upload-zone";

export default function UploadPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Upload Your Content
        </h1>
        <p className="text-muted-foreground">
          Drop your photos and let AI tell you what to post
        </p>
      </div>
      <UploadZone />
    </div>
  );
}
