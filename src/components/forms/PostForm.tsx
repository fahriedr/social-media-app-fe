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
import { useUserContext } from "@/context/AuthContext";
import { useCreatePost, useUpdatePost } from "@/lib/react-query/queries";
import FileUploader from "../shared/FileUploader";
import { INewPost, IPost, IUpdatePost } from "@/types";
import Loader from "../shared/Loader";
import { useEffect, useState } from "react";
import { uploadFileHelper } from "@/lib/supabase/upload-file-helper";
import { uploadImage } from "@/lib/api/post";

type PostFormProps = {
  post?: INewPost | IPost;
  action: "Create" | "Update";
};

type EditableImage = File | string

const PostForm = ({ post, action }: PostFormProps) => {

  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useUserContext()
  const [isLoading, setIsLoading] = useState(false)

  const userId: number = +user.id

  const form = useForm<z.infer<typeof PostValidation>>({
    resolver: zodResolver(PostValidation),
    defaultValues: {
      caption: post ? post.caption : "",
      media: post ? post.media : [],
    },
  });

  const images = form.watch("media")

  console.log(images, "images")

  // Query
  const { mutateAsync: createPost, isPending: isLoadingCreate } =
    useCreatePost();
  const { mutateAsync: updatePost, isPending: isLoadingUpdate } =
    useUpdatePost();

  const uploadMedia = async (url: string, file: File) => {

    const uploadRes = await fetch(url, {
      method: "PUT",
      headers: {
        'Content-Type': file.type
      },
      body: file
    })

    if (!uploadRes) {
      toast({ title: "Something went wrong" })

      return false
    }

    return true
  }

  // Handler

  const onSubmit = async (value: z.infer<typeof PostValidation>) => {
    const images = form.watch("media");
    setIsLoading(true);

    try {
      if (action === "Create") {
        // Create flow (unchanged)
        const media = value.media.map((data) => data.name?.split(".").pop());
        const post: INewPost = {
          caption: value.caption,
          media: media,
        };

        const res = await createPost(post);

        const signedUrls = res.data.signedUrl;
        const pathMedia: string[] = [];

        for (const [index, data] of signedUrls.entries()) {
          const uploadRes = await uploadMedia(data.signedUrl, images[index]);

          if(!uploadRes) throw new Error("Upload failed")
          pathMedia.push(data.path);
        }

        await uploadImage(res.data.id, pathMedia);

        toast({ title: "Post created successfully!" });
        navigate("/");
      } else if (action === "Update") {
        // Update flow
        const existingMedia = post?.media; // Old media URLs from the post
        const newMedia: File[] = []; // For new files to be uploaded
        const finalMediaPaths: string[] = []; // Final media paths to be sent to the backend

        // Separate new files (File type) and keep existing URLs
        for (const item of value.media) {
          if (item instanceof File) {
            newMedia.push(item);
          } else {
            finalMediaPaths.push(item); // Existing URL, no need to re-upload
          }
        }

        // Request signed URLs for the new files
        if (newMedia.length > 0) {

          

          const postUpdate: IUpdatePost = {
            caption: value.caption,
            media: uploadFiles
          }

          const res = await updatePost({ post: postUpdate, postId: post?.id as number });
          const signedUrls = res.data.signedUrl;

          for (const [index, data] of signedUrls.entries()) {
            const uploadRes = await uploadMedia(data.signedUrl, newMedia[index]);
            finalMediaPaths.push(data.path); // Add uploaded file path to final list
          }
        }

        // Update the post with the new and existing media
        const updatedPost = {
          id: post.id,
          caption: value.caption,
          media: finalMediaPaths, // Combine old URLs and new file paths
        };

        await updatePost(updatedPost);
        toast({ title: "Post updated successfully!" });
      }
    } catch (error) {
      console.error("Error updating post:", error);
      toast({ title: "Something went wrong, please try again" });
    } finally {
      setIsLoading(false);
    }
  };

  // const onSubmit = async (value: z.infer<typeof PostValidation>) => {

  //   const images = form.watch("media")

  //   setIsLoading(true)

  //   if (action === "Create") {

  //     const media = value.media.map(data => data.name?.split(".").pop())

  //     const post: INewPost = {
  //       caption: value.caption,
  //       media: media
  //     }

  //     const res = await createPost(post)

  //     const signedUrls = res.data.signedUrl

  //     const pathMedia: string[] = []

  //     for (const [index, data] of signedUrls.entries()) {

  //       const uploadRes = await uploadMedia(data.signedUrl, images[index])

  //       pathMedia.push(data.path)
  //     }

  //     const updateMedia = await uploadImage(res.data.id, pathMedia)

  //     console.log(updateMedia)

  //   } else {

  //   }

  //   setIsLoading(false)

  // }

  // navigate("/");

  // setIsLoading(true)

  // const uploadFiles = await uploadMedia(value)

  // if (!uploadFiles || uploadFiles.length === 0) {
  //   toast({
  //     title: "Upload failed. Please try again.",
  //   });
  //   setIsLoading(false)
  // }

  // if (action === "Create") {
  //   const post: INewPost = {
  //     caption: value.caption,
  //     media: uploadFiles
  //   }

  //   const newPost = await createPost(post)

  //   if (!newPost) {
  //     toast({
  //       title: `${action} post failed. Please try again.`,
  //     });
  //   }
  //   navigate("/");

  // } else {
  //   // Update
  //   const postUpdate: IUpdatePost = {
  //     caption: value.caption,
  //     media: uploadFiles
  //   }

  //   const updatedPost = await updatePost({post: postUpdate, postId: post?.id as number})

  //   if (!updatedPost) {
  //     toast({
  //       title: `${action} post failed. Please try again.`,
  //     });
  //   }
  //   setIsLoading(false)
  // }

  // setIsLoading(false)
  // navigate("/");
  // };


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
                  media={post?.media.map(data => data) || []}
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
