// 初期の用語データ（60語）
// scene（会話シーン）がある用語が、業務（クイズ）で出題されます。
// ※チェックポイント2の試作品では、会話シーンはサンプルの5語だけです。
window.App = window.App || {};
window.App.DEFAULT_TERMS = [
  // ===== hardware =====
  { id: "t001", category: "hardware", term: "CPU", reading: "Central Processing Unit / 中央処理装置", desc: "コンピュータの頭脳にあたる装置。プログラムの命令を解釈・実行し、演算や各装置の制御を行う。性能はクロック周波数やコア数などで表される。" },
  { id: "t002", category: "hardware", term: "メモリ", reading: "主記憶装置 / RAM", desc: "CPUが処理するプログラムやデータを一時的に保存する装置。読み書きが高速だが、電源を切ると内容が消える（揮発性）。" },
  { id: "t003", category: "hardware", term: "SSD", reading: "Solid State Drive", desc: "フラッシュメモリを使った補助記憶装置。HDDより読み書きが高速で、衝撃に強く静か。電源を切ってもデータが消えない（不揮発性）。" },
  { id: "t004", category: "hardware", term: "GPU", reading: "Graphics Processing Unit", desc: "画像処理に特化したプロセッサ。多数の演算を同時に並列処理できるため、3D描画のほか機械学習の計算にも広く使われる。" },
  { id: "t005", category: "hardware", term: "キャッシュメモリ", reading: "Cache Memory", desc: "CPUとメインメモリの速度差を埋めるために置かれる、小容量で高速なメモリ。よく使うデータを保持して処理を速くする。" },
  { id: "t006", category: "hardware", term: "ビットとバイト", reading: "bit / byte", desc: "ビットは0か1を表す情報の最小単位。8ビットをまとめて1バイトといい、1バイトで256通りの値を表せる。" },
  // ===== software =====
  { id: "t007", category: "software", term: "OS", reading: "Operating System / オペレーティングシステム", desc: "ハードウェアを管理し、アプリケーションが動作するための基盤を提供する基本ソフトウェア。Windows、macOS、Linux、Android、iOS などがある。" },
  { id: "t008", category: "software", term: "プロセス", reading: "Process", desc: "実行中のプログラムのこと。OSはプロセスごとにメモリなどの資源を割り当て、切り替えながら複数のプログラムを動かす。" },
  { id: "t009", category: "software", term: "スレッド", reading: "Thread", desc: "プロセスの中で実行される処理の流れの単位。1つのプロセスで複数のスレッドを動かすと、処理を並行して進められる。" },
  { id: "t010", category: "software", term: "仮想メモリ", reading: "Virtual Memory", desc: "ストレージの一部をメモリのように使い、実際のメモリ容量より大きな記憶領域があるように見せる仕組み。" },
  { id: "t011", category: "software", term: "ミドルウェア", reading: "Middleware", desc: "OSとアプリケーションの間で働き、共通の機能を提供するソフトウェア。データベース管理システムやWebサーバなどが該当する。" },
  { id: "t012", category: "software", term: "オープンソース", reading: "Open Source Software / OSS", desc: "ソースコードが公開され、誰でも利用・改変・再配布できるソフトウェア。Linux、Python、Firefox などが代表例。" },
  // ===== programming =====
  { id: "t013", category: "programming", term: "コンパイラ", reading: "Compiler", desc: "C言語などの高水準言語で書かれたソースコードを、実行前にまとめて機械語などの低水準な形式に翻訳するプログラム。" },
  { id: "t014", category: "programming", term: "変数", reading: "Variable", desc: "データを一時的に入れておくための名前付きの入れ物。値を代入したり、後から読み出したり書き換えたりできる。" },
  { id: "t015", category: "programming", term: "関数", reading: "Function", desc: "特定の処理をひとまとめにして名前を付けたもの。引数を受け取り、処理結果を戻り値として返す。同じ処理を何度も使い回せる。" },
  { id: "t016", category: "programming", term: "オブジェクト指向", reading: "Object-Oriented Programming / OOP", desc: "データとそれを操作する処理をひとまとまりの「オブジェクト」として扱うプログラミングの考え方。カプセル化・継承・ポリモーフィズムが主な特徴。" },
  { id: "t017", category: "programming", term: "例外処理", reading: "Exception Handling", desc: "プログラム実行中に発生したエラー（例外）を捕まえて、適切に対処する仕組み。try〜catch などの構文で書く。" },
  { id: "t018", category: "programming", term: "ライブラリ", reading: "Library", desc: "よく使う機能を部品としてまとめ、他のプログラムから呼び出して使えるようにしたもの。" },
  // ===== algorithm =====
  { id: "t019", category: "algorithm", term: "アルゴリズム", reading: "Algorithm", desc: "問題を解決するための明確な手順のこと。同じ問題でも手順によって処理時間や必要なメモリ量が異なる。" },
  { id: "t020", category: "algorithm", term: "計算量", reading: "Computational Complexity / O記法", desc: "アルゴリズムの効率を、入力サイズに対する処理時間やメモリ量の増え方で表したもの。O(n)、O(log n) のようにO記法で書く。" },
  { id: "t021", category: "algorithm", term: "スタック", reading: "Stack / LIFO", desc: "最後に入れたデータを最初に取り出す（後入れ先出し）データ構造。関数呼び出しの管理や「元に戻す」機能に使われる。" },
  { id: "t022", category: "algorithm", term: "キュー", reading: "Queue / FIFO", desc: "最初に入れたデータを最初に取り出す（先入れ先出し）データ構造。順番待ちの処理や印刷待ちなどに使われる。" },
  { id: "t023", category: "algorithm", term: "二分探索", reading: "Binary Search", desc: "整列済みのデータの中央と比較し、探す範囲を半分ずつ絞り込む探索方法。計算量は O(log n) で高速。" },
  { id: "t024", category: "algorithm", term: "ハッシュテーブル", reading: "Hash Table", desc: "キーをハッシュ関数で変換した値を格納場所として使うデータ構造。平均してO(1)の速さで検索・追加ができる。" },
  // ===== network =====
  { id: "t025", category: "network", term: "IPアドレス", reading: "Internet Protocol Address", desc: "ネットワーク上の機器を識別するための番号。IPv4 は32ビット（例: 192.168.0.1）、IPv6 は128ビットで表される。" },
  {
    id: "t026",
    category: "network",
    term: "DNS",
    reading: "Domain Name System",
    desc: "「example.com」のようなドメイン名と IPアドレスを対応付ける仕組み。人が覚えやすい名前で Web サイトなどにアクセスできるようにする。",
    analogy: "ネットの「電話帳」のようなもの。名前から住所（IPアドレス）を調べてくれる。",
    scene: {
      channel: "incident",
      title: "障害対応",
      lines: [
        { who: "suzuki", text: "【障害】サイトにアクセスできないという問い合わせが3件。" },
        { who: "suzuki", text: "サーバは正常に動いてる。" },
        { who: "sato", text: "昨日の夜にサーバを引っ越したんですよね。DNS の切り替え、まだ反映されてないのかも？" },
        { who: "suzuki", text: "確認する。" }
      ],
      role: "サーバを引っ越したのに、サイトの名前がまだ古い住所（IPアドレス）を指しているかもしれない、という話をしていたんだ。",
      reaction: { who: "sato", text: "そうそう！ だから古い引っ越し先を見に行っちゃってるのかもね 👍" }
    }
  },
  { id: "t027", category: "network", term: "TCP/IP", reading: "Transmission Control Protocol / Internet Protocol", desc: "インターネットで標準的に使われる通信プロトコル群。IP が宛先までの経路制御を、TCP がデータを確実に順序どおり届ける役割を担う。" },
  { id: "t028", category: "network", term: "ルータ", reading: "Router", desc: "異なるネットワーク同士を接続し、IPアドレスをもとにデータの転送先（経路）を決める機器。" },
  { id: "t029", category: "network", term: "ポート番号", reading: "Port Number", desc: "1台のコンピュータ上で、通信相手となるアプリケーションを区別するための番号。HTTPは80番、HTTPSは443番が使われる。" },
  { id: "t030", category: "network", term: "DHCP", reading: "Dynamic Host Configuration Protocol", desc: "ネットワークに接続した機器に、IPアドレスなどの設定を自動で割り当てるプロトコル。" },
  // ===== web =====
  { id: "t031", category: "web", term: "HTTP / HTTPS", reading: "Hypertext Transfer Protocol (Secure)", desc: "Web ブラウザと Web サーバの間でデータをやり取りするためのプロトコル。HTTPS は TLS で通信を暗号化し、盗聴や改ざんを防ぐ。" },
  { id: "t032", category: "web", term: "HTML", reading: "HyperText Markup Language", desc: "Webページの構造を記述するマークアップ言語。見出しや段落、リンク、画像などをタグで表す。" },
  { id: "t033", category: "web", term: "CSS", reading: "Cascading Style Sheets", desc: "Webページの色、文字の大きさ、レイアウトなど見た目を指定する言語。HTMLと組み合わせて使う。" },
  { id: "t034", category: "web", term: "Cookie", reading: "クッキー", desc: "Webサイトがブラウザに保存させる小さなデータ。ログイン状態の保持や、利用者ごとの設定の記憶などに使われる。" },
  {
    id: "t035",
    category: "web",
    term: "API",
    reading: "Application Programming Interface",
    desc: "ソフトウェア同士が機能やデータをやり取りするための窓口・取り決め。Web API を使うと、外部サービスの機能を自分のプログラムから利用できる。",
    analogy: "お店の「注文カウンター」のようなもの。厨房の中を知らなくても、決まった頼み方をすれば料理（機能やデータ）が出てくる。",
    scene: {
      channel: "client-hanamaru",
      title: "お客様との打ち合わせ",
      lines: [
        { who: "nakamura", text: "お世話になっております。弊社の予約サイトに、地図を表示したいと考えております。" },
        { who: "nakamura", text: "地図を一から作るのは大変でしょうか……？" },
        { who: "sato", text: "地図サービスが公開している API を使えば、一から作らなくても大丈夫です。お店の住所を渡すだけで、地図を表示できます。" },
        { who: "nakamura", text: "それは助かります！" }
      ],
      role: "地図サービスの機能を借りれば、地図を自作しなくて済む、という提案をしていたんだ。",
      reaction: { who: "sato", text: "ばっちり！ 他のサービスの機能を『借りる』ための窓口だね" }
    }
  },
  { id: "t036", category: "web", term: "JSON", reading: "JavaScript Object Notation", desc: "データを「キーと値」の組で表すテキスト形式。軽量で読みやすく、Web APIのデータ交換で広く使われる。" },
  // ===== security =====
  { id: "t037", category: "security", term: "暗号化", reading: "Encryption", desc: "データを第三者に読めない形に変換すること。元に戻すことを復号という。共通鍵暗号と公開鍵暗号がある。" },
  { id: "t038", category: "security", term: "公開鍵暗号", reading: "Public-Key Cryptography", desc: "公開鍵と秘密鍵のペアを使う暗号方式。公開鍵で暗号化したデータは、対になる秘密鍵でしか復号できない。RSA などがある。" },
  { id: "t039", category: "security", term: "ハッシュ関数", reading: "Hash Function", desc: "任意のデータから固定長の値（ハッシュ値）を作る関数。元のデータに戻せない性質を利用し、パスワード保存や改ざん検知に使う。" },
  { id: "t040", category: "security", term: "ファイアウォール", reading: "Firewall", desc: "ネットワークの境界で通信を監視し、あらかじめ決めたルールに基づいて不正な通信を遮断するセキュリティの仕組み。" },
  {
    id: "t041",
    category: "security",
    term: "多要素認証",
    reading: "Multi-Factor Authentication / MFA",
    desc: "パスワード（知識）に加え、スマートフォン（所持）や指紋（生体）など、異なる種類の要素を組み合わせて本人確認する方法。",
    analogy: "家の鍵（持っているもの）と暗証番号（知っているもの）の両方が必要な金庫のようなもの。",
    scene: {
      channel: "security",
      title: "朝会",
      lines: [
        { who: "yamamoto", text: "おはようございます。念のための連絡です。" },
        { who: "yamamoto", text: "最近、社員のパスワードを狙ったフィッシングメールが増えています。来月から、社内システムのログインに多要素認証を必須にします。" },
        { who: "takahashi", text: "ログインのたびに、スマホのアプリで確認する形ですか？" },
        { who: "yamamoto", text: "はい。パスワードが漏れても、スマホがなければ入れません。" }
      ],
      role: "パスワードが盗まれても、スマホがなければログインできないようにしよう、という話をしていたんだ。",
      reaction: { who: "yamamoto", text: "その通りです。『知っているもの』と『持っているもの』の組み合わせですね 🔐" }
    }
  },
  { id: "t042", category: "security", term: "SQLインジェクション", reading: "SQL Injection", desc: "入力欄に不正なSQL文を入力し、データベースを不正に操作する攻撃。入力値を適切に処理（プレースホルダの利用など）して防ぐ。" },
  // ===== database =====
  { id: "t043", category: "database", term: "SQL", reading: "Structured Query Language", desc: "リレーショナルデータベースを操作するための言語。SELECT（検索）、INSERT（追加）、UPDATE（更新）、DELETE（削除）などの命令がある。" },
  { id: "t044", category: "database", term: "主キー", reading: "Primary Key", desc: "表の中で各行を一意に識別するための列。値の重複や空（NULL）は許されない。" },
  { id: "t045", category: "database", term: "正規化", reading: "Normalization", desc: "データの重複や矛盾をなくすために、表を適切に分割して整理すること。第1正規形〜第3正規形などの段階がある。" },
  { id: "t046", category: "database", term: "トランザクション", reading: "Transaction", desc: "複数の処理をひとまとまりとして扱う単位。すべて成功（コミット）か、すべて取り消し（ロールバック）のどちらかになる。" },
  {
    id: "t047",
    category: "database",
    term: "インデックス",
    reading: "Index / 索引",
    desc: "データの検索を速くするために作る索引。本の索引のように、目的の行をすばやく見つけられる。",
    analogy: "本の巻末の「索引」と同じ。全ページをめくらずに目的の場所へ飛べる。",
    scene: {
      channel: "dev-review",
      title: "設計レビュー",
      lines: [
        { who: "takahashi", text: "会員一覧の画面、表示に8秒かかるってお客様から指摘ありました。来週のリリースまでに直したいです。" },
        { who: "sato", text: "会員テーブル、いま50万件あるからね。検索に使ってる「メールアドレス」の列にインデックスを張れば、かなり速くなるはず。" },
        { who: "takahashi", text: "作業量はどれくらいですか？" },
        { who: "sato", text: "半日あれば。" }
      ],
      role: "50万件を毎回最初から探していたから遅かった。だから、よく検索する列に索引を作ろう、という話だよ。",
      reaction: { who: "sato", text: "正解！ これで8秒が一瞬になるはず 🚀" }
    }
  },
  { id: "t048", category: "database", term: "NoSQL", reading: "Not only SQL", desc: "表形式にこだわらないデータベースの総称。キー・バリュー型やドキュメント型などがあり、大量データや柔軟な構造に向く。" },
  // ===== ai =====
  { id: "t049", category: "ai", term: "機械学習", reading: "Machine Learning", desc: "大量のデータからコンピュータが規則性やパターンを学習し、予測や分類を行えるようにする技術。AIの中心的な手法。" },
  { id: "t050", category: "ai", term: "深層学習", reading: "Deep Learning / ディープラーニング", desc: "多層のニューラルネットワークを使う機械学習の手法。画像認識や音声認識、自然言語処理で大きな成果を上げている。" },
  { id: "t051", category: "ai", term: "教師あり学習", reading: "Supervised Learning", desc: "正解（ラベル）付きのデータを使って学習する機械学習の方法。分類や回帰の問題に使われる。" },
  {
    id: "t052",
    category: "ai",
    term: "過学習",
    reading: "Overfitting",
    desc: "学習データに過度に適合してしまい、未知のデータに対する予測精度が下がる状態。",
    analogy: "テストの過去問を丸暗記して、本番の新しい問題が解けない状態に似ている。",
    scene: {
      channel: "data-ai",
      title: "AI勉強会",
      lines: [
        { who: "ito", text: "商品のおすすめAI、テストデータで試したら正解率99%でした！" },
        { who: "sato", text: "おお、すごい。……でも、本番データだと？" },
        { who: "ito", text: "……62%でした。学習に使ったデータに合わせすぎて、新しいデータに弱くなってるみたいです。" }
      ],
      role: "手元のデータでは99%なのに、本番では62%に落ちてしまった、という話だったんだ。",
      reaction: { who: "ito", text: "正解です……！ データを増やして、もう一回やり直します 😇" }
    }
  },
  { id: "t053", category: "ai", term: "大規模言語モデル", reading: "Large Language Model / LLM", desc: "膨大な文章データで学習した、文章の理解や生成ができるAIモデル。対話型AIや翻訳、要約などに利用される。" },
  { id: "t054", category: "ai", term: "生成AI", reading: "Generative AI", desc: "学習したデータをもとに、文章・画像・音声・プログラムなどの新しいコンテンツを作り出すAI。" },
  // ===== cloud =====
  { id: "t055", category: "cloud", term: "クラウドコンピューティング", reading: "Cloud Computing", desc: "サーバやストレージ、ソフトウェアなどをインターネット経由で必要な分だけ利用する形態。" },
  { id: "t056", category: "cloud", term: "コンテナ", reading: "Container / 例: Docker", desc: "アプリケーションと実行に必要な環境をひとまとめにして、他と隔離して動かす技術。仮想マシンより軽量で起動が速い。" },
  { id: "t057", category: "cloud", term: "ロードバランサ", reading: "Load Balancer / 負荷分散装置", desc: "大量のアクセスを複数のサーバに振り分け、負荷を分散させる仕組み。処理能力と可用性を高める。" },
  { id: "t058", category: "cloud", term: "Git", reading: "ギット", desc: "代表的な分散型バージョン管理システム。コミットで変更を記録し、ブランチで作業を分けて並行開発できる。" },
  { id: "t059", category: "cloud", term: "CI/CD", reading: "Continuous Integration / Continuous Delivery", desc: "コードの変更を自動でビルド・テストし（CI）、自動で本番環境などへ届ける（CD）仕組み。" },
  { id: "t060", category: "cloud", term: "リファクタリング", reading: "Refactoring", desc: "プログラムの動作を変えずに、内部の構造を読みやすく保守しやすい形に整理すること。" }
];
