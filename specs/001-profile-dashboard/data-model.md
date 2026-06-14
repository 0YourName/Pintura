# Data Model: Login Profiles & Payment Dashboard

## 1. Profile Entity

Represents an individual user accessing the application.

- **ID**: `string` (UUID or unique timestamp)
- **Name**: `string` (Max 50 chars)

*Initial State Rule*: On first load, if the Profiles list is empty, initialize with `[{ id: "1", name: "Marcos" }]`.

## 2. Payment Record Entity

Represents a painting job and its associated financial details.

- **ID**: `string` (UUID or unique timestamp)
- **EstablishmentName**: `string` (Nome do estabelecimento)
- **CityState**: `string` (Cidade e Estado)
- **TotalReceived**: `number` (Valor total recebido, stored as float)
- **WorkerName**: `string` (Nome do trabalhador, stored full, abbreviated on display)
- **AmountTransferred**: `number` (Valor repassado, stored as float)
- **PaymentDate**: `string` (Data de pagamento, stored in ISO format YYYY-MM-DD for easier filtering/sorting)
- **CreatorProfileId**: `string` (Reference to the Profile ID that created this record)

## 3. Storage Schema (localStorage)

```javascript
{
  "pintura_profiles": [
    { "id": "1", "name": "Marcos" }
  ],
  "pintura_payments": [
    {
      "id": "p-1",
      "establishmentName": "Edifício Central",
      "cityState": "São Paulo - SP",
      "totalReceived": 5000.00,
      "workerName": "Cleber da Silva Santos",
      "amountTransferred": 3500.00,
      "paymentDate": "2026-06-10",
      "creatorProfileId": "1"
    }
  ]
}
```
