// ============================================================
// Journal記事マスタデータ(ダミー)
// 記事を増やしたい場合はこの配列に追記してください(新しい記事ほど上に)。
// 画像ファイルは assets/images/ に置きます。
//   journal-1.jpg … 初回購入特典キャンペーン
//   journal-2.jpg … リボンブラウス 再入荷
//   journal-3.jpg … 2026 Fall-Winterの新作予約開始
//   journal-4.jpg … 年末年始休業のお知らせ
//   journal-5.jpg … サイトリニューアル
//   journal-6.jpg … 新春セール(店舗限定。店内の写真。12/30にこのまま使うと決定)
//   journal-9.jpg … 年末年始オンラインセール
//   journal-7.jpg … クリスマスプレゼント(オンライン)
// ============================================================
const JOURNAL_POSTS = [
  {
    id: "9",
    date: "2026.12.30",
    tag: "NEWS",
    title: "【オンライン限定】年末年始セール開催のお知らせ",
    image: "assets/images/journal-9.jpg",
    color: "#D8C9AE",
    ended: false,
    promo: {
      id: "YEAREND_ONLINE_SALE_2026",
      name: "年末年始オンラインセール",
      label: "オンライン限定",
      headline: "冬物6点 10%OFF",
      period: "2026年12月30日(水)〜2027年1月9日(土)",
      cta: { text: "商品一覧を見る(ダミー)", href: "products.html" }
    },
    body: [
      "TONE LABのオンラインストアで、年末年始セールを開催いたします。期間は、2026年12月30日(水)から、2027年1月9日(土)までです。",
      "対象は、秋冬の主力商品6点です。10%OFFでご案内します。商品ページには、通常価格と、セール価格を並べて表示しています。",
      "対象の商品(価格は税込)<br>・<a href=\"products/wool-jacket.html\" data-view-detail=\"3\">ウールジャケット</a> 30,000円 → 27,000円<br>・<a href=\"products/cashmere-wool-coat.html\" data-view-detail=\"6\">カシミアのウールコート</a> 109,000円 → 98,100円<br>・<a href=\"products/cashmere-mohair-sweater.html\" data-view-detail=\"5\">カシミアのモヘアセーター</a> 40,000円 → 36,000円<br>・<a href=\"products/cable-knit-cardigan.html\" data-view-detail=\"9\">ケーブルニットカーディガン</a> 12,900円 → 11,610円<br>・<a href=\"products/knit-dress.html\" data-view-detail=\"7\">ニットワンピース</a> 15,900円 → 14,310円<br>・<a href=\"products/wool-muffler.html\" data-view-detail=\"12\">ウールマフラー</a> 12,900円 → 11,610円",
      "新商品や、上記以外の商品は、通常の価格です。",
      "年末年始は、12月28日(月)〜1月4日(月)がお休みとなります。ご注文は、お休み中も受け付けますが、発送は1月5日(火)以降になります。",
      "1月5日(火)からは、店舗で、最大30%OFFの新春セールも開催します(店舗限定)。オンラインのセールとは、別の企画です。<a href=\"journal.html?id=7\" data-journal-id=\"7\" style=\"text-decoration:underline\">新春セールの詳細は、こちら</a>。",
      "カシミアやウールの冬物は、<a href=\"style-care/cashmere-care.html\" style=\"text-decoration:underline\">お手入れの記事</a>と、<a href=\"style-care/material-guide.html\" style=\"text-decoration:underline\">素材ガイド</a>も、あわせてご覧ください。",
      "※このセールは、GA4・SEO学習用に作った架空の企画です。実在の店舗はなく、実際の販売や発送はありません。"
    ]
  },
  {
    id: "7",
    date: "2026.11.29",
    tag: "NEWS",
    title: "【店舗限定】新春セール開催のお知らせ",
    image: "assets/images/journal-6.jpg",
    color: "#D9C3A3",
    // 記事内に表示するプロモーション枠(クーポン表示ボタン)。GA4の view_promotion / store_coupon_view の計測に使います
    promo: {
      id: "NEWYEAR_STORE_SALE_2027",
      name: "新春店舗限定セール",
      label: "店舗限定",
      headline: "新春セール 最大30%OFF",
      period: "2027年1月5日(火)〜1月11日(月)",
      couponCode: "NEWYEAR-STORE-DEMO"
    },
    body: [
      "TONE LABの店舗で、新春セールを開催いたします。期間は、2027年1月5日(火)から1月11日(月)までの7日間です。",
      "対象は、秋冬のコート、ニット、マフラーなど、店舗にある在庫のお品です。最大30%OFFでご案内します。なお、このセールは店舗限定の企画で、オンラインストアは対象外となります。",
      "セール期間中、下の「店頭クーポンを表示」の画面を、店頭のスタッフにお見せください。カシミア製品のお手入れにお使いいただける、ブラシを数量限定でプレゼントいたします。",
      "カシミアのセーターやコートを、これから長く着たい方は、<a href=\"style-care/cashmere-care.html\" style=\"text-decoration:underline\">「カシミア素材のセーターやコートのお手入れ」</a>もあわせてご覧ください。",
      "オンラインストアでは、12月30日(水)から1月9日(土)まで、冬物6点が10%OFFの年末年始セールを開催しています。<a href=\"journal.html?id=9\" data-journal-id=\"9\" style=\"text-decoration:underline\">オンラインセールの詳細は、こちら</a>。",
      "※このセールは、GA4・SEO学習用に作った架空の企画です。実在の店舗はなく、実際の販売やクーポンのご利用はできません。"
    ]
  },
  {
    id: "8",
    date: "2026.11.28",
    tag: "NEWS",
    title: "【12/24・25限定】オンラインストアご購入のお客様へ、クリスマスプレゼント",
    image: "assets/images/journal-7.jpg",
    color: "#D8C4A6",
    promo: {
      id: "XMAS_ONLINE_2026",
      name: "クリスマスプレゼント(オンライン)",
      label: "オンライン限定",
      headline: "3万円以上のご購入で、ベージュのストールをプレゼント",
      period: "2026年12月24日(木)〜12月25日(金)",
      cta: { text: "商品一覧を見る(ダミー)", href: "products.html" }
    },
    body: [
      "12月24日(木)と25日(金)の2日間、TONE LABのオンラインストアで、3万円以上(税込)ご購入のお客様に、ベージュのストールをプレゼントいたします。",
      "やわらかなベージュのストールは、これからの季節の、コートやニットとの重ね着にも使いやすい色です。数量限定で、なくなり次第終了となります。",
      "このプレゼントは、オンラインストアのご購入が対象です。店舗でのご購入は対象外となります。1月の店舗限定セールとは別の企画です。",
      "なお、年末年始は、12月28日(月)〜1月4日(月)がお休みとなります。ご注文は、お休み中も受け付けますが、発送は1月5日以降になります。",
      "※この企画は、GA4・SEO学習用に作った架空のものです。実在の店舗はなく、実際の販売やプレゼントの発送はありません。"
    ]
  },
  {
    id: "6",
    date: "2026.10.18",
    tag: "NEWS",
    title: "サイトリニューアル",
    image: "assets/images/journal-5.jpg",
    thumbPos: "79% 50%", // 一覧の小さな正方形サムネイルで、中央の「RENEWAL」のカードが入るように切り取り位置を調整
    color: "#E3D5BF",
    body: [
      "いつもTONE LABをご利用いただき、ありがとうございます。このたび、サイトをリニューアルいたしました。",
      "今回のリニューアルでは、全体を、あたたかみのあるナチュラルな色合いのデザインに一新しました。ラインナップも12アイテムに広がり、ブラウスやスカート、コート、ブーツ、ニット、バッグ、マフラーまで、秋冬のコーディネートをひととおりお選びいただけます。",
      "あわせて、モデルが商品をまとった、新しいカタログ(PDF)も公開しました。季節の景色の中で、ひとつひとつの表情をご覧ください。",
      "新しいテーマは、「わたしらしく、旬をまとう。」。これからも、毎日に寄り添う心地よいベーシックをお届けできるよう、サイトの改善を続けてまいります。"
    ]
  },
  {
    id: "3",
    date: "2026.09.30",
    tag: "NEWS",
    title: "年末年始休業のお知らせ",
    image: "assets/images/journal-4.jpg",
    color: "#C9B79C",
    body: [
      "年末年始休業期間中(12月28日〜1月4日)は、商品の発送業務をお休みさせていただきます。",
      "休業期間中にいただいたご注文につきましては、1月5日以降、順次発送いたします。なお、ご注文は休業期間中も、サイト上で通常どおりお受けしております。",
      "お客様にはご不便をおかけいたしますが、何卒よろしくお願いいたします。"
    ]
  },
  {
    id: "5",
    date: "2026.09.14",
    tag: "VIDEO",
    title: "ブランドイメージ動画を公開しました",
    videoId: "rrmbZ-tk2s4",
    image: "assets/images/journal-video-3.jpg",
    color: "#2F5F73",
    body: [
      "ブランドの世界観をより深く感じていただける、ブランドイメージ動画を公開しました。",
      "ぜひ映像とともに、私たちが大切にする空気感をお楽しみください。",
      "※この動画は、GA4・SEO学習のデモ用に、外部のクリエイティブ・コモンズの動画を使っています。TONE LABが制作した動画ではありません。",
      "動画:<a href=\"https://www.youtube.com/watch?v=rrmbZ-tk2s4\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration:underline\">「Fashion Woman 4K Images」</a> / Design And Color(YouTube、クリエイティブ・コモンズ表示ライセンス)。動画の説明によると、AIで作られた画像で構成され、音楽は「Nomyn - Momentum」(Nomyn、CC BY 3.0)です。"
    ]
  },
  {
    id: "1",
    date: "2026.08.23",
    tag: "NEWS",
    title: "2026 Fall-Winterの新作予約開始",
    image: "assets/images/journal-3.jpg",
    color: "#B9A88C",
    body: [
      "2026年秋冬シーズンの新作コレクションのご予約を開始いたしました。",
      "今シーズンは「わたしらしく、旬をまとう」をテーマに、上質な素材と長く楽しめるベーシックなデザインにこだわりました。",
      "ご予約いただいた商品は、発売日に優先してお届けいたします。数量限定のアイテムもございますので、お早めにご確認ください。"
    ]
  },
  {
    id: "2",
    date: "2026.06.06",
    tag: "NEWS",
    title: "リボンブラウス 再入荷しました",
    image: "assets/images/journal-2.jpg",
    color: "#EFE6D6",
    body: [
      "ご好評につき完売しておりました「リボンブラウス」が再入荷いたしました。",
      "上品な光沢感のあるドレープ素材で、オフィスにもカジュアルにも合わせやすい一枚です。",
      "在庫には限りがございますので、気になる方はお早めにチェックしてみてください。"
    ]
  },
  {
    id: "4",
    date: "2026.05.01",
    tag: "CAMPAIGN",
    title: "初回購入特典キャンペーン",
    image: "assets/images/journal-1.jpg",
    color: "#D9B8B0",
    body: [
      "はじめてご利用いただくお客様を対象に、初回購入特典キャンペーンを実施中です。",
      "会員登録のうえご購入いただくと、次回のお買い物でご利用いただけるクーポンをプレゼントいたします。",
      "この機会にぜひ、TONE LABの商品をお試しください。"
    ]
  }
];

function getJournalPostById(id) {
  return JOURNAL_POSTS.find(p => p.id === String(id));
}

// 一覧用のサムネイル画像URL(画像が指定されていればそれを使う。動画記事で画像が無い時だけYouTubeのサムネイル)
function journalThumbUrl(post) {
  if (post.image) return post.image;
  return post.videoId ? "https://i.ytimg.com/vi/" + post.videoId + "/hqdefault.jpg" : "";
}

// 画像が無い時の表示。imageFallback があれば、その画像に切り替え、それも無ければ画像を消す
function journalImgOnerror(post) {
  if (!post.imageFallback) return 'onerror="this.remove()"';
  return 'onerror="if(!this.dataset.f){this.dataset.f=1;this.src=\'' + post.imageFallback + '\'}else{this.remove()}"';
}
