-- CreateTable
CREATE TABLE "StorePost" (
    "id" TEXT NOT NULL,
    "storeId" TEXT NOT NULL,
    "imgId" TEXT,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "nextPostId" TEXT,
    "previousPostId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StorePost_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StorePostLangMap" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "storePostId" TEXT NOT NULL,
    "langId" TEXT NOT NULL,

    CONSTRAINT "StorePostLangMap_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StorePostComponentProduct" (
    "id" TEXT NOT NULL,
    "storePostId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,

    CONSTRAINT "StorePostComponentProduct_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StorePostComponentProductGroup" (
    "id" TEXT NOT NULL,
    "storePostId" TEXT NOT NULL,
    "productGroupId" TEXT NOT NULL,

    CONSTRAINT "StorePostComponentProductGroup_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StorePostComponentStore" (
    "id" TEXT NOT NULL,
    "storePostId" TEXT NOT NULL,
    "storeId" TEXT NOT NULL,

    CONSTRAINT "StorePostComponentStore_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StorePostComponentStorePost" (
    "id" TEXT NOT NULL,
    "storePostId" TEXT NOT NULL,
    "relatedStorePostId" TEXT NOT NULL,

    CONSTRAINT "StorePostComponentStorePost_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "StorePostLangMap_storePostId_langId_key" ON "StorePostLangMap"("storePostId", "langId");

-- CreateIndex
CREATE UNIQUE INDEX "StorePostComponentProduct_storePostId_productId_key" ON "StorePostComponentProduct"("storePostId", "productId");

-- CreateIndex
CREATE UNIQUE INDEX "StorePostComponentProductGroup_storePostId_productGroupId_key" ON "StorePostComponentProductGroup"("storePostId", "productGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "StorePostComponentStore_storePostId_storeId_key" ON "StorePostComponentStore"("storePostId", "storeId");

-- CreateIndex
CREATE UNIQUE INDEX "StorePostComponentStorePost_storePostId_relatedStorePostId_key" ON "StorePostComponentStorePost"("storePostId", "relatedStorePostId");

-- AddForeignKey
ALTER TABLE "StorePost" ADD CONSTRAINT "StorePost_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "Store"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StorePost" ADD CONSTRAINT "StorePost_imgId_fkey" FOREIGN KEY ("imgId") REFERENCES "Image"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StorePost" ADD CONSTRAINT "StorePost_nextPostId_fkey" FOREIGN KEY ("nextPostId") REFERENCES "StorePost"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StorePost" ADD CONSTRAINT "StorePost_previousPostId_fkey" FOREIGN KEY ("previousPostId") REFERENCES "StorePost"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StorePostLangMap" ADD CONSTRAINT "StorePostLangMap_storePostId_fkey" FOREIGN KEY ("storePostId") REFERENCES "StorePost"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StorePostLangMap" ADD CONSTRAINT "StorePostLangMap_langId_fkey" FOREIGN KEY ("langId") REFERENCES "Language"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StorePostComponentProduct" ADD CONSTRAINT "StorePostComponentProduct_storePostId_fkey" FOREIGN KEY ("storePostId") REFERENCES "StorePost"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StorePostComponentProduct" ADD CONSTRAINT "StorePostComponentProduct_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StorePostComponentProductGroup" ADD CONSTRAINT "StorePostComponentProductGroup_storePostId_fkey" FOREIGN KEY ("storePostId") REFERENCES "StorePost"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StorePostComponentProductGroup" ADD CONSTRAINT "StorePostComponentProductGroup_productGroupId_fkey" FOREIGN KEY ("productGroupId") REFERENCES "ProductGroup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StorePostComponentStore" ADD CONSTRAINT "StorePostComponentStore_storePostId_fkey" FOREIGN KEY ("storePostId") REFERENCES "StorePost"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StorePostComponentStore" ADD CONSTRAINT "StorePostComponentStore_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "Store"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StorePostComponentStorePost" ADD CONSTRAINT "StorePostComponentStorePost_storePostId_fkey" FOREIGN KEY ("storePostId") REFERENCES "StorePost"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StorePostComponentStorePost" ADD CONSTRAINT "StorePostComponentStorePost_relatedStorePostId_fkey" FOREIGN KEY ("relatedStorePostId") REFERENCES "StorePost"("id") ON DELETE CASCADE ON UPDATE CASCADE;
