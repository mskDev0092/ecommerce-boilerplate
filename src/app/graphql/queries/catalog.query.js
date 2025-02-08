import { gql } from "@apollo/client";

// ✅ Updated query to support pagination (cursor-based)
export const GetCatalog = gql`
  query GetCatalog($first: Int, $after: String) {
    getCatalog(first: $first, after: $after) {
      edges {
        node {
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
        }
        cursor
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

// ✅ Single product query (unchanged)
export const GetCatalogById = gql`
  query GetCatalogById($id: ID!) {
    getCatalogById(id: $id) {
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
    }
  }
`;
