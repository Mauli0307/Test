// import React, { useState, useEffect } from "react";
// import {
//   FormLayout,
//   TextField,
//   Button,
//   Card,
//   Tag,
//   Page,
//   DataTable,
//   Spinner,
// } from "@shopify/polaris";

// export default function SubProductManager() {
//   const [view, setView] = useState("list");
//   const [bundles, setBundles] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const [mainProduct, setMainProduct] = useState(null);
//   const [subProducts, setSubProducts] = useState([]);
//   const [editingBundleId, setEditingBundleId] = useState(null);

//   const apiFetch = (path, options = {}) =>
//     fetch(`${window.location.origin}/api${path}`, options);

//   const fetchBundles = async () => {
//     setLoading(true);
//     try {
//       const res = await apiFetch("/get-bundles");
//       const data = await res.json();
//       const simplifiedBundles = (data.bundles || []).map((bundle) => ({
//         ...bundle,
//         main_product_id: JSON.parse(bundle.main_product_id),
//         bundle_products_ids: JSON.parse(bundle.bundle_products_ids || "[]"),
//       }));
//       setBundles(simplifiedBundles);
//     } catch (error) {
//       console.error("Error fetching bundles:", error);
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchBundles();
//   }, []);

//   const handleEdit = (bundle) => {
//     setMainProduct(bundle.main_product_id);
//     setSubProducts(bundle.bundle_products_ids);
//     setEditingBundleId(bundle.id);
//     setView("edit");
//   };

//   const handleDelete = async (id) => {
//     if (!confirm("Are you sure you want to delete this bundle?")) return;

//     try {
//       const res = await apiFetch(`/delete-bundle/${id}`, { method: "DELETE" });
//       const data = await res.json();
//       if (data.success) {
//         setBundles((prev) => prev.filter((b) => b.id !== id));
//         alert("Bundle deleted successfully");
//       } else {
//         alert("Failed to delete bundle");
//       }
//     } catch (error) {
//       console.error(error);
//       alert("Error deleting bundle");
//     }
//   };

//   const handleCreateNew = () => {
//     setMainProduct(null);
//     setSubProducts([]);
//     setEditingBundleId(null);
//     setView("edit");
//   };

//   const handleSelectMainProduct = async () => {
//     try {
//  const excludeIds = [
//         mainProduct.id
//       ].map((id) => id.replace("gid://shopify/Product/", ""));

   
//       const exclusionQuery = excludeIds.map((id) => `-id:${id}`).join(" ");
//       const picker = await shopify.resourcePicker({
//         type: "product",
//         multiple: false,
//         filter: { variants: false, query:exclusionQuery},
      
//       });

//       if (picker && picker.length > 0) {
//         const selected = picker[0];
//         setMainProduct({
//           id: selected.id,
//           title: selected.title,
//           handle: selected.handle,
//           image: selected.images?.[0]?.originalSrc || null,
//         });
      
//         setSubProducts([]); 
//       }
//     } catch (error) {
//       console.error("Error selecting main product:", error);
//     }
//   };

//   const handleAddSubProducts = async () => {
//     if (!mainProduct) return alert("Select a main product first.");

//     try {
     
//       const excludeIds = [
//         mainProduct.id
//       ].map((id) => id.replace("gid://shopify/Product/", ""));

   
//       const exclusionQuery = excludeIds.map((id) => `-id:${id}`).join(" ");

//       const picker = await shopify.resourcePicker({
//         type: "product",
//         multiple: true,
//         filter: { variants: false, query: exclusionQuery },
//         selectionIds: subProducts.map((p) => ({ id: p.id })),
//       });

//       if (picker && picker.length > 0) {
//         const updatedSubProducts = picker.map((p) => ({
//           id: p.id,
//           title: p.title,
//           handle: p.handle,
//           image: p.images?.[0]?.originalSrc || null,
//         }));

//         setSubProducts(updatedSubProducts);
//       }
//     } catch (error) {
//       console.error("Error selecting sub-products:", error);
//     }
//   };

//   const handleRemoveSubProduct = (id) =>
//     setSubProducts((prev) => prev.filter((p) => p.id !== id));

//   const handleSave = async () => {
//     if (!mainProduct) return alert("Select a main product first.");
//     setLoading(true);

//     try {
//       const response = await apiFetch("/save-metafield", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           bundleId: editingBundleId,
//           mainproduct: mainProduct,
//           bundleProducts: subProducts,
//         }),
//       });

//       const result = await response.json();
//       if (result.success) {
//         alert("Bundle saved successfully!");
//         setView("list");
//         fetchBundles();
//       } else {
//         alert("Error saving bundle: " + JSON.stringify(result.errors));
//       }
//     } catch (error) {
//       console.error(error);
//       alert("Error saving bundle");
//     }

