/*
 * くらコレ フォームの送信先
 * ------------------------------------------------------------
 * Googleスプレッドシートにためる仕組み（Google Apps Script）を公開したら、
 * そのURL（https://script.google.com/macros/s/……/exec）を formEndpoint に貼る。
 * 空のあいだは「試作」として、入力チェックだけ行い送信しない。
 */
window.KURACOLLE_CONFIG = {
  formEndpoint: "",
  // Googleアナリティクスの測定ID（G-から始まる文字）。空のあいだは計測しない
  gaId: "",
};
