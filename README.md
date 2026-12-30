# TONE LAB - Dummy for GA4

GA4・GTM・BigQuery・Looker Studio の学習用に作った、架空のECサイトです。
サーバー側の処理は一切なく、GitHub Pages(無料)でそのまま公開できます。

- 計測: **Googleタグマネージャー(GTM-KVGTX6H4)** → GA4(測定ID `G-BQ4DZSXQY0`)
- 各ページは gtag.js を直接読み込みません。GA4への送信は、すべてGTMのタグが行います。

---

## 1. 計測のしくみ(GTM)

1. 各HTMLの `<head>` に、同意モードの既定値 → GTMスニペットの順で入っています。`<body>` 直後には noscript 版が入っています。
2. サイトのJS(`js/analytics.js`)が、イベントを `dataLayer.push()` で送ります。
   - eコマース系: `{ event: "purchase", ecommerce: { ... } }`(GA4標準の形)
   - それ以外: `{ event: "scroll_depth", percent_scrolled: 25, ... }`(パラメータを平らに置く)
3. GTM側で、イベントごとにトリガーとGA4タグを用意して、GA4へ送ります。
   設定方法は `gtm/GTM設定ガイド.md` を見てください(JSONのインポートでも、手作業でも設定できます)。
4. 設定したら、必ずGTMの「プレビュー」で動作を確認してから「公開」します。

`gtm/` フォルダは、手元で使う資料です。GitHubにアップロードしなくて大丈夫です。

---

## 2. ページ構成

| ファイル | 内容 |
|---|---|
| index.html | トップ(ヒーロー、コンセプト、カテゴリ(一覧へのリンク)・新着3点・コンセプト・ジャーナル、カタログ、ジャーナル、FAQ) |
| products.html | 商品一覧(全17点とカテゴリ絞り込み) |
| product.html | 商品詳細(カラー・サイズ選択、カートに追加、お気に入り、関連商品) |
| cart.html / checkout.html / thanks.html | カート → 購入手続き → 完了 |
| wishlist.html | お気に入り |
| journal.html | ジャーナル記事(動画記事は視聴計測つき) |
| search.html | サイト内検索 |
| contact.html | お問い合わせ(generate_lead) |
| 404.html | ページが見つからないとき(page_not_found) |
| simulate.html | **イベントシミュレーター**(ECイベントをまとめて自動送信、UTM付きリンク集) |

データの置き場所:
- 商品: `js/products.js`(17点。色・サイズも、ここで設定)
- ジャーナル記事: `js/journal.js`(新しい記事ほど上に追加)
- 配色: `css/style.css` の先頭の `:root`(ナチュラルカラー)

---

## 3. 画像・PDFの置き場所(assets/)

`assets/images/`
- `hero.jpg` … トップのヒーロー画像
- `product-1.jpg` 〜 `product-12.jpg` … 商品画像
- `journal-1.jpg` 初回購入特典 / `journal-2.jpg` リボンブラウス再入荷 / `journal-3.jpg` 新作予約開始 / `journal-4.jpg` 年末年始休業 / `journal-5.jpg` サイトリニューアル
- `favicon.png` … ファビコン
- `contact-hero.jpg`(または `.png`)、`404-image.jpg`(または `.png`) … どちらの拡張子でも表示されます

`assets/pdf/catalog.pdf` … カタログ(CATALOGリンク・file_downloadイベントの確認に使います)

※ 実在の人物・住所・電話番号・地名などが写り込んだ画像は使わないでください。

---

## 4. GitHub Pagesでの公開

1. Settings → Pages で、Branch を `main` / `/ (root)` に設定します。
2. ファイルは、リポジトリの直下に置きます(`js/`、`css/`、`assets/` はフォルダごと)。
3. 更新後は、スーパーリロード(Shift+再読み込み)で、古いキャッシュを消して確認します。

---

## 5. セキュリティ・プライバシーのチェックリスト

- [ ] 本番のGA4プロパティと混同しない(テスト専用プロパティで使う)
- [ ] `robots.txt` と各ページの `noindex,nofollow` で、検索エンジンにインデックスされない設定にしてある
- [ ] フォームには、実在の個人情報を入力しない(架空の情報を使う)
- [ ] 画像・PDFは、自分で作ったもの、または利用許諾のあるものだけを使う。他サイトの画像は直接リンクしない
- [ ] リポジトリに、APIキー・Measurement Protocolのシークレットなどを入れない
- [ ] GA4で「Googleシグナル」は有効にしない
- [ ] GTMのコンテナに、本番サイトの計測タグを入れない

