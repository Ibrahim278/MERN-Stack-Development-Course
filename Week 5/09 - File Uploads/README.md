# File Uploads with Express and Multer

This lesson accepts one PNG or JPEG image in the `image` multipart form field.
Multer's `diskStorage` writes the upload with a 2 MB limit. The controller
checks the image signature, and Multer saves the file with a random filename
in the local `uploads/` directory. Uploaded files are not served publicly by
this example.

The `POST /upload/photos` route accepts up to five PNG or JPEG images in
repeated `photos` multipart fields, with the same per-file size and signature
checks.

## Run

```bash
npm install
npm start
```

The server listens on port `3000` by default. To upload an image, run:

```bash
curl -F "image=@/path/to/image.png" http://localhost:3000/api/uploads/image
```

For multiple photos, repeat the `photos` field:

```bash
curl -F "photos=@/path/to/first.png" \
     -F "photos=@/path/to/second.jpg" \
     http://localhost:3000/upload/photos
```

The server returns the original filename and generated storage filename. The
original name is treated as display metadata only; it is never used to build
the storage path.

## Safety notes

- Only one file up to 2 MB is accepted per request.
- The MIME type is checked before storage, then the PNG/JPEG signature is
  checked after Multer writes the file. Files with an invalid signature are
  removed. Signature checks alone are not full image decoding; production
  systems should validate file contents with a trusted parser.
- A random server-generated filename prevents user-controlled paths from
  becoming storage paths.
- `uploads/` is ignored by Git. Avoid serving user uploads from the same
  origin without access controls; production systems should also consider
  malware scanning, quotas, and storage outside the application web root.
