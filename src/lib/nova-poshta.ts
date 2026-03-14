/**
 * Nova Poshta API integration (structure for future use).
 * Docs: https://api-portal.novapost.com
 * Endpoints: https://api.novapost.com/v.1.0 | https://api.novaposhta.ua/v.1.0
 *
 * To enable: add API key to env (e.g. NEXT_PUBLIC_NOVA_POSHTA_API_KEY or server-only key).
 * Methods: create shipment, get warehouses, calculate delivery cost, track by TTN.
 */

const NOVA_POSHTA_API_URL = "https://api.novaposhta.ua/v.1.0";

export interface NovaPoshtaWarehouse {
  Ref: string;
  Description: string;
  CityRef: string;
  CityDescription: string;
}

export interface NovaPoshtaTrackingItem {
  Number: string;
  Status: string;
  StatusCode: number;
  WarehouseRecipient?: string;
  WarehouseSender?: string;
}

/** Get list of Nova Poshta warehouses (requires API key when enabled). */
export async function getWarehouses(cityRef?: string): Promise<NovaPoshtaWarehouse[]> {
  // TODO: call Nova Poshta API when key is set
  // const key = process.env.NOVA_POSHTA_API_KEY;
  // if (!key) return [];
  // const res = await fetch(NOVA_POSHTA_API_URL, { method: "POST", body: JSON.stringify({ ... }) });
  return [];
}

/** Track shipment by TTN. For now we only redirect to novaposhta.ua/tracking. */
export function getTrackingUrl(ttn: string): string {
  return `https://novaposhta.ua/tracking/?cargo_number=${encodeURIComponent(ttn)}`;
}
