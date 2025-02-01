import { gql } from "@apollo/client";

export const AddProductToCatalog = gql`
  mutation AddProductToCatalog($input: ProductInput!) {
    addProductToCatalog(input: $input) {
      id
      name
      description
      price
      category
      imageUrl
      seller {
        id
        name
      }
    }
  }
`;