//     setLoading(false);
//   };

//   if (view === "list") {
//     return (
//       <Page title="Product Bundles">
//         {loading ? (
//           <Spinner />
//         ) : (
//           <Card sectioned>
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 marginBottom: "16px",
//               }}
//             >
//               <h3>Bundles</h3>
//               <Button primary onClick={handleCreateNew}>
//                 Create New Bundle
//               </Button>
//             </div>

//             <DataTable
//               columnContentTypes={["text", "text", "text"]}
//               headings={["Title", "Product Count", "Actions"]}
//               rows={bundles.map((bundle) => [
//                 bundle.main_product_id.title,
//                 bundle.bundle_products_ids.length,
//                 <div style={{ display: "flex", gap: 8 }}>
//                   <Button plain onClick={() => handleEdit(bundle)}>Edit</Button>
//                   <Button plain destructive onClick={() => handleDelete(bundle.id)}>Delete</Button>
//                 </div>,
//               ])}
//             />
//           </Card>
//         )}
//       </Page>
//     );
//   }

 
//   return (
//     <Page
//       title={mainProduct ? "Edit Bundle" : "Create New Bundle"}
//       backAction={{ content: "Back", onAction: () => setView("list") }}
//     >
//       <FormLayout>
//         <TextField
//           label="Main Product"
//           value={mainProduct ? mainProduct.title : ""}
//           onChange={() => {}}
//           autoComplete="off"
//           onFocus={handleSelectMainProduct}
//           placeholder="Click to select main product"
//         />

//         {mainProduct && (
//           <Card sectioned>
//             <strong>Main Product:</strong>
//             <Tag>{mainProduct.title}</Tag>

//             {subProducts.length > 0 && (
//               <div style={{ marginTop: 8 }}>
//                 <strong>Sub Products:</strong>
//                 <div
//                   style={{
//                     display: "flex",
//                     flexWrap: "wrap",
//                     gap: 8,
//                     marginTop: 4,
//                   }}
//                 >
//                   {subProducts.map((sub) => (
//                     <Tag
//                       key={sub.id}
//                       onRemove={() => handleRemoveSubProduct(sub.id)}
//                     >
//                       {sub.title}
//                     </Tag>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </Card>
//         )}

//         {mainProduct && (
//           <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
//             <Button onClick={handleAddSubProducts}>Add Products</Button>
//             <Button onClick={handleSave} primary loading={loading}>
//               Save
//             </Button>
//           </div>
//         )}
//       </FormLayout>
//     </Page>
//   );
// }

import React, { useState, useEffect } from "react";
import {
  FormLayout,
  TextField,
  Button,
  Card,
  Tag,
  Page,
  DataTable,
  Spinner,
} from "@shopify/polaris";

