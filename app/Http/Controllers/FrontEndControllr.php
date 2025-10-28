<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use App\Models\User;

class FrontEndControllr extends Controller
{
  public function index()
  {
    return view('welcome');
  }

  public function getdata(Request $request)
  {
    $session = Auth::user();
    $response = $session->graph('
      {
          products(first:50){
              edges {
                  node {
                      id
                      title
                      descriptionHtml
                      productType
                      status
                      variants(first: 1) {
                          edges {
                              node {
                                  price
                                  inventoryQuantity
                              }
                          }
                      }
                  }
              }
          }
      }
    ');
    return response()->json($response);
  }

  public function createProduct(Request $request)
  {
    $session = Auth::user();
    $title = $request->input('productTitle');
    $discription = $request->input('productDescription');

    $mutation = '
      mutation productCreate($input: ProductInput!) {
        productCreate(input: $input) {
          product {
            id
            title
          }
          userErrors {
            field
            message
          }
        }
      }
    ';

    $variables = [
      'input' => [
        'title' => $title,
        'descriptionHtml' => $discription

      ],
    ];

    $response = $session->graph($mutation, $variables);

    return response()->json([
      'success' => true,
      'product' => $response['body']['data']['productCreate']['product'],
    ]);
  }

   public function updateProduct(Request $request)
    {
        $session = Auth::user();
        $productId = $request->input('productId'); 
        $title = $request->input('productTitle');
        $description = $request->input('productDescription', '');

        $mutation = '
        mutation productUpdate($input: ProductInput!) {
            productUpdate(input: $input) {
                product {
                    id
                    title
                }
                userErrors {
                    field
                    message
                }
            }
        }';

        $variables = [
            'input' => [
                'id' => $productId,
                'title' => $title,
                'descriptionHtml' => $description
            ]
        ];

        $response = $session->graph($mutation, $variables);

    return response()->json([
      'success' => true,
      'product' => $response['body']['data']['productUpdate']['product'],
    ]);
    }
}
