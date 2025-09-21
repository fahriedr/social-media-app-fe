# PostForm Usage Guide

## Overview
The `PostForm` component now supports both creating new posts and updating existing posts with proper image management using Supabase storage and presigned URLs.

## Create Post Flow

1. **User input**: User adds caption and selects image files
2. **Form submission**: App extracts file extensions from selected files
3. **API call**: App calls backend API to create post record and get presigned URLs
4. **File upload**: App uploads files directly to Supabase storage using presigned URLs
5. **Update database**: App calls API to update post with final image paths

```typescript
// Create flow - only handles File objects
const fileExtensions = value.media
  .filter(item => item instanceof File)
  .map((file: File) => file.name.split(".").pop());
```

## Update Post Flow

The update flow intelligently handles mixed media types:

### Scenario 1: User keeps existing images and adds new ones
- **Existing images**: Kept as URL strings (no re-upload needed)
- **New images**: Uploaded as File objects to get presigned URLs

### Scenario 2: User removes some images and adds new ones
- **Removed images**: Automatically excluded from final media array
- **Existing images**: Preserved as URL strings
- **New images**: Uploaded as File objects

### Scenario 3: User only changes caption
- **No new files**: Update caption without touching media
- **Existing images**: All preserved

```typescript
// Update flow - separates File objects from URL strings
const separateMediaTypes = (media: (File | string)[]) => {
  const newFiles: File[] = [];
  const existingUrls: string[] = [];

  media.forEach(item => {
    if (item instanceof File) {
      newFiles.push(item);        // New files to upload
    } else {
      existingUrls.push(item);    // Existing URLs to keep
    }
  });

  return { newFiles, existingUrls };
};
```

## Key Features

### Mixed Media Handling
- ✅ Supports both `File` objects (new uploads) and `string` URLs (existing images)
- ✅ Only uploads new files to reduce unnecessary API calls
- ✅ Preserves existing image URLs without re-uploading

### Error Handling
- ✅ Validates file extensions with fallback to 'jpg'
- ✅ Proper error messages for failed uploads
- ✅ Type-safe post ID validation for updates

### Performance Optimizations
- ✅ Only requests presigned URLs for new files
- ✅ Parallel file uploads where possible
- ✅ Minimal API calls for update scenarios

## Backend API Requirements

Your backend should support:

1. **Create endpoint**: Returns presigned URLs based on file extensions
2. **Update endpoint**: Returns presigned URLs for new files only
3. **Image update endpoint**: Updates post with final image paths

## Usage Examples

### Create New Post
```tsx
<PostForm action="Create" />
```

### Update Existing Post
```tsx
<PostForm action="Update" post={existingPost} />
```

The component automatically handles the different flows based on the `action` prop and intelligently manages media uploads based on whether items are File objects or URL strings.