export default function SubProductManager() {
  const [view, setView] = useState("list");
  const [bundles, setBundles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mainProduct, setMainProduct] = useState(null);
  const [subProducts, setSubProducts] = useState([]);
  const [editingBundleId, setEditingBundleId] = useState(null);
  const [usedMainProductIds, setUsedMainProductIds] = useState([]); 

  const apiFetch = (path, options = {}) =>
    fetch(`${window.location.origin}/api${path}`, options);

  const fetchBundles = async () => {
    setLoading(true);
    try {
      const res = await apiFetch("/get-bundles");
      const data = await res.json();
      const simplifiedBundles = (data.bundles || []).map((bundle) => ({
        ...bundle,
        main_product_id: JSON.parse(bundle.main_product_id),
        bundle_products_ids: JSON.parse(bundle.bundle_products_ids || "[]"),
      }));
      setBundles(simplifiedBundles);

   
      const usedIds = simplifiedBundles.map(
        (b) => b.main_product_id?.id
      ).filter(Boolean);
      setUsedMainProductIds(usedIds);
    } catch (error) {
      console.error("Error fetching bundles:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBundles();
  }, []);

  const handleEdit = (bundle) => {
    setMainProduct(bundle.main_product_id);
    setSubProducts(bundle.bundle_products_ids);
    setEditingBundleId(bundle.id);
    setView("edit");
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this bundle?")) return;

    try {
      const res = await apiFetch(`/delete-bundle/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setBundles((prev) => prev.filter((b) => b.id !== id));
        alert("Bundle deleted successfully");
        fetchBundles(); 
      } else {
        alert("Failed to delete bundle");
      }
    } catch (error) {
      console.error(error);
      alert("Error deleting bundle");
    }
  };

  const handleCreateNew = () => {
    setMainProduct(null);
    setSubProducts([]);
    setEditingBundleId(null);
    setView("edit");
  };

  const handleSelectMainProduct = async () => {
    try {

      let excludeIds = [...usedMainProductIds];

      if (editingBundleId && mainProduct?.id) {
        excludeIds = excludeIds.filter((id) => id !== mainProduct.id);
      }

      const exclusionQuery = excludeIds
        .map((gid) => `-id:${gid.replace("gid://shopify/Product/", "")}`)
        .join(" ");

      const picker = await shopify.resourcePicker({
        type: "product",
        multiple: false,
        filter: { variants: false, query: exclusionQuery },
      });

      if (picker && picker.length > 0) {
        const selected = picker[0];
        setMainProduct({
          id: selected.id,
          title: selected.title,
          handle: selected.handle,
          image: selected.images?.[0]?.originalSrc || null,
        });
        setSubProducts([]);
      }
    } catch (error) {
      console.error("Error selecting main product:", error);
    }
  };

  const handleAddSubProducts = async () => {
    if (!mainProduct) return alert("Select a main product first.");

    try {
      const excludeIds = [mainProduct.id].map((id) =>
        id.replace("gid://shopify/Product/", "")
      );
      const exclusionQuery = excludeIds.map((id) => `-id:${id}`).join(" ");

      const picker = await shopify.resourcePicker({
        type: "product",
        multiple: true,
        filter: { variants: false, query: exclusionQuery },
        selectionIds: subProducts.map((p) => ({ id: p.id })),
      });

      if (picker && picker.length > 0) {
        const updatedSubProducts = picker.map((p) => ({
          id: p.id,
          title: p.title,
          handle: p.handle,
          image: p.images?.[0]?.originalSrc || null,
        }));
        setSubProducts(updatedSubProducts);
      }
    } catch (error) {
      console.error("Error selecting sub-products:", error);
    }
  };

  const handleRemoveSubProduct = (id) =>
    setSubProducts((prev) => prev.filter((p) => p.id !== id));

  const handleSave = async () => {
    if (!mainProduct) return alert("Select a main product first.");
    setLoading(true);

    try {
      const response = await apiFetch("/save-metafield", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bundleId: editingBundleId,
          mainproduct: mainProduct,
          bundleProducts: subProducts,
        }),
      });

      const result = await response.json();
      if (result.success) {
        alert("Bundle saved successfully!");
        setView("list");
        fetchBundles();
      } else {
        alert("Error saving bundle: " + JSON.stringify(result.errors));
      }
    } catch (error) {
      console.error(error);
      alert("Error saving bundle");
    }

    setLoading(false);
  };

  if (view === "list") {
    return (
      <Page title="Product Bundles">
        {loading ? (
          <Spinner />
        ) : (
          <Card sectioned>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <h3>Bundles</h3>
              <Button primary onClick={handleCreateNew}>
                Create New Bundle
              </Button>
            </div>

            <DataTable
              columnContentTypes={["text", "text", "text"]}
              headings={["Title", "Product Count", "Actions"]}
              rows={bundles.map((bundle) => [
                bundle.main_product_id.title,
                bundle.bundle_products_ids.length,
                <div style={{ display: "flex", gap: 8 }}>
                  <Button plain onClick={() => handleEdit(bundle)}>
                    Edit
                  </Button>
                  <Button
                    plain
                    destructive
                    onClick={() => handleDelete(bundle.id)}
                  >
                    Delete
                  </Button>
                </div>,
              ])}
            />
          </Card>
        )}
      </Page>
    );
  }

  return (
    <Page
      title={mainProduct ? "Edit Bundle" : "Create New Bundle"}
      backAction={{ content: "Back", onAction: () => setView("list") }}
    >
      <FormLayout>
        <TextField
          label="Main Product"
          value={mainProduct ? mainProduct.title : ""}
          onChange={() => {}}
          autoComplete="off"
          onFocus={handleSelectMainProduct}
          placeholder="Click to select main product"
        />

        {mainProduct && (
          <Card sectioned>
            <strong>Main Product:</strong>
            <Tag>{mainProduct.title}</Tag>

            {subProducts.length > 0 && (
              <div style={{ marginTop: 8 }}>
                <strong>Sub Products:</strong>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 8,
                    marginTop: 4,
                  }}
                >
                  {subProducts.map((sub) => (
                    <Tag
                      key={sub.id}
                      onRemove={() => handleRemoveSubProduct(sub.id)}
                    >
                      {sub.title}
                    </Tag>
                  ))}
                </div>
              </div>
            )}
          </Card>
        )}

        {mainProduct && (
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <Button onClick={handleAddSubProducts}>Add Products</Button>
            <Button onClick={handleSave} primary loading={loading}>
              Save
            </Button>
          </div>
        )}
      </FormLayout>
    </Page>
  );
}
