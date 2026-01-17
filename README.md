# Chronos Atelier LP (デモ)

Google広告向けの1ページLPデモです。外部依存なしで、`index.html` をそのまま開いてプレビューできます。

## 使い方（静的プレビュー）

1. `index.html` をブラウザで開きます。
2. `css/styles.css` と `js/main.js` が同じ階層にあることを確認します。

## WordPressへの載せ方

### 方法A: 固定ページに「カスタムHTML」で貼る（簡易）

1. 固定ページを新規作成。
2. ブロックエディタで「カスタムHTML」ブロックを追加。
3. `index.html` の `body` 内をコピーして貼り付け。
4. テーマの「追加CSS」または `head` に `css/styles.css` の内容を貼り付け。
5. `js/main.js` の内容をフッターに貼り付け。

### 方法B: LP用テンプレートを追加（推奨）

1. テーマに `page-lp-chronos.php` を追加し、`index.html` の `body` 内を出力。
2. `functions.php` にページスラッグでの条件分岐を追加し、LP専用CSS/JSを読み込み。

例: `functions.php`

```php
function chronos_lp_assets() {
  if (is_page('lp-chronos')) {
    wp_enqueue_style('chronos-lp', get_stylesheet_directory_uri() . '/lp/css/styles.css', array(), '1.0');
    wp_enqueue_script('chronos-lp', get_stylesheet_directory_uri() . '/lp/js/main.js', array(), '1.0', true);
  }
}
add_action('wp_enqueue_scripts', 'chronos_lp_assets');
```

## ファイル構成

- `index.html` 静的プレビュー用
- `css/styles.css` LP専用スタイル
- `js/main.js` フォーム/アコーディオン/計測
- `assets/logo.svg` ロゴダミー
- `assets/hero.svg` ヒーロー用抽象SVG

## 備考

- フォームはデモ仕様の疑似送信です。
- `window.dataLayer` へ `cta_click` / `form_start` / `form_submit` / `form_success` / `tel_click` / `map_click` を送出します。
- 実案件では根拠確認が必要な表現に注釈が入っています。
