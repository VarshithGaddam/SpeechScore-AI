import React, { useRef } from 'react';
import { Box, Button, Typography } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

function FileUpload({ onFileSelect, label = "Upload Audio File" }) {
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current.click();
  };

  return (
    <Box sx={{ textAlign: 'center', my: 3 }}>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="audio/*"
        style={{ display: 'none' }}
      />
      <Button
        variant="outlined"
        size="large"
        startIcon={<CloudUploadIcon />}
        onClick={handleClick}
        sx={{ py: 2, px: 4 }}
      >
        {label}
      </Button>
      <Typography variant="caption" display="block" sx={{ mt: 1 }} color="text.secondary">
        Supported formats: MP3, WAV, M4A, FLAC, OGG (Max 50MB)
      </Typography>
    </Box>
  );
}

export default FileUpload;
