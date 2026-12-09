import { db } from "@/libs/db/db";

export async function get(email: string) {
    const now = new Date();
    
    const user = await db.user.findUnique({
        where: {
            email
        },
        select: {
            isAdmin: true,
            lockTime: true
        }
    });

    return user ? {
        ...user,
        isLock: user.lockTime > now
    } : null
}


export async function getDetail(email: string, updateGet: boolean = false) {
    const now = new Date();
    
    const user = await db.user.findUnique({
        where: {
            email
        },
        select: {
            isAdmin: true,
            isStaff: true,
            lockTime: true,

            subscribe_endpoint: true,
            subscribe_authKey: true,
            subscribe_p256dh: true
        }
    });

    return user ? {
        ...user,
        isLock: user.lockTime > now
    } : null
}


export async function checkStaff(email: string, storeId: string) {
    const now = new Date();


    const user = await db.user.findUnique({
        where: {
            email
        },
        select: {
            isAdmin: true,
            lockTime: true,
            staffs: {
                where: {
                    storeId
                },
                select: {
                    storeId: true,
                    isOwner: true
                }
            }
        }
    });

    const staff = user?.staffs.find(s => s.storeId === storeId);

    return user ? {
        ...user,
        isLock: user.lockTime > now,
        isStaff: staff !== undefined,
        isOwner: staff ? staff.isOwner : false
    } : null
}

export async function check(email: string) {
    const now = new Date();

    const user = await db.user.findUnique({
        where: {
            email
        },
        select: {
            isAdmin: true,
            lockTime: true
        }
    });

    return user ? {
        ...user,
        isLock: user.lockTime > now
    } : null
}


export async function firstAdmin(email: string) {
    const adminCount = await db.user.count({
        where: {
            isAdmin: true
        }
    });

    if (adminCount === 0) {
        await db.user.update({
            where: {
                email
            },
            data: {
                isAdmin: true
            }
        });
    }
}