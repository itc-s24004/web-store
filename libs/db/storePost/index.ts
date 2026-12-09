import { db } from "../db"
import { models } from "./type"

export const model = {
    gets(storeId: string): Promise<models["model"][]> {
        return db.storePost.findMany({
            where: {
                storeId
            },
            orderBy: {
                createdAt: "desc"
            },
            select: {
                id: true,
                title: true,
                body: true,
                img: {
                    select: {
                        url: true
                    }
                },
                langMaps: {
                    select: {
                        langId: true,
                        title: true,
                        body: true
                    }
                }
            }
        })
    },
    getAll(): Promise<models["model"][]> {
        return db.storePost.findMany({
            orderBy: {
                createdAt: "desc"
            },
            select: {
                id: true,
                title: true,
                body: true,
                img: {
                    select: {
                        url: true
                    }
                },
                langMaps: {
                    select: {
                        langId: true,
                        title: true,
                        body: true
                    }
                }
            }
        })
    }
}

export const detail = {
    get(id: string): Promise<models["detail"] | null> {
        return db.storePost.findUnique({
            where: {
                id
            },
            select: {
                id: true,
                title: true,
                body: true,
                img: {
                    select: {
                        url: true
                    }
                },
                store: {
                    select: {
                        id: true,
                        name: true,
                        description: true,
                        img: {
                            select: {
                                url: true
                            }
                        },
                        langMaps: {
                            select: {
                                name: true,
                                description: true,
                                langId: true
                            }
                        }
                    }
                },
                nextPost: {
                    select: {
                        id: true,
                        title: true,
                        body: true,
                        img: {
                            select: {
                                url: true
                            }
                        },
                        langMaps: {
                            select: {
                                langId: true,
                                title: true,
                                body: true
                            }
                        }
                    }
                },
                previousPost: {
                    select: {
                        id: true,
                        title: true,
                        body: true,
                        img: {
                            select: {
                                url: true
                            }
                        },
                        langMaps: {
                            select: {
                                langId: true,
                                title: true,
                                body: true
                            }
                        }
                    }
                },
                componentProducts: {
                    select: {
                        id: true,
                        product: {
                            select: {
                                id: true,
                                name: true,
                                description: true,
                                price: true,
                                stock: true,
                                isStockAccurate: true,
                                img: {
                                    select: {
                                        url: true
                                    }
                                },
                                langMaps: {
                                    select: {
                                        name: true,
                                        description: true,
                                        langId: true
                                    }
                                }
                            }
                        }
                    }
                },
                componentProductGroups: {
                    select: {
                        id: true,
                        productGroup: {
                            select: {
                                id: true,
                                name: true,

                                img: {
                                    select: {
                                        url: true
                                    }
                                },
                                langMaps: {
                                    select: {
                                        name: true,
                                        langId: true
                                    }
                                }
                            }
                        }
                    }
                },
                componentStores: {
                    select: {
                        id: true,
                        store: {
                            select: {
                                id: true,
                                name: true,
                                description: true,
                                img: {
                                    select: {
                                        url: true
                                    }
                                },
                                langMaps: {
                                    select: {
                                        name: true,
                                        description: true,
                                        langId: true
                                    }
                                }
                            }
                        }
                    }
                },
                componentStorePosts: {
                    select: {
                        id: true,
                        storePost: {
                            select: {
                                id: true,
                                title: true,
                                body: true,
                                img: {
                                    select: {
                                        url: true
                                    }
                                },
                                langMaps: {
                                    select: {
                                        langId: true,
                                        title: true,
                                        body: true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        })
    }
}


export * as product from "./product"
export * as productGroup from "./productGroup"
export * as store from "./store"
export * as storeTopStorePost from "./storeTopStorePost"
export * as topStorePost from "./topStorePost"

export type { models } from "./type"
