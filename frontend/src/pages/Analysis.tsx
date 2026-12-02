import { useState } from 'react';

import UploadForm from '../features/upload/UploadForm';

export default function Analysis() {
  const [selectedImage, setSelectedImage] = useState<{ name: string; data: string | null } | null>(
    null,
  );

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage({
          name: file.name,
          data: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <main className='flex-grow w-full max-w-7xl mx-auto px-6 py-8 md:py-12'>
      <input
        type='file'
        id='file-upload'
        className='hidden'
        accept='image/*'
        onChange={handleImageChange}
      />

      <UploadForm
        image={selectedImage}
        onPress={() => document.getElementById('file-upload')?.click()}
      />
    </main>
  );
}