---

## 6. 計測しているイベント

### eコマース(GA4推奨イベント)
view_item_list / select_item / view_item / add_to_cart / add_to_wishlist / remove_from_cart /
view_cart / begin_checkout / add_shipping_info / add_payment_info / purchase / refund

商品ページで選んだカラー・サイズは、`item_variant`(例: `ダスティブルー / M`)で送ります。
購入時は、`coupon`(WELCOME10)と、送料 `shipping` も送ります。

### 回遊・その他
| イベント | タイミング | 主なパラメータ |
|---|---|---|
| page_view | ページ表示(GTMのGoogleタグ) | page_location, page_title |
| scroll_depth | スクロール 25/50/75/90% | percent_scrolled, page_path |
| click | 外部リンクのクリック | link_url, link_domain, outbound |
| file_download | PDF等のクリック | file_name, link_url |
| faq_open | FAQの開閉 | question |
| select_content | ジャーナル記事のクリック・閲覧 | content_type, item_id, content_title |
| view_search_results | サイト内検索 | search_term, results_count |
| filter_select | ラインナップのカテゴリ絞り込み | filter_name, filter_value |
| generate_lead / form_start | お問い合わせ | lead_type, form_name |
| consent_choice | Cookie同意バナーの選択 | consent_choice |
| video_start / video_progress / video_complete | 動画記事の視聴 | video_title, video_percent など |
| page_not_found | 404の表示 | page_path, page_referrer |

### シミュレーター(simulate.html)が付けるパラメータ
`simulated=true`、`sim_run_id`(1人分の買い物ごとのID)。
GA4の「カスタム定義」で、イベントスコープのカスタムディメンションとして登録すると、レポートで使えます。
(すべて、このブラウザ1台から送るため、ユーザー数は増えず、イベント数・購入数・売上が増えます)

---

## 7. 同意モード(Consent Mode)

- 既定値は、すべて `denied`(同意前は、計測を制限)。バナーで「同意する」を選ぶと `granted` に更新されます。
- 選択は、ブラウザの localStorage に保存され、次回以降は、最初から反映されます。
- 試したいときは、開発者ツールで `closetlab_consent_v1` を削除して、再読み込みしてください。


## SEO・AIO学習用の土台(2026-11-28)
- `sitemap.xml`: 公開ページの一覧。Search Consoleの「サイトマップ」から送信する
- `robots.txt`: サイトマップの場所を記載(GitHub Pagesのプロジェクトサイトでは検索エンジンに読まれない。確認用)
- 全ページ: 固有のtitle/description、canonical、OGP、デモサイトの表記(上部の帯とフッター)
- インデックス対象: index / products / product / journal / contact。noindex: cart / checkout / thanks / wishlist / search / simulate / 404
- BreadcrumbList(パンくずの構造化データ): products / contact は静的、product / journal は商品・記事ごとにJavaScriptで生成(静的ページ化するまでの暫定)
- `assets/images/ogp.jpg`: SNS共有用の画像(1200×630)


## STYLE & CARE と新春セール告知(2026-11-29)
- `style-care/index.html`: STYLE & CARE の一覧ページ(ジャーナルとは別のコーナー)
- `style-care/cashmere-care.html`: カシミアのお手入れ記事(Q&A形式、比較表、Article + BreadcrumbList の構造化データ、関連商品への内部リンク)
- `journal.html?id=7`: 【店舗限定】新春セール開催のお知らせ(2027/1/5〜1/11、最大30%OFF。すべて架空)
- 新しい画像(4枚): `assets/images/journal-6.jpg`, `care-cashmere-1.jpg`, `care-cashmere-2.jpg`, `care-cashmere-3.jpg`
- ナビ(ヘッダー、ハンバーガー、フッター)に STYLE & CARE を追加。トップに紹介枠を追加
- 新しい計測イベント(プロモーション): `view_promotion`, `select_promotion`, `store_coupon_view`
  - パラメータ: `promotion_id`, `promotion_name`, `creative_name`, `creative_slot`
  - 既存のイベント名・dataLayerは変更なし。GTM側の追加設定が必要(gtm/GTM設定ガイド.md の「追加分」を参照)


