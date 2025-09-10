import * as InAppPurchases from "expo-in-app-purchases";

export async function connectIAP() {
  await InAppPurchases.connectAsync();
}

export async function getProducts() {
  const { responseCode, results } = await InAppPurchases.getProductsAsync([
    "pack_foodie",
    "pack_kindness",
    "pack_creativity",
  ]);
  if (responseCode === InAppPurchases.IAPResponseCode.OK) return results;
  return [];
}

export async function buyProduct(productId: string) {
  await InAppPurchases.purchaseItemAsync(productId);
}
