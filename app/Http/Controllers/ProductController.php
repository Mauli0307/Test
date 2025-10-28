<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Product;
use App\Models\User;

class ProductController extends Controller
{
    public function saveBundle(Request $request)
    {
        $user = Auth::user();
        $shopData = User::where('name', $user->name)->first();

        $bundleId = $request->input('bundleId');
        $mainProduct = $request->input('mainproduct');
        $bundleProducts = $request->input('bundleProducts');

        if (!$mainProduct || empty($bundleProducts)) {
            return response()->json([
                'success' => false,
                'message' => 'Main product or bundle products missing.'
            ]);
        }

        $bundle = Product::updateOrCreate(
            ['id' => $bundleId ?? null],
            [
                'main_product_id' => json_encode($mainProduct),
                'bundle_products_ids' => json_encode($bundleProducts),
                'session_id' => $shopData->id,
            ]
        );

        $productGids = collect($bundleProducts)->pluck('id')->toArray();
        $metafieldValue = json_encode($productGids);

      
        $mutation = '
        mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
            metafieldsSet(metafields: $metafields) {
                metafields {
                    id
                    namespace
                    key
                    value
                    type
                }
                userErrors {
                    field
                    message
                }
            }
        }';
        //test
        $variables = [
            'metafields' => [
                [
                    'ownerId' => $mainProduct['id'],
                    'namespace' => 'custom',
                    'key' => 'Test_Demo',
                    'type' => 'list.product_reference',
                    'value' => $metafieldValue,
                ],
            ],
        ];

      
        $response = $user->graph($mutation, $variables);

        return response()->json([
            'success' => true,
            'message' => 'Bundle and metafield saved successfully!',
            'bundle' => $bundle,
            'response' => $response['body']['data']['metafieldsSet'] ?? []
        ]);
    }

    
    public function getBundles()
    {
        $user = Auth::user();
        $bundles = Product::where('session_id', $user->id)->get();
        return response()->json(['bundles' => $bundles]);
    }

  
    public function deleteBundle($id)
    {
        $user = Auth::user();
        $bundle = Product::where('id', $id)->where('session_id', $user->id)->first();

        $bundle->delete();

        return response()->json([
            'success' => true,
            'message' => 'Bundle deleted successfully'
        ]);
    }
}


//testing



