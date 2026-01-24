esource-ledger/
│
├── chaincode/
│   ├── clinical/
│   │   ├── clinical_events.go
│   │   ├── clinical_contract.go
│   │   ├── clinical_model.go
│   │   └── README.md
│   │
│   ├── billing/
│   │   ├── billing_events.go
│   │   ├── billing_contract.go
│   │   ├── billing_model.go
│   │   └── README.md
│   │
│   ├── credentialing/
│   │   ├── credential_events.go
│   │   ├── credential_contract.go
│   │   ├── credential_model.go
│   │   └── README.md
│   │
│   ├── common/
│   │   ├── utils.go
│   │   ├── hashing.go
│   │   └── validation.go
│   │
│   └── go.mod
│
├── api/
│   ├── rest/
│   │   ├── clinical_events_api.md
│   │   ├── billing_events_api.md
│   │   ├── credential_events_api.md
│   │   └── authentication_flow.md
│   │
│   └── webhook_specs/
│       ├── base44_clinical_webhook.json
│       ├── base44_billing_webhook.json
│       └── base44_credential_webhook.json
│
├── config/
│   ├── organizations/
│   │   ├── esource.json
│   │   ├── camp_independence.json
│   │   ├── ica.json
│   │   └── insurance.json
│   │
│   ├── channels/
│   │   ├── clinical_channel.yaml
│   │   ├── billing_channel.yaml
│   │   └── credentialing_channel.yaml
│   │
│   ├── connection_profiles/
│   │   ├── esource_connection.json
│   │   ├── icare_connection.json
│   │   ├── campInd_connection.json
│   │   └── insurance_connection.json
│   │
│   └── environment/
│       ├── dev.env.sample
│       ├── stage.env.sample
│       └── prod.env.sample
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── LEDGER_DATA_MODEL.md
│   ├── CHAINCODE_OVERVIEW.md
│   ├── EVENTS_CATALOG.md
│   ├── SECURITY_MODEL.md
│   ├── HIPAA_COMPLIANCE.md
│   ├── BILLING_VALIDATION_LOGIC.md
│   ├── PCSP_IMMUTABILITY.md
│   └── INTEGRATION_WITH_BASE44.md
│
├── samples/
│   ├── pcsp_event_example.json
│   ├── billing_event_example.json
│   ├── credential_event_example.json
│   └── resident_checkin_event.json
│
├── scripts/
│   ├── deploy_chaincode.sh
│   ├── install_chaincode.sh
│   ├── invoke_event.sh
│   ├── query_ledger.sh
│   └── test_network_setup.sh
│
├── tests/
│   ├── clinical_contract_test.go
│   ├── billing_contract_test.go
│   ├── credential_contract_test.go
│   ├── hashing_test.go
│   └── validation_test.go
│
└── README.md
# esource-ledger