## サイズガイドと素材ガイド(2026-11-29)
- `size-guide.html`: サイズガイド(洋服・靴・小物の表、測り方、商品別のサイズ展開)。数値は架空のサンプル
- `style-care/material-guide.html`: 素材ガイド(ウール・カシミア・ニット・レザー・コットンの比較表と選び方)
- 相互リンク: 商品ページ(サイズの下)、フッター(SIZE GUIDE)、お手入れ記事、STYLE & CARE の一覧
- `assets/images/catalog-cover.jpg`: トップページのカタログ欄の表紙画像


## 商品ごとの静的ページ(2026-11-29)
- `products/<slug>.html` × 12: 商品ごとの専用ページ(Product + BreadcrumbList の構造化データ。名前・画像・説明・価格・在庫のみ。レビュー・評価は入れない)
- `js/products.js`: 各商品に `slug` を追加。リンクは `productUrl(product)` で作る
- `product.html?id=N` は、旧URLとして残している(canonicalは新URL)。simulate.html のリンクなどを壊さないため
- dataLayer のイベント名(view_item など)は変更なし。変わるのは、ページのURL(page_location / page_path)だけ


## カテゴリページ(2026-11-29)
- `category/<slug>.html` × 7(tops, onepiece, bottoms, outerwear, shoes, bags, accessories): カテゴリごとの専用ページ。固有のtitle・説明文・canonical(パラメータなし)、BreadcrumbList と ItemList の構造化データ
- `products.html`(商品一覧)は、これまでどおり、JavaScriptで絞り込める(`filter_select` を送る)。canonical は `products.html` のまま。`?cat=` つきのURLも動く
- トップページの「カテゴリから探す」は、カテゴリページに移動する(`select_content` は、そのまま)
- カテゴリページの商品一覧は、`view_item_list` の `item_list_name` が「カテゴリページ(○○)」になる


## 404ページ(2026-11-29)
- `404.html`: title は「404 | TONE LAB」、noindex。トップ、商品一覧、お問い合わせ、カテゴリ、STYLE & CARE などへのリンク付き
- `<base href="/closetlab-ga4-test/">` で、深い階層の存在しないURLでも、CSSとリンクが正しく動くようにしている(リポジトリ名を変えたら、ここも直す)
- `page_not_found` イベント(page_path つき)は、そのまま


## 商品追加(2026-12-29)
- 商品13〜17を追加: フェイクレザーショートジャケット(アウター)、軽量中綿ステンカラーコート(アウター)、ショルダーバッグ(ミニ)(バッグ)、ニット手袋(小物)、ニットキャップ(小物)
- 画像: `assets/images/product-13.jpg` 〜 `product-17.jpg`
- 追加・更新したファイル: `js/products.js` / `products/<slug>.html`(5本追加、全商品の「あわせて見たい」を更新) / `products.html` / `category/outerwear.html`・`bags.html`・`accessories.html` / `size-guide.html` / `sitemap.xml`・`sitemap-main.xml`
- イベント名・パラメータの変更はありません(GTMの変更は不要)。item_id は SKU013〜SKU017。
- 価格・サイズ・素材の記載は、すべてサンプルです。


## 年末年始オンラインセール(2026-12-30〜2027-01-09)
- 対象: ウールジャケット / カシミアのウールコート / カシミアのモヘアセーター / ケーブルニットカーディガン / ニットワンピース / ウールマフラー(10%OFF)
- `js/products.js`: セール中の商品は、price がセール価格、regularPrice が通常価格、saleUntil が終了日。終了後は regularPrice と saleUntil の2行を消し、price を通常価格に戻す
- 商品ページの価格表示と構造化データ(price と priceValidUntil)は、HTMLに書いてある。戻す時は、同じファイルを入れ替える(1/10用の「戻し用ファイル」を別に用意)
- GA4: items に標準のパラメータ `discount`(値引き額)を追加。イベント名は変更なし。プロモーションIDは `YEAREND_ONLINE_SALE_2026`(トップのお知らせ帯と、JOURNAL記事 id=9)
- JOURNAL: id=9 を追加(2026.12.30)。終了後は `ended: true` にすると、「このセールは終了しました」と表示され、プロモーション枠が消える
- 画像: `journal-9.jpg`(オンラインセール)、`journal-8.jpg`(新春セール店舗。無い時は journal-6.jpg を表示)、`hero-winter.jpg`(トップ。無い時は hero.jpg を表示)
