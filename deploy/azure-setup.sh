#!/usr/bin/env bash
# One-time Azure setup for AI Prep Roadmap. Run in Azure Cloud Shell (Bash): https://shell.azure.com
# Creates: resource group, Static Web App (Free tier), storage account for progress sync.
# Expected cost: Static Web App Free = $0. Storage = a few cents per month.
set -euo pipefail

GITHUB_USER="${GITHUB_USER:-arunkoneru}"
REPO="${REPO:-$GITHUB_USER/ai-prep-roadmap}"
RG="${RG:-rg-ai-prep-roadmap}"
LOCATION="${LOCATION:-eastus2}"          # Static Web Apps regions: westus2, centralus, eastus2, westeurope, eastasia
APP="${APP:-ai-prep-roadmap-$RANDOM}"
STORAGE="${STORAGE:-aiprep$RANDOM$RANDOM}"
STORAGE="${STORAGE:0:24}"

echo "Subscription: $(az account show --query name -o tsv)"
echo "Creating resource group $RG in $LOCATION..."
az group create -n "$RG" -l "$LOCATION" -o none

echo "Creating storage account $STORAGE..."
az storage account create -n "$STORAGE" -g "$RG" -l "$LOCATION" \
  --sku Standard_LRS --kind StorageV2 --min-tls-version TLS1_2 \
  --allow-blob-public-access false -o none
CONN=$(az storage account show-connection-string -n "$STORAGE" -g "$RG" --query connectionString -o tsv)

echo "Creating Static Web App $APP (Free tier)..."
az staticwebapp create -n "$APP" -g "$RG" -l "$LOCATION" --sku Free -o none

echo "Configuring app settings..."
az staticwebapp appsettings set -n "$APP" -g "$RG" \
  --setting-names "STORAGE_CONNECTION_STRING=$CONN" "ALLOWED_GITHUB_USERS=$GITHUB_USER" -o none

TOKEN=$(az staticwebapp secrets list -n "$APP" -g "$RG" --query properties.apiKey -o tsv)
HOST=$(az staticwebapp show -n "$APP" -g "$RG" --query defaultHostname -o tsv)

if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  gh secret set AZURE_STATIC_WEB_APPS_API_TOKEN -R "$REPO" --body "$TOKEN"
  gh workflow run azure-static-web-apps.yml -R "$REPO" || true
  echo "GitHub secret set and deployment started."
else
  echo
  echo "Last step: add this deployment token as a GitHub secret."
  echo "  1. Open https://github.com/$REPO/settings/secrets/actions/new"
  echo "  2. Name: AZURE_STATIC_WEB_APPS_API_TOKEN"
  echo "  3. Value (copy the line below, keep it private):"
  echo
  echo "$TOKEN"
  echo
  echo "  4. Then open https://github.com/$REPO/actions and re-run 'Deploy to Azure Static Web Apps'."
fi
echo
echo "Your app will be at: https://$HOST  (sign in with GitHub as $GITHUB_USER)"
