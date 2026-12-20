# vrcwd-api-gateway

VRC Worlds DashboardのAPIを独自ドメイン（`api.vrcwd.akakitune87.net`）で提供するための、Cloudflare Pagesプロジェクトです。

受け取ったリクエストを、Service BindingでWorker `backend`（[vrcwd-server](https://github.com/aki-lua87/vrcwd-server)）へそのまま渡します。Workersのカスタムドメインは、Cloudflareで管理していないドメインでは使えないため、Pagesを経由しています。

## デプロイ

`backend`と同じCloudflareアカウントにデプロイします。APIの変更は`backend`のデプロイだけで反映されるため、通常は再デプロイ不要です。

```
pnpm install
pnpm run deploy
```
