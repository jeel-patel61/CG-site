export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string;
          name: string;
          description: string;
          category: string;
          origin_country: string;
          hs_code: string | null;
          image_url: string | null;
          price_range: string | null;
          min_order_quantity: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['products']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['products']['Insert']>;
      };
      certificates: {
        Row: {
          id: string;
          name: string;
          issuing_authority: string;
          certificate_number: string | null;
          issue_date: string;
          expiry_date: string | null;
          document_url: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['certificates']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['certificates']['Insert']>;
      };
      product_certificates: {
        Row: {
          id: string;
          product_id: string;
          certificate_id: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['product_certificates']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['product_certificates']['Insert']>;
      };
      company_info: {
        Row: {
          id: string;
          company_name: string;
          tagline: string | null;
          description: string | null;
          established_year: number | null;
          countries_exported: number | null;
          total_clients: number | null;
          email: string | null;
          phone: string | null;
          address: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['company_info']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['company_info']['Insert']>;
      };
    };
  };
}

export type Product = Database['public']['Tables']['products']['Row'];
export type Certificate = Database['public']['Tables']['certificates']['Row'];
export type CompanyInfo = Database['public']['Tables']['company_info']['Row'];

export interface ProductWithCertificates extends Product {
  certificates: Certificate[];
}
