#!/usr/bin/env bash
# One-time Azure setup for AI Prep Roadmap. Run in Azure Cloud Shell (Bash): https://shell.azure.com
# Creates: resource group, Static Web App (Free tier, connected to the GitHub repo), storage account for progress sync.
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
echo "Registering resource providers (first time only)..."
az provider register -n Microsoft.Web --wait -o none
az provider register -n Microsoft.Storage --wait -o none
echo "Creating resource group $RG in $LOCATION..."
az group create -n "$RG" -l "$LOCATION" -o none

echo "Creating storage account $STORAGE..."
az storage account create -n "$STORAGE" -g "$RG" -l "$LOCATION" \
  --sku Standard_LRS --kind StorageV2 --min-tls-version TLS1_2 \
  --allow-blob-public-access false -o none
CONN=$(az storage account show-connection-string -n "$STORAGE" -g "$RG" --query connectionString -o tsv)

echo "Creating Static Web App $APP (Free tier)..."
echo "You will be asked to sign in to GitHub with a one-time code. Azure then adds the deploy workflow and its secret to the repo."
az staticwebapp create -n "$APP" -g "$RG" -l "$LOCATION" --sku Free \
  --source "https://github.com/$REPO" --branch main \
  --app-location app --api-location api --output-location "" \
  --login-with-github -o none

echo "Configuring app settings..."
az staticwebapp appsettings set -n "$APP" -g "$RG" \
  --setting-names "STORAGE_CONNECTION_STRING=$CONN" "ALLOWED_GITHUB_USERS=$GITHUB_USER" -o none

HOST=$(az staticwebapp show -n "$APP" -g "$RG" --query defaultHostname -o tsv)

echo
echo "Your app will be at: https://$HOST  (sign in with GitHub as $GITHUB_USER)"
