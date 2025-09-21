import * as z from "zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Button,
  Textarea,
} from "@/components/ui";
import { PostValidation } from "@/lib/validation";
import { useToast } from "@/components/ui/use-toast";

import { useCreatePost, useUpdatePost } from "@/lib/react-query/queries";
import FileUploader from "../shared/FileUploader";
import { INewPost, IPost, IUpdatePost } from "@/types";
import Loader from "../shared/Loader";
import { useState } from "react";
import { uploadImage } from "@/lib/api/post";

type PostFormProps = {
  post?: IPost;
  action: "Create" | "Update";
};

const PostForm = ({ post, action }: PostFormProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof PostValidation>>({
    resolver: zodResolver(PostValidation),
    defaultValues: {
      caption: post ? post.caption : "",
      media: post ? post.media : [],
    },
  });

  // Queries
  const { mutateAsync: createPost, isPending: isLoadingCreate } = useCreatePost();
  const { mutateAsync: updatePost, isPending: isLoadingUpdate } = useUpdatePost();

  /**
   * Helper function to upload a file to a presigned URL
   */
  const uploadToPresignedUrl = async (url: string, file: File): Promise<boolean> => {
    try {
      const uploadRes = await fetch(url, {
        method: "PUT",
        headers: {
          'Content-Type': file.type
        },
        body: file
      });

      return uploadRes.ok;
    } catch (error) {
      console.error("Upload failed:", error);
      return false;
    }
  };

  /**
   * Separate new files (File objects) from existing URLs (strings)
   */
  const separateMediaTypes = (media: (File | string)[]) => {
    const newFiles: File[] = [];
    const existingUrls: string[] = [];

    media.forEach(item => {
      if (item instanceof File) {
        newFiles.push(item);
      } else {
        existingUrls.push(item);
      }
    });

    return { newFiles, existingUrls };
  };

  const onSubmit = async (value: z.infer<typeof PostValidation>) => {
    setIsLoading(true);

    try {
      if (action === "Create") {
        // CREATE FLOW
        // 1. Extract file extensions for new files only
        const fileExtensions = value.media
          .filter(item => item instanceof File)
          .map((file: File) => {
            const extension = file.name.split(".").pop();
            return extension || 'jpg'; // Default to jpg if no extension
          });

        // 2. Create post with extensions to get presigned URLs
        const newPost: INewPost = {
          caption: value.caption,
          media: fileExtensions,
        };

        const createResponse = await createPost(newPost);
        const { signedUrl: signedUrls, id: postId } = createResponse.data;

        // 3. Upload files to presigned URLs
        const pathMedia: string[] = [];
        const files = value.media.filter(item => item instanceof File) as File[];

        for (const [index, urlData] of signedUrls.entries()) {
          const uploadSuccess = await uploadToPresignedUrl(urlData.signedUrl, files[index]);
          
          if (!uploadSuccess) {
            throw new Error(`Upload failed for file ${files[index].name}`);
          }
          
          pathMedia.push(urlData.path);
        }

        // 4. Update post with final image paths
        await uploadImage(postId, pathMedia);

        toast({ title: "Post created successfully!" });
        navigate("/");

      } else if (action === "Update") {
        // UPDATE FLOW
        const { newFiles, existingUrls } = separateMediaTypes(value.media);
        
        // Start with existing URLs that don't need re-upload
        let finalMediaPaths: string[] = [...existingUrls];

        // If there are new files to upload
        if (newFiles.length > 0) {
          // 1. Get file extensions for new files
          const fileExtensions = newFiles.map(file => {
            const extension = file.name.split(".").pop();
            return extension || 'jpg'; // Default to jpg if no extension
          });

          // 2. Create update request to get presigned URLs for new files only
          const updatePostData: IUpdatePost = {
            caption: value.caption,
            media: finalMediaPaths, // Keep existing media as is
            new_media: fileExtensions, // Send extensions to get presigned URLs
          };

          if (!post?.id) {
            throw new Error("Post ID is required for updates");
          }

          const updateResponse = await updatePost({ 
            post: updatePostData, 
            postId: post.id 
          });

          // 3. Upload new files to presigned URLs
          const signedUrls = updateResponse.data.signedUrl;
          
          if (signedUrls.length > 0) {
            for (const [index, urlData] of signedUrls.entries()) {
              const uploadSuccess = await uploadToPresignedUrl(urlData.signedUrl, newFiles[index]);
              
              if (!uploadSuccess) {
                throw new Error(`Upload failed for file ${newFiles[index].name}`);
              }
              
              // Add the new file path to our final media paths
              finalMediaPaths.push(urlData.path);
            }
          }

          // 4. Update post with combined media paths (existing + new)
          if (!post?.id) {
            throw new Error("Post ID is required for updates");
          }
          await uploadImage(post.id, finalMediaPaths);
        } else {
          // No new files, just update caption and keep existing media
          const updatePostData: IUpdatePost = {
            caption: value.caption,
            media: finalMediaPaths, // No new files
          };

          if (!post?.id) {
            throw new Error("Post ID is required for updates");
          }

          await updatePost({ 
            post: updatePostData, 
            postId: post.id 
          });
        }

        toast({ title: "Post updated successfully!" });
        navigate("/");
      }
    } catch (error) {
      console.error(`Error ${action.toLowerCase()}ing post:`, error);
      toast({ 
        title: `Something went wrong while ${action.toLowerCase()}ing the post`,
        description: error instanceof Error ? error.message : "Please try again"
      });
    } finally {
      setIsLoading(false);
    }
  };




  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-9 w-full max-w-5xl">
        <FormField
          control={form.control}
          name="caption"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="shad-form_label">Caption</FormLabel>
              <FormControl>
                <Textarea
                  className="shad-textarea custom-scrollbar"
                  {...field}
                />
              </FormControl>
              <FormMessage className="shad-form_message" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="media"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="shad-form_label">Add Photos</FormLabel>
              <FormControl>
                <FileUploader
                  fieldChange={field.onChange}
                  media={post?.media || []}
                  multiple={true}
                />
              </FormControl>
              <FormMessage className="shad-form_message" />
            </FormItem>
          )}
        />

        <div className="flex gap-4 items-center justify-end">
          <Button
            type="button"
            className="shad-button_dark_4"
            onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button
            type="submit"
            className="shad-button_primary whitespace-nowrap"
            disabled={isLoadingCreate || isLoadingUpdate || isLoading}>
            {(isLoadingCreate || isLoadingUpdate || isLoading) && <Loader />}
            {action} Post
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default PostForm;
