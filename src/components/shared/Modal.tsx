import * as Dialog from '@radix-ui/react-dialog'
import { Cross2Icon } from "@radix-ui/react-icons";

const Modal = () => {
    return (
        <Dialog.Portal>
            <Dialog.Overlay className="DialogOverlay" />
            <Dialog.Content className="DialogContent flex flex-col">
                <Dialog.Title className="DialogTitle text-center text-white border-b-[1px] pb-2">Comments</Dialog.Title>
                <Dialog.Description className="DialogDescription">
                    Make changes to your profile here. Click save when you're done.
                </Dialog.Description>
                <Dialog.Close asChild className='cursor-pointer'>
                    <button className="IconButton" aria-label="Close">
                        <Cross2Icon />
                    </button>
                </Dialog.Close>
            </Dialog.Content>
        </Dialog.Portal>
    )
}

export default Modal