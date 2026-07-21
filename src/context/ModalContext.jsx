import { createContext, useContext, useState, useCallback } from 'react'

const ModalContext = createContext(null)

/**
 * Provides `openModalId`, `openModal(id)`, and `closeModal()` to the subtree.
 * Also locks <body> scroll while a modal is open.
 */
export function ModalProvider({ children }) {
    const [openModalId, setOpenModalId] = useState(null)

    const openModal = useCallback(id => {
        setOpenModalId(id)
        document.body.style.overflow = 'hidden'
    }, [])

    const closeModal = useCallback(() => {
        setOpenModalId(null)
        document.body.style.overflow = ''
    }, [])

    return (
        <ModalContext.Provider value={{ openModalId, openModal, closeModal }}>
            {children}
        </ModalContext.Provider>
    )
}

/**
 * @returns {{ openModalId: string|null, openModal: (id:string)=>void, closeModal: ()=>void }}
 */
export function useModalContext() {
    const ctx = useContext(ModalContext)
    if (!ctx) throw new Error('useModalContext must be used inside <ModalProvider>')
    return ctx
}
