import { Prisma } from "@/libs/generated/prisma/client";

type Model = Prisma.StorePostGetPayload<{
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
}>


type Model_Detail = Prisma.StorePostGetPayload<{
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
}>



export type models = {
    model: Model,
    detail: Model_Detail
}