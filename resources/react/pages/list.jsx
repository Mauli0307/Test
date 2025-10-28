import React, { useEffect, useState } from "react";
import { Page, Card, DataTable, Spinner } from "@shopify/polaris";

export default function BundlesTable({ onEdit }) {
  const [bundles, setBundles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/get-bundles")
      .then((res) => res.json())
      .then((data) => {
        setBundles(data.bundles || []);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner accessibilityLabel="Loading bundles" />;

  const rows = bundles.map((bundle) => [
    bundle.main_product_title,
    <button
      style={{
        color: "#0070f3",
        textDecoration: "underline",
        background: "none",
        border: "none",
        cursor: "pointer",
      }}
      onClick={() => onEdit(bundle)}
    >
      Edit
    </button>,
  ]);

  return (
    <Page title="Product Bundles">
      <Card>
        <DataTable
          columnContentTypes={["text", "text"]}
          headings={["Main Product", "Actions"]}
          rows={rows}
        />
      </Card>
    </Page>
  );
}

