'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function saveMessage(address: string, message: string, txHash: string) {
    try {
        await prisma.message.create({
            data: {
                address,
                message,
                txHash,
            },
        })
        revalidatePath('/')
        return { success: true }
    } catch (error) {
        console.error('Error saving message:', error)
        return { success: false, error }
    }
}

export async function getMessages() {
    try {
        const messages = await prisma.message.findMany({
            orderBy: {
                createdAt: 'desc',
            },
            take: 20,
        })
        return messages
    } catch (error) {
        console.error('Error feching messages:', error)
        return []
    }
}
