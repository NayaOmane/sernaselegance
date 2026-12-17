import type { DocumentActionComponent } from "sanity";

export const InventoryAction: DocumentActionComponent = (props) => {
  const productId = props.published?.productId;
  const validId = typeof productId === "string" && /^[a-z0-9-]+$/.test(productId);

  return {
    label: "Manage inventory",
    disabled: !validId,
    onHandle: () => {
      if (validId) {
        const url = new URL("https://shopsernas.com/api/internal/inventory");
        url.searchParams.set("view", "panel");
        url.searchParams.set("productId", productId);
        window.open(url.toString(), "_blank", "noopener,noreferrer");
      }
      props.onComplete();
    },
  };
};
