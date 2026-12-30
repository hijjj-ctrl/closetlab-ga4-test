// ============================================================
// 商品マスタデータ(ダミー)
// GA4のitemsパラメータに使う情報をここに集約しています。
// 商品を増やしたい場合はこの配列に追記してください。
//   colors : 商品ページで選べるカラー(先頭が、商品画像のカラー)
//   sizes  : 商品ページで選べるサイズ
//   slug   : 商品ページのURL(products/<slug>.html)に使う英字の名前
//   regularPrice / saleUntil : セール中だけ設定(price はセール価格。通常価格は regularPrice)
// ============================================================
const SIZES_APPAREL = ["S", "M", "L"];
const SIZES_SHOES = ["23.0", "24.0", "25.0"];
const SIZES_FREE = ["FREE"];

const PRODUCTS = [
  {
    id: "1",
    sku: "SKU001",
    slug: "ribbon-blouse",
    name: "リボンブラウス",
    category: "トップス",
    price: 7900,
    color: "#EFE6D6",
    colors: ["ミルクホワイト", "モカブラウン", "セージグリーン"],
    sizes: SIZES_APPAREL,
    desc: "シルクのような肌触りのドレープ素材。やわらかなミルクホワイトと上品な光沢感が、いつものコーディネートを格上げします。",
    image: "assets/images/product-1.jpg"
  },
  {
    id: "2",
    sku: "SKU002",
    slug: "mermaid-skirt",
    name: "マーメイドスカート",
    category: "ボトムス",
    price: 12900,
    color: "#B5543A",
    colors: ["ブリックレッド", "モカブラウン", "ブラック"],
    sizes: SIZES_APPAREL,
    desc: "美しいシルエットを追求したマーメイドライン。深みのあるブリックレッドが、秋冬のコーディネートに映えます。",
    image: "assets/images/product-2.jpg"
  },
  {
    id: "3",
    sku: "SKU003",
    slug: "wool-jacket",
    name: "ウールジャケット",
    category: "アウター",
    price: 27000,
    regularPrice: 30000,
    saleUntil: "2027-01-09",
    color: "#7A7248",
    colors: ["オリーブカーキ", "キャメル", "オフホワイト"],
    sizes: SIZES_APPAREL,
    desc: "ノーカラーのすっきりとしたデザイン。しっかりとしたウール素材で、軽く羽織るだけでほんのり暖かい。ほどよいゆとりのシルエットで、インナーを選ばず合わせやすい一着です。",
    image: "assets/images/product-3.jpg"
  },
  {
    id: "4",
    sku: "SKU004",
    slug: "short-boots",
    name: "ショートブーツ",
    category: "シューズ",
    price: 19800,
    color: "#3A322C",
    colors: ["ブラック", "ダークブラウン"],
    sizes: SIZES_SHOES,
    desc: "やわらかなレザーのサイドファスナー付きショートブーツ。脱ぎ履きがしやすく、パンツにもスカートにも合わせやすい定番の一足です。",
    image: "assets/images/product-4.jpg"
  },
  {
    id: "5",
    sku: "SKU005",
    slug: "cashmere-mohair-sweater",
    name: "カシミアのモヘアセーター",
    category: "トップス",
    price: 36000,
    regularPrice: 40000,
    saleUntil: "2027-01-09",
    color: "#A9B7A0",
    colors: ["セージグリーン", "オフホワイト", "ダスティローズ"],
    sizes: SIZES_APPAREL,
    desc: "ふんわりと柔らかなモヘア混カシミア。軽やかな着心地でありながら、ちゃんと暖かい。ゆったりとしたシルエットがエレガント。",
    image: "assets/images/product-5.jpg"
  },
  {
    id: "6",
    sku: "SKU006",
    slug: "cashmere-wool-coat",
    name: "カシミアのウールコート",
    category: "アウター",
    price: 98100,
    regularPrice: 109000,
    saleUntil: "2027-01-09",
    color: "#C49A6C",
    colors: ["キャメル", "モカブラウン", "オフホワイト"],
    sizes: SIZES_APPAREL,
    desc: "カシミアとウールを贅沢にブレンドした、しなやかで上質な一着。ベルトで絞ったウエストラインが、女性らしいシルエットを描きます。長く愛用したい、冬の定番アウター。",
    image: "assets/images/product-6.jpg"
  },
  {
    id: "7",
    sku: "SKU007",
    slug: "knit-dress",
    name: "ニットワンピース",
    category: "ワンピース",
    price: 14310,
    regularPrice: 15900,
    saleUntil: "2027-01-09",
    color: "#8FA3B5",
    colors: ["ダスティブルー", "モカブラウン", "セージグリーン"],
    sizes: SIZES_APPAREL,
    desc: "ウール混のニットジャージー素材。長袖でひざ丈、やわらかく体に沿うシルエットで、1枚で絵になる秋冬のワンピースです。",
    image: "assets/images/product-7.jpg"
  },
  {
    id: "8",
    sku: "SKU008",
    slug: "wide-pants",
    name: "ワイドパンツ",
    category: "ボトムス",
    price: 11900,
    color: "#8B6B55",
    colors: ["モカブラウン", "オフホワイト", "ブラック"],
    sizes: SIZES_APPAREL,
    desc: "たっぷりとした太さで、きれいに落ちるシルエット。センタープレスが脚をすっきり見せ、オンにもオフにも使えます。",
    image: "assets/images/product-8.jpg"
  },
  {
    id: "9",
    sku: "SKU009",
    slug: "cable-knit-cardigan",
    name: "ケーブルニットカーディガン",
    category: "トップス",
    price: 11610,
    regularPrice: 12900,
    saleUntil: "2027-01-09",
    color: "#C99A9A",
    colors: ["ダスティローズ", "オフホワイト", "セージグリーン"],
    sizes: SIZES_APPAREL,
    desc: "ざっくりとしたケーブル編みに、木のボタンがアクセント。やさしいダスティローズが、ほっとする表情をつくります。",
    image: "assets/images/product-9.jpg"
  },
  {
    id: "10",
    sku: "SKU010",
    slug: "loafers",
    name: "ローファー",
    category: "シューズ",
    price: 15800,
    color: "#5A3A2A",
    colors: ["ダークブラウン", "ブラック"],
    sizes: SIZES_SHOES,
    desc: "しなやかなレザーで足になじむ、ダークブラウンのローファー。シンプルなデザインで、スカートにもパンツにも合わせられます。",
    image: "assets/images/product-10.jpg"
  },
  {
    id: "11",
    sku: "SKU011",
    slug: "canvas-tote",
    name: "キャンバストートバッグ",
    category: "バッグ",
    price: 6900,
    color: "#EDE3D0",
    colors: ["オフホワイト", "ブラック"],
    sizes: SIZES_FREE,
    desc: "しっかりとした厚手のキャンバス地に、茶色のレザーの持ち手。A4が入るサイズで、毎日のお出かけに使いやすい一つです。",
    image: "assets/images/product-11.jpg"
  },
  {
    id: "12",
    sku: "SKU012",
    slug: "wool-muffler",
    name: "ウールマフラー",
    category: "小物",
    price: 11610,
    regularPrice: 12900,
    saleUntil: "2027-01-09",
    color: "#D4A62A",
    colors: ["マスタードイエロー", "ダークグレー", "オフホワイト"],
    sizes: SIZES_FREE,
    desc: "やわらかなウール素材のたっぷりサイズ。首もとに、冬のコーディネートのアクセントになるマスタードイエローを。",
    image: "assets/images/product-12.jpg"
  },
  {
    id: "13",
    sku: "SKU013",
    slug: "faux-leather-jacket",
    name: "フェイクレザーショートジャケット",
    category: "アウター",
    price: 25900,
    color: "#5A3A2A",
    colors: ["ダークブラウン", "ブラック"],
    sizes: SIZES_APPAREL,
    desc: "やわらかな合成皮革(ポリウレタン)のショートジャケット。つやを抑えたマットな質感で、スタンドネックのすっきりとしたデザイン。着丈は約50cmと短めで、スカートにもパンツにも合わせやすい一着です。",
    image: "assets/images/product-13.jpg"
  },
  {
    id: "14",
    sku: "SKU014",
    slug: "light-padded-coat",
    name: "軽量中綿ステンカラーコート",
    category: "アウター",
    price: 27900,
    color: "#CDB48E",
    colors: ["サンドベージュ", "ブラック"],
    sizes: SIZES_APPAREL,
    desc: "軽くて暖かい、化繊の中綿入りステンカラーコート。表地はなめらかなポリエステルで、水や汚れを気にせず着られます。着丈は約80cmのやや短め丈で、前合わせは見えないスナップボタン。通勤にも普段着にも使えます。",
    image: "assets/images/product-14.jpg"
  },
  {
    id: "15",
    sku: "SKU015",
    slug: "mini-shoulder-bag",
    name: "ショルダーバッグ(ミニ)",
    category: "バッグ",
    price: 12900,
    color: "#B8774A",
    colors: ["キャメルブラウン", "ブラック"],
    sizes: SIZES_FREE,
    desc: "手のひらに収まるコンパクトなショルダーバッグ。かぶせ型の台形フォルムで、スマートフォンと財布、小さなポーチが入ります。ストラップは長さを調整でき、肩がけにも斜めがけにも使えます。",
    image: "assets/images/product-15.jpg"
  },
  {
    id: "16",
    sku: "SKU016",
    slug: "knit-gloves",
    name: "ニット手袋",
    category: "小物",
    price: 6900,
    color: "#CDBBA0",
    colors: ["オートミール", "チャコールグレー"],
    sizes: SIZES_FREE,
    desc: "ふっくらとしたケーブル編みのニット手袋。手首はリブ編みで、風が入りにくい作りです。やわらかな風合いのオートミールが、冬のコートやマフラーによくなじみます。",
    image: "assets/images/product-16.jpg"
  },
  {
    id: "17",
    sku: "SKU017",
    slug: "knit-cap",
    name: "ニットキャップ",
    category: "小物",
    price: 5900,
    color: "#6B7048",
    colors: ["モスグリーン", "オートミール", "ブラック"],
    sizes: SIZES_FREE,
    desc: "折り返しのあるシンプルなリブ編みのニットキャップ。よく伸びるので、頭の形になじみます。深みのあるモスグリーンが、冬のコーディネートのアクセントになります。",
    image: "assets/images/product-17.jpg"
  }
];

