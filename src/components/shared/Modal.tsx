import * as Dialog from '@radix-ui/react-dialog'
import { Cross2Icon } from "@radix-ui/react-icons";
import Comments from './Comments';

interface ModalProps {
	postId: number;
	commentsCount?: number;
}

const Modal = ({ postId, commentsCount = 0 }: ModalProps) => {
	return (
		<Dialog.Portal>
			<Dialog.Overlay className="DialogOverlay backdrop-blur-sm" />
			<Dialog.Content className="DialogContent flex flex-col max-h-[90vh] sm:max-h-[85vh] w-[100vw] sm:w-[95vw] max-w-lg">
				{/* Header */}
				<div className="flex items-center justify-between border-b border-dark-4 pb-3 sm:pb-4 mb-3 sm:mb-4 px-3 sm:px-0">
					<Dialog.Title className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
						<svg className="w-4 h-4 sm:w-5 sm:h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
						</svg>
						<span className="hidden sm:inline">Comments</span>
						<span className="sm:hidden">Comments</span>
						{commentsCount > 0 && (
							<span className="bg-dark-4 text-light-3 text-xs px-2 py-0.5 sm:py-1 rounded-full">
								{commentsCount}
							</span>
						)}
					</Dialog.Title>

					<Dialog.Close asChild className='cursor-pointer'>
						<button
							className="w-8 h-8 rounded-full bg-dark-4 hover:bg-dark-3 flex items-center justify-center transition-colors"
							aria-label="Close"
						>
							<Cross2Icon className="w-4 h-4 text-light-2" />
						</button>
					</Dialog.Close>
				</div>

				{/* Comments Content */}
				<div className="flex-1 min-h-0 px-3 sm:px-0">
					<Comments postId={postId} />
				</div>
			</Dialog.Content>
		</Dialog.Portal>
	)
}

export default Modal