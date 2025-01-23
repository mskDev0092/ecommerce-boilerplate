import { gql } from "@apollo/client";

// Query to get the catalog of products
export const GetCatalog = gql`
  query GetCatalog {
    getCatalog {
      id
      name
      description
      price
      category
      imageUrl
      seller {
        name
        rating
        contact
      }
      updatedAt
    }
  }
`;

// Query to get a single product by ID
export const GetCatalogById = gql`
  query GetCatalogById($id: ID!) {
    getCatalogById(id: $id) {
      id
      name
      description
      price
      imageUrl
      seller {
        name
        rating
        contact
      }
    }
  }
`;
