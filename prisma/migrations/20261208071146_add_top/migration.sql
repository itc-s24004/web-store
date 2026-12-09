-- CreateTable
CREATE TABLE "TopStorePost" (
    "id" TEXT NOT NULL,
    "storePostId" TEXT NOT NULL,

    CONSTRAINT "TopStorePost_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StoreTopStorePost" (
    "id" TEXT NOT NULL,
    "storeId" TEXT NOT NULL,
    "storePostId" TEXT NOT NULL,

    CONSTRAINT "StoreTopStorePost_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TopStorePost_storePostId_key" ON "TopStorePost"("storePostId");

-- AddForeignKey
ALTER TABLE "TopStorePost" ADD CONSTRAINT "TopStorePost_storePostId_fkey" FOREIGN KEY ("storePostId") REFERENCES "StorePost"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StoreTopStorePost" ADD CONSTRAINT "StoreTopStorePost_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "Store"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StoreTopStorePost" ADD CONSTRAINT "StoreTopStorePost_storePostId_fkey" FOREIGN KEY ("storePostId") REFERENCES "StorePost"("id") ON DELETE CASCADE ON UPDATE CASCADE;
