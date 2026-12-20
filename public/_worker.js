// 独自ドメインで受けたリクエストを、Service Bindingで既存のWorker「backend」へ渡すだけの中継。
// WorkersのカスタムドメインはRoute53管理のドメインでは使えないため、Pagesを経由する。
export default {
  fetch: (request, env) => env.BACKEND.fetch(request),
};