// 商品ページのURL(商品ごとの静的ページ)。prefix は、階層が違うページから呼ぶ時の "../" など
function productUrl(product, prefix) {
  return (prefix || "") + "products/" + product.slug + ".html";
}

// カテゴリごとのページ(category/<slug>.html)。prefix は、階層が違うページから呼ぶ時の "../" など
const CATEGORY_SLUGS = { "トップス": "tops", "ワンピース": "onepiece", "ボトムス": "bottoms", "アウター": "outerwear", "シューズ": "shoes", "バッグ": "bags", "小物": "accessories" };
function categoryUrl(category, prefix) {
  return (prefix || "") + "category/" + CATEGORY_SLUGS[category] + ".html";
}

// ラインナップの絞り込み用カテゴリ(表示順)
const PRODUCT_CATEGORIES = ["トップス", "ワンピース", "ボトムス", "アウター", "シューズ", "バッグ", "小物"];

// GA4のitem形式に変換するヘルパー
function toGA4Item(product, quantity) {
  return {
    item_id: product.sku,
    item_name: product.name,
    item_category: product.category,
    item_brand: "TONE LAB",
    price: product.price,
    discount: product.regularPrice ? product.regularPrice - product.price : 0,
    quantity: quantity || 1
  };
}

// 価格の表示用HTML。セール中の商品(regularPriceあり)は、通常価格を打ち消し線で並べる
function priceHtml(p) {
  if (p.regularPrice) {
    return '<s class="price-regular">¥' + p.regularPrice.toLocaleString() + '</s> <span class="price-sale">¥' + p.price.toLocaleString() + '</span>';
  }
  return '¥' + p.price.toLocaleString();
}

function getProductById(id) {
  return PRODUCTS.find(p => p.id === String(id));
}
