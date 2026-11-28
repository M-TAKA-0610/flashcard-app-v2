// 初期の用語データ（60語・すべて会話シーン付き）
// scene.lines の中の用語（または keywords）がハイライトされ、逆引き問題では「？？？」で伏せられます。
window.App = window.App || {};
window.App.DEFAULT_TERMS = [
  // ===== hardware =====
  {
    id: "t001",
    category: "hardware",
    term: "CPU",
    reading: "Central Processing Unit / 中央処理装置",
    desc: "コンピュータの頭脳にあたる装置。プログラムの命令を解釈・実行し、演算や各装置の制御を行う。性能はクロック周波数やコア数などで表される。",
    analogy: "パソコンの「頭脳」。計算や命令の実行を一手に引き受ける。",
    scene: {
      channel: "pc-support",
      title: "PCの相談",
      lines: [
        { who: "takahashi", text: "動画の書き出しが遅くて、会議資料の準備が間に合わないんです……" },
        { who: "sato", text: "タスクマネージャーを見ると、CPU の使用率が100%に張り付いてますね。" },
        { who: "sato", text: "計算を担当する部品がフル稼働している状態です。コア数の多いPCに替えるのが早いかもしれません。" }
      ],
      role: "動画の書き出しで、計算を担当する部品が手一杯になっていて、それで遅くなっている、という話をしていたんだ。",
      reaction: { who: "sato", text: "そう、計算担当の部品だね 👍" }
    }
  },
  {
    id: "t002",
    category: "hardware",
    term: "メモリ",
    reading: "主記憶装置 / RAM",
    desc: "CPUが処理するプログラムやデータを一時的に保存する装置。読み書きが高速だが、電源を切ると内容が消える（揮発性）。",
    analogy: "作業机の広さ。広いほど、たくさんの資料を同時に広げておける。",
    scene: {
      channel: "pc-support",
      title: "PCの相談",
      lines: [
        { who: "takahashi", text: "ブラウザのタブを50個開いたら、PCがカクカクになりました……" },
        { who: "suzuki", text: "メモリ 不足。8GBしかない。" },
        { who: "sato", text: "作業中のデータを置いておく場所がいっぱいなんです。タブを閉じるか、16GBに増設しましょう。" }
      ],
      role: "タブを開きすぎて作業用の置き場所が足りなくなり、PCが遅くなっていた、という話だよ。",
      reaction: { who: "suzuki", text: "正解。増設の申請、出しておく。" }
    }
  },
  {
    id: "t003",
    category: "hardware",
    term: "SSD",
    reading: "Solid State Drive",
    desc: "フラッシュメモリを使った補助記憶装置。HDDより読み書きが高速で、衝撃に強く静か。電源を切ってもデータが消えない（不揮発性）。",
    analogy: "本棚を端から探す（HDD）のではなく、手元の端末で一瞬で開くイメージ。",
    scene: {
      channel: "pc-support",
      title: "機材の買い替え",
      lines: [
        { who: "takahashi", text: "新しい開発用PC、HDDモデルの方が2万円安いんですが……" },
        { who: "sato", text: "起動やビルドの速さが全然違うので、SSD モデルにしましょう。待ち時間が減れば元は取れます。" },
        { who: "suzuki", text: "異論なし。" }
      ],
      role: "読み書きが速い記憶装置を選べば、開発の待ち時間が減る、という判断をしていたんだ。",
      reaction: { who: "sato", text: "そうそう。速さは正義！" }
    }
  },
  {
    id: "t004",
    category: "hardware",
    term: "GPU",
    reading: "Graphics Processing Unit",
    desc: "画像処理に特化したプロセッサ。多数の演算を同時に並列処理できるため、3D描画のほか機械学習の計算にも広く使われる。",
    analogy: "1人の天才（CPU）ではなく、大勢で同時に計算する作業チーム。",
    scene: {
      channel: "data-ai",
      title: "予算の相談",
      lines: [
        { who: "ito", text: "画像認識AIの学習、ノートPCだと3日かかりそうです……" },
        { who: "sato", text: "GPU を積んだクラウドのサーバを借りれば、数時間で終わるかもね。" },
        { who: "takahashi", text: "費用はどれくらいですか？" },
        { who: "ito", text: "1時間あたり数百円くらいです！" }
      ],
      role: "大量の計算を並列でこなせる部品を使えば、AIの学習時間を大幅に短縮できる、という話だよ。",
      reaction: { who: "ito", text: "そうなんです！ 並列計算が得意なんですよ〜！" }
    }
  },
  {
    id: "t005",
    category: "hardware",
    term: "キャッシュメモリ",
    reading: "Cache Memory",
    desc: "CPUとメインメモリの速度差を埋めるために置かれる、小容量で高速なメモリ。よく使うデータを保持して処理を速くする。",
    analogy: "よく使う文房具を、引き出しではなく机の上に出しておくようなもの。",
    scene: {
      channel: "study-session",
      title: "技術勉強会",
      lines: [
        { who: "sato", text: "今日は「CPUはなぜ速く動けるのか」の話をします。" },
        { who: "sato", text: "メインメモリから毎回データを取ってくると遅いので、CPUのすぐそばに キャッシュメモリ という小さくて速い置き場があるんです。" },
        { who: "ito", text: "よく使うものを手元に置いておく作戦ですね。" }
      ],
      role: "CPUとメモリの速度差を埋めるために、よく使うデータを手元に置いている、という説明だったんだ。",
      reaction: { who: "sato", text: "正解！ 勉強会の内容、ばっちりだね" }
    }
  },
  {
    id: "t006",
    category: "hardware",
    term: "ビットとバイト",
    reading: "bit / byte",
    desc: "ビットは0か1を表す情報の最小単位。8ビットをまとめて1バイトといい、1バイトで256通りの値を表せる。",
    keywords: ["ビット", "バイト"],
    analogy: "ビットは「スイッチ1個」、バイトは「スイッチ8個のセット」。",
    scene: {
      channel: "client-hanamaru",
      title: "お客様との打ち合わせ",
      lines: [
        { who: "nakamura", text: "御社の回線は100Mbpsと伺いましたが、100MBのファイルが1秒で送れるわけではないのですか？" },
        { who: "sato", text: "はい。Mbps の b はビット、MB の B はバイトで、1バイトは8ビットなんです。" },
        { who: "sato", text: "なので、理論上でも約8秒かかります。" },
        { who: "nakamura", text: "単位が違ったのですね！" }
      ],
      role: "回線速度（ビット）とファイルの大きさ（バイト）は単位が違うので、8倍の差が出る、という説明だったんだ。",
      reaction: { who: "sato", text: "そのとおり！ お客様にもうまく説明できそうだね" }
    }
  },
  // ===== software =====
  {
    id: "t007",
    category: "software",
    term: "OS",
    reading: "Operating System / オペレーティングシステム",
    desc: "ハードウェアを管理し、アプリケーションが動作するための基盤を提供する基本ソフトウェア。Windows、macOS、Linux、Android、iOS などがある。",
    analogy: "建物の土台と管理人。アプリはその上に建つお店。",
    scene: {
      channel: "dev-general",
      title: "お客様からの質問",
      lines: [
        { who: "takahashi", text: "お客様から「アプリはWindowsでもMacでも動きますか？」という質問が来ています。" },
        { who: "sato", text: "普通のアプリなら OS ごとに作り分けや動作確認が必要ですね。" },
        { who: "sato", text: "今回はブラウザで動くWebアプリなので、どちらでも大丈夫です。" }
      ],
      role: "パソコンの基本ソフトが違っても、作ったアプリが動くかどうか、を確認していたんだ。",
      reaction: { who: "sato", text: "正解！ Windows や macOS のことだね" }
    }
  },
  {
    id: "t008",
    category: "software",
    term: "プロセス",
    reading: "Process",
    desc: "実行中のプログラムのこと。OSはプロセスごとにメモリなどの資源を割り当て、切り替えながら複数のプログラムを動かす。",
    analogy: "実行中のアプリ1つ1つ。タスクマネージャーに並んでいるもの。",
    scene: {
      channel: "incident",
      title: "障害対応",
      lines: [
        { who: "suzuki", text: "サーバが重い。原因調査中。" },
        { who: "suzuki", text: "古いバッチ処理の プロセス が3つ残ってて、メモリを食ってた。" },
        { who: "sato", text: "止まり損ねてたんですね。終了させて大丈夫です。" }
      ],
      role: "終わったはずのプログラムが実行中のまま残っていて、サーバの資源を使っていた、という話だよ。",
      reaction: { who: "suzuki", text: "正解。止めたら軽くなった。" }
    }
  },
  {
    id: "t009",
    category: "software",
    term: "スレッド",
    reading: "Thread",
    desc: "プロセスの中で実行される処理の流れの単位。1つのプロセスで複数のスレッドを動かすと、処理を並行して進められる。",
    analogy: "1人の料理人が、煮込みを火にかけたまま、並行して野菜を切るようなもの。",
    scene: {
      channel: "dev-review",
      title: "コードレビュー",
      lines: [
        { who: "sato", text: "画像のアップロード中に画面が固まるのは、処理を全部1本の流れでやってるからだね。" },
        { who: "sato", text: "アップロードは別の スレッド で動かせば、画面は操作できるままになるよ。" },
        { who: "takahashi", text: "ユーザーには嬉しい改善ですね。" }
      ],
      role: "時間のかかる処理を並行して動かして、画面が固まらないようにしよう、という提案だったんだ。",
      reaction: { who: "sato", text: "そうそう、処理の流れを分けるんだ" }
    }
  },
  {
    id: "t010",
    category: "software",
    term: "仮想メモリ",
    reading: "Virtual Memory",
    desc: "ストレージの一部をメモリのように使い、実際のメモリ容量より大きな記憶領域があるように見せる仕組み。",
    analogy: "机が狭いので、床（ストレージ）にも資料を広げて作業している状態。",
    scene: {
      channel: "pc-support",
      title: "PCの相談",
      lines: [
        { who: "takahashi", text: "メモリは8GBなのに、表示上は12GB使っていることになっています。壊れてますか？" },
        { who: "suzuki", text: "壊れてない。仮想メモリ。足りない分をSSDで代用してる。" },
        { who: "sato", text: "ただ、そのぶん遅くはなるので、増設した方がいいですね。" }
      ],
      role: "実際のメモリ以上に使えているのは、ストレージを一時的に代わりに使っているから、という説明だよ。",
      reaction: { who: "suzuki", text: "正解。" }
    }
  },
  {
    id: "t011",
    category: "software",
    term: "ミドルウェア",
    reading: "Middleware",
    desc: "OSとアプリケーションの間で働き、共通の機能を提供するソフトウェア。データベース管理システムやWebサーバなどが該当する。",
    analogy: "建物でいう水道や電気の設備。お店（アプリ）ごとに一から作らなくていい。",
    scene: {
      channel: "dev-general",
      title: "設計会議",
      lines: [
        { who: "takahashi", text: "新しい予約システム、全部自作すると何か月かかりますか？" },
        { who: "sato", text: "データベースやWebサーバのような ミドルウェア は既存のものを使いましょう。" },
        { who: "sato", text: "そうすれば、作るのは予約の画面と処理だけで済みます。" },
        { who: "takahashi", text: "それなら2か月でいけそうですね。" }
      ],
      role: "OSとアプリの間で共通の機能を担うソフトは既製品を使って、開発期間を短くしよう、という話だよ。",
      reaction: { who: "sato", text: "正解！ 縁の下の力持ちだね" }
    }
  },
  {
    id: "t012",
    category: "software",
    term: "オープンソース",
    reading: "Open Source Software / OSS",
    desc: "ソースコードが公開され、誰でも利用・改変・再配布できるソフトウェア。Linux、Python、Firefox などが代表例。",
    analogy: "レシピが公開されていて、誰でも作ったりアレンジしたりできる料理。",
    scene: {
      channel: "security",
      title: "ライセンス確認",
      lines: [
        { who: "yamamoto", text: "念のため確認です。新しく使うライブラリのライセンスは見ましたか？" },
        { who: "sato", text: "はい、MITライセンスの オープンソース なので、商用でも利用できます。" },
        { who: "yamamoto", text: "著作権表示だけは残しておいてくださいね。" }
      ],
      role: "ソースコードが公開されたソフトを仕事で使うときの、利用条件（ライセンス）を確認していたんだ。",
      reaction: { who: "yamamoto", text: "その通りです。ライセンスの確認もお忘れなく。" }
    }
  },
  // ===== programming =====
  {
    id: "t013",
    category: "programming",
    term: "コンパイラ",
    reading: "Compiler",
    desc: "C言語などの高水準言語で書かれたソースコードを、実行前にまとめて機械語などの低水準な形式に翻訳するプログラム。",
    analogy: "日本語の原稿を、まとめて英語の本に翻訳してくれる翻訳者。",
    scene: {
      channel: "dev-review",
      title: "ペアプログラミング",
      lines: [
        { who: "ito", text: "C言語のプログラム、書いたのに実行できません……" },
        { who: "sato", text: "まず コンパイラ で機械語に変換しないと動かないよ。gcc main.c ってやってみて。" },
        { who: "ito", text: "エラーが30個出ました 😇" }
      ],
      role: "書いたソースコードを、コンピュータが実行できる形にまとめて変換する手順が抜けていた、という話だよ。",
      reaction: { who: "sato", text: "正解！ エラー30個は一緒に直そう" }
    }
  },
  {
    id: "t014",
    category: "programming",
    term: "変数",
    reading: "Variable",
    desc: "データを一時的に入れておくための名前付きの入れ物。値を代入したり、後から読み出したり書き換えたりできる。",
    analogy: "中身を書いたラベルを貼った箱。",
    scene: {
      channel: "dev-review",
      title: "コードレビュー",
      lines: [
        { who: "sato", text: "この x とか tmp2 という 変数 名だと、何が入ってるか分からないね。" },
        { who: "sato", text: "userCount みたいに、中身が分かる名前を付けてね。" },
        { who: "takahashi", text: "名前って大事なんですね。" },
        { who: "sato", text: "半年後の自分が読むので。" }
      ],
      role: "データを入れておく箱の名前を、中身が分かるものにしよう、というレビューだったんだ。",
      reaction: { who: "sato", text: "そう。名前は未来の自分への手紙だよ" }
    }
  },
  {
    id: "t015",
    category: "programming",
    term: "関数",
    reading: "Function",
    desc: "特定の処理をひとまとめにして名前を付けたもの。引数を受け取り、処理結果を戻り値として返す。同じ処理を何度も使い回せる。",
    analogy: "自動販売機。お金（引数）を入れると、飲み物（戻り値）が出てくる。",
    scene: {
      channel: "dev-review",
      title: "コードレビュー",
      lines: [
        { who: "sato", text: "同じ消費税の計算が、5か所にコピーされてるね。" },
        { who: "sato", text: "関数 にまとめておけば、税率が変わっても1か所直すだけで済むよ。" },
        { who: "takahashi", text: "次の税率変更で泣かずに済みますね。" }
      ],
      role: "同じ処理をひとまとめにして名前を付け、使い回そう、という提案だったんだ。",
      reaction: { who: "sato", text: "正解！ コピペは1回までが目安かな" }
    }
  },
  {
    id: "t016",
    category: "programming",
    term: "オブジェクト指向",
    reading: "Object-Oriented Programming / OOP",
    desc: "データとそれを操作する処理をひとまとまりの「オブジェクト」として扱うプログラミングの考え方。カプセル化・継承・ポリモーフィズムが主な特徴。",
    analogy: "「犬」という設計図に、名前や年齢（データ）と、吠える・走る（処理）をまとめて持たせるイメージ。",
    scene: {
      channel: "study-session",
      title: "技術勉強会",
      lines: [
        { who: "sato", text: "今日のテーマは オブジェクト指向 です。" },
        { who: "sato", text: "たとえば「会員」というまとまりに、名前や住所のデータと、退会する・ポイントを足すといった処理をセットで持たせます。" },
        { who: "ito", text: "データと処理がばらばらにならないんですね。" }
      ],
      role: "データとそれを扱う処理を、1つのまとまりとして設計する考え方の勉強会だったんだ。",
      reaction: { who: "sato", text: "ばっちり！ 次はクラスの話をしようか" }
    }
  },
  {
    id: "t017",
    category: "programming",
    term: "例外処理",
    reading: "Exception Handling",
    desc: "プログラム実行中に発生したエラー（例外）を捕まえて、適切に対処する仕組み。try〜catch などの構文で書く。",
    analogy: "「雨が降ったら傘をさす」のように、困ったときにどうするかを決めておくこと。",
    scene: {
      channel: "incident",
      title: "障害の振り返り",
      lines: [
        { who: "suzuki", text: "決済画面が真っ白になる障害。外部の決済サービスが落ちてた。" },
        { who: "sato", text: "通信エラーのときの 例外処理 が抜けてましたね。" },
        { who: "sato", text: "エラーのときは「時間をおいて再度お試しください」と出すように直します。" },
        { who: "takahashi", text: "お客様への報告書に入れておきます。" }
      ],
      role: "想定外のエラーが起きたときの対処を書いておらず、画面が真っ白になってしまった、という話だよ。",
      reaction: { who: "sato", text: "正解。転ばぬ先の杖だね" }
    }
  },
  {
    id: "t018",
    category: "programming",
    term: "ライブラリ",
    reading: "Library",
    desc: "よく使う機能を部品としてまとめ、他のプログラムから呼び出して使えるようにしたもの。",
    analogy: "図書館の本のように、誰かが作った便利な部品を借りて使うもの。",
    scene: {
      channel: "dev-review",
      title: "見積もり相談",
      lines: [
        { who: "takahashi", text: "日付の計算処理、自分で作ると何日かかりますか？" },
        { who: "sato", text: "うるう年やタイムゾーンなど罠が多いので、定番の ライブラリ を使いましょう。半日で終わります。" },
        { who: "takahashi", text: "ぜひそれでお願いします。" }
      ],
      role: "難しい処理は自作せず、すでにある部品を使って工数を減らそう、という話だよ。",
      reaction: { who: "sato", text: "そうそう、車輪の再発明はしない！" }
    }
  },
  // ===== algorithm =====
  {
    id: "t019",
    category: "algorithm",
    term: "アルゴリズム",
    reading: "Algorithm",
    desc: "問題を解決するための明確な手順のこと。同じ問題でも手順によって処理時間や必要なメモリ量が異なる。",
    analogy: "料理のレシピ。同じ料理でも、手順の組み立て方で時間が変わる。",
    scene: {
      channel: "study-session",
      title: "改善の相談",
      lines: [
        { who: "takahashi", text: "配送ルートの自動作成、今は1件30分かかっているそうです。" },
        { who: "ito", text: "アルゴリズム を変えれば、数秒にできるかもしれません！" },
        { who: "sato", text: "同じ結果でも、手順次第で速さが全然違うからね。" }
      ],
      role: "問題を解く手順を見直せば、処理時間を劇的に縮められる、という話だったんだ。",
      reaction: { who: "ito", text: "正解です！ 手順がすべてなんです！" }
    }
  },
  {
    id: "t020",
    category: "algorithm",
    term: "計算量",
    reading: "Computational Complexity / O記法",
    desc: "アルゴリズムの効率を、入力サイズに対する処理時間やメモリ量の増え方で表したもの。O(n)、O(log n) のようにO記法で書く。",
    analogy: "「人数が増えると、作業時間がどれくらい増えるか」の見積もり。",
    scene: {
      channel: "dev-review",
      title: "コードレビュー",
      lines: [
        { who: "sato", text: "このコード、データが10件なら一瞬だけど、10万件だと二重ループで100億回まわるね。" },
        { who: "sato", text: "計算量 が O(n²) なので、ハッシュを使って O(n) にしよう。" },
        { who: "takahashi", text: "本番は10万件なので、助かりました……" }
      ],
      role: "データが増えたときに処理時間がどう増えるかを見積もって、手順を改善した、という話だよ。",
      reaction: { who: "sato", text: "正解！ データが増えたときを想像するのが大事" }
    }
  },
  {
    id: "t021",
    category: "algorithm",
    term: "スタック",
    reading: "Stack / LIFO",
    desc: "最後に入れたデータを最初に取り出す（後入れ先出し）データ構造。関数呼び出しの管理や「元に戻す」機能に使われる。",
    analogy: "積み重ねたお皿。最後に置いた皿から取る。",
    scene: {
      channel: "study-session",
      title: "技術勉強会",
      lines: [
        { who: "sato", text: "ブラウザの「戻る」ボタンって、どう作ってると思う？" },
        { who: "sato", text: "見たページを スタック に積んでいって、戻るときは一番上から取り出すんだ。" },
        { who: "ito", text: "最後に見たページから戻るのは、そういう仕組みなんですね。" }
      ],
      role: "後から入れたものを先に取り出す性質を、「戻る」機能に使っている、という説明だったんだ。",
      reaction: { who: "sato", text: "正解。後入れ先出しだね" }
    }
  },
  {
    id: "t022",
    category: "algorithm",
    term: "キュー",
    reading: "Queue / FIFO",
    desc: "最初に入れたデータを最初に取り出す（先入れ先出し）データ構造。順番待ちの処理や印刷待ちなどに使われる。",
    analogy: "レジの行列。先に並んだ人から順番に処理される。",
    scene: {
      channel: "incident",
      title: "障害対応",
      lines: [
        { who: "suzuki", text: "メール送信が遅延中。送信待ちの キュー に3万件たまってる。" },
        { who: "sato", text: "キャンペーンのメールを一斉送信したからですね。" },
        { who: "sato", text: "順番に処理されるので、1時間ほどで解消すると思います。" }
      ],
      role: "送信待ちのメールが順番待ちの列にたまっていて、先に入ったものから処理されている、という話だよ。",
      reaction: { who: "suzuki", text: "正解。先入れ先出し。" }
    }
  },
  {
    id: "t023",
    category: "algorithm",
    term: "二分探索",
    reading: "Binary Search",
    desc: "整列済みのデータの中央と比較し、探す範囲を半分ずつ絞り込む探索方法。計算量は O(log n) で高速。",
    analogy: "辞書を真ん中で開いて、前か後ろかで半分に絞っていく引き方。",
    scene: {
      channel: "study-session",
      title: "技術勉強会",
      lines: [
        { who: "ito", text: "1〜100の数当てゲーム、何回で当てられると思います？" },
        { who: "sato", text: "まず50か聞いて、大きいか小さいかで半分に絞る。二分探索 なら最大7回だね。" },
        { who: "ito", text: "正解です！" }
      ],
      role: "範囲を半分ずつ絞り込む探し方なら、少ない回数で見つけられる、という話だったんだ。",
      reaction: { who: "ito", text: "さすがです！ 半分、半分、半分……！" }
    }
  },
  {
    id: "t024",
    category: "algorithm",
    term: "ハッシュテーブル",
    reading: "Hash Table",
    desc: "キーをハッシュ関数で変換した値を格納場所として使うデータ構造。平均してO(1)の速さで検索・追加ができる。",
    analogy: "番号が決まったロッカー。番号からすぐに荷物を取り出せる。",
    scene: {
      channel: "dev-review",
      title: "コードレビュー",
      lines: [
        { who: "sato", text: "会員IDから名前を探すのに、毎回配列を頭から見てるね。" },
        { who: "sato", text: "ハッシュテーブル（JavaScriptなら Map）に入れておけば、一発で取り出せるよ。" },
        { who: "takahashi", text: "検索画面が速くなりそうですね。" }
      ],
      role: "キーからデータを一瞬で取り出せる仕組みを使って、検索を速くしよう、という指摘だったんだ。",
      reaction: { who: "sato", text: "正解！ 速さの秘密はそこなんだ" }
    }
  },
  // ===== network =====
  {
    id: "t025",
    category: "network",
    term: "IPアドレス",
    reading: "Internet Protocol Address",
    desc: "ネットワーク上の機器を識別するための番号。IPv4 は32ビット（例: 192.168.0.1）、IPv6 は128ビットで表される。",
    analogy: "ネットワーク上の「住所」。",
    scene: {
      channel: "infra-team",
      title: "トラブル相談",
      lines: [
        { who: "suzuki", text: "新しいプリンタ、社内の誰からも印刷できないらしい。" },
        { who: "sato", text: "IPアドレス が他のPCと重複してるのかも。同じ番号が2台あると、どっちに送ればいいか分からなくなるんです。" },
        { who: "suzuki", text: "当たり。設定し直した。" }
      ],
      role: "同じ住所（番号）が2台に割り当てられていて、データが正しく届かなかった、という話だよ。",
      reaction: { who: "sato", text: "正解！ 住所がかぶると届かないんだ" }
    }
  },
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
  {
    id: "t027",
    category: "network",
    term: "TCP/IP",
    reading: "Transmission Control Protocol / Internet Protocol",
    desc: "インターネットで標準的に使われる通信プロトコル群。IP が宛先までの経路制御を、TCP がデータを確実に順序どおり届ける役割を担う。",
    analogy: "宅配便の「住所のルール（IP）」と「受け取り確認のルール（TCP）」。",
    scene: {
      channel: "study-session",
      title: "技術勉強会",
      lines: [
        { who: "sato", text: "インターネットの通信は、TCP/IP という決まりごとの組み合わせで動いてるんだ。" },
        { who: "sato", text: "IPが宛先まで運ぶ役、TCPが届いたかを確認して、欠けたら送り直す役。" },
        { who: "ito", text: "宅配便の住所と、受け取りサインみたいですね。" }
      ],
      role: "インターネットで使われる通信ルールの役割分担を説明していたんだ。",
      reaction: { who: "sato", text: "正解。ネットの基本中の基本だね" }
    }
  },
  {
    id: "t028",
    category: "network",
    term: "ルータ",
    reading: "Router",
    desc: "異なるネットワーク同士を接続し、IPアドレスをもとにデータの転送先（経路）を決める機器。",
    analogy: "交差点の案内係。どの道に進めば目的地に着くかを決めてくれる。",
    scene: {
      channel: "infra-team",
      title: "オフィス移転",
      lines: [
        { who: "takahashi", text: "新オフィスのネットワーク、どんな機器が必要ですか？" },
        { who: "suzuki", text: "ルータ 1台、スイッチ2台、無線アクセスポイント4台。" },
        { who: "sato", text: "ルータが、オフィスのネットワークとインターネットをつなぐ玄関口になります。" }
      ],
      role: "社内のネットワークと外のネットワークをつなぐ機器を用意する話をしていたんだ。",
      reaction: { who: "suzuki", text: "正解。発注しておく。" }
    }
  },
  {
    id: "t029",
    category: "network",
    term: "ポート番号",
    reading: "Port Number",
    desc: "1台のコンピュータ上で、通信相手となるアプリケーションを区別するための番号。HTTPは80番、HTTPSは443番が使われる。",
    analogy: "マンションの部屋番号。建物（IPアドレス）は同じでも、どの部屋（アプリ）宛かを区別する。",
    scene: {
      channel: "incident",
      title: "障害対応",
      lines: [
        { who: "suzuki", text: "新サーバ、ブラウザから開けない。" },
        { who: "suzuki", text: "原因判明。443番が閉じてた。" },
        { who: "sato", text: "HTTPSは ポート番号 443を使うので、そこを開ける必要がありますね。" }
      ],
      role: "HTTPSの通信が使う番号が閉じていたので、サイトに接続できなかった、という話だよ。",
      reaction: { who: "suzuki", text: "正解。開けた。" }
    }
  },
  {
    id: "t030",
    category: "network",
    term: "DHCP",
    reading: "Dynamic Host Configuration Protocol",
    desc: "ネットワークに接続した機器に、IPアドレスなどの設定を自動で割り当てるプロトコル。",
    analogy: "ホテルのフロントが、チェックインした人に空いている部屋を割り振るようなもの。",
    scene: {
      channel: "pc-support",
      title: "新人PCの設定",
      lines: [
        { who: "takahashi", text: "新しいノートPCをWi-Fiにつないだんですが、IPアドレスって自分で設定するんですか？" },
        { who: "sato", text: "いえ、DHCP が自動で割り当ててくれるので、つなぐだけで大丈夫です。" },
        { who: "takahashi", text: "便利ですね！" }
      ],
      role: "機器をつなぐだけで、住所（IPアドレス）が自動で配られる仕組みの説明だったんだ。",
      reaction: { who: "sato", text: "正解！ 裏で自動的に配ってくれてるんだ" }
    }
  },
  // ===== web =====
  {
    id: "t031",
    category: "web",
    term: "HTTP / HTTPS",
    reading: "Hypertext Transfer Protocol (Secure)",
    desc: "Web ブラウザと Web サーバの間でデータをやり取りするためのプロトコル。HTTPS は TLS で通信を暗号化し、盗聴や改ざんを防ぐ。",
    keywords: ["HTTPS", "HTTP"],
    analogy: "HTTPははがき、HTTPSは封をした封筒。",
    scene: {
      channel: "client-hanamaru",
      title: "お客様との打ち合わせ",
      lines: [
        { who: "nakamura", text: "ブラウザに「保護されていない通信」と表示されると、お客様から言われまして……" },
        { who: "sato", text: "サイトが HTTP のままになっているためです。" },
        { who: "sato", text: "HTTPS に切り替えて、通信を暗号化しましょう。" },
        { who: "nakamura", text: "ぜひお願いします！" }
      ],
      role: "暗号化されていない通信のせいで警告が出ていたので、暗号化する方式に切り替えよう、という提案だよ。",
      reaction: { who: "sato", text: "正解！ 「S」は Secure の S だよ" }
    }
  },
  {
    id: "t032",
    category: "web",
    term: "HTML",
    reading: "HyperText Markup Language",
    desc: "Webページの構造を記述するマークアップ言語。見出しや段落、リンク、画像などをタグで表す。",
    analogy: "文章に「ここが見出し」「ここが段落」と付箋を貼っていく作業。",
    scene: {
      channel: "web-team",
      title: "改善の相談",
      lines: [
        { who: "takahashi", text: "ニュースページの見出しが、検索結果にうまく出ないそうです。" },
        { who: "sato", text: "見出しを HTML の h1 タグではなく、ただの太字で書いていましたね。" },
        { who: "sato", text: "構造を正しくタグ付けし直します。" }
      ],
      role: "ページの構造を正しく記述していなかったため、見出しとして認識されなかった、という話だよ。",
      reaction: { who: "sato", text: "正解！ 見た目だけじゃなく構造が大事" }
    }
  },
  {
    id: "t033",
    category: "web",
    term: "CSS",
    reading: "Cascading Style Sheets",
    desc: "Webページの色、文字の大きさ、レイアウトなど見た目を指定する言語。HTMLと組み合わせて使う。",
    analogy: "洋服のコーディネート。中身（HTML）は同じでも、見た目を着せ替えられる。",
    scene: {
      channel: "web-team",
      title: "デザイン変更",
      lines: [
        { who: "takahashi", text: "ボタンの色を、全ページで青から緑に変えたいとデザイナーさんが言っています。" },
        { who: "sato", text: "CSS で色を1か所にまとめてあるので、1行直せば全ページ変わりますよ。" },
        { who: "takahashi", text: "5分で終わるやつですね！" }
      ],
      role: "見た目の指定をまとめて管理しているので、一括で色を変えられる、という話だよ。",
      reaction: { who: "sato", text: "正解！ 見た目担当の言語だね" }
    }
  },
  {
    id: "t034",
    category: "web",
    term: "Cookie",
    reading: "クッキー",
    desc: "Webサイトがブラウザに保存させる小さなデータ。ログイン状態の保持や、利用者ごとの設定の記憶などに使われる。",
    analogy: "お店のスタンプカード。次に来たとき「前にも来た人だ」と分かる。",
    scene: {
      channel: "client-hanamaru",
      title: "お客様からの要望",
      lines: [
        { who: "nakamura", text: "サイトを開くたびに、毎回ログインし直しになると苦情が来ております。" },
        { who: "sato", text: "ログイン状態を Cookie に保存しておく期間が短すぎました。" },
        { who: "sato", text: "30日間はログインしたままになるよう延ばしますね。" }
      ],
      role: "ブラウザに保存しておくログイン情報の有効期間が短くて、すぐに切れていた、という話だよ。",
      reaction: { who: "sato", text: "正解！ ブラウザに預けておく小さなメモだね" }
    }
  },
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
  {
    id: "t036",
    category: "web",
    term: "JSON",
    reading: "JavaScript Object Notation",
    desc: "データを「キーと値」の組で表すテキスト形式。軽量で読みやすく、Web APIのデータ交換で広く使われる。",
    analogy: "「名前: 佐藤、年齢: 28」のような、項目名付きのメモ。",
    scene: {
      channel: "web-team",
      title: "システム連携",
      lines: [
        { who: "ito", text: "AIの予測結果、どんな形式で返せばいいですか？" },
        { who: "sato", text: "JSON でお願い。{\"score\": 0.92} みたいに、キーと値の組で返してくれれば、画面ですぐ使えるから。" },
        { who: "ito", text: "了解です！" }
      ],
      role: "システム同士でデータを受け渡すときの書き方を決めていたんだ。",
      reaction: { who: "ito", text: "正解です！ 受け渡しの定番形式なんです" }
    }
  },
  // ===== security =====
  {
    id: "t037",
    category: "security",
    term: "暗号化",
    reading: "Encryption",
    desc: "データを第三者に読めない形に変換すること。元に戻すことを復号という。共通鍵暗号と公開鍵暗号がある。",
    analogy: "中身を、合言葉を知っている人にしか読めない暗号文に変えること。",
    scene: {
      channel: "security",
      title: "朝会",
      lines: [
        { who: "yamamoto", text: "念のため、全員のノートPCのディスクを 暗号化 します。" },
        { who: "yamamoto", text: "電車に置き忘れても、中のデータを読まれないようにするためです。" },
        { who: "takahashi", text: "先月、他社でそういう事故がありましたね……" }
      ],
      role: "PCを紛失しても、中のデータを第三者に読まれないようにする対策の話だよ。",
      reaction: { who: "yamamoto", text: "その通りです。置き忘れにはご注意を。" }
    }
  },
  {
    id: "t038",
    category: "security",
    term: "公開鍵暗号",
    reading: "Public-Key Cryptography",
    desc: "公開鍵と秘密鍵のペアを使う暗号方式。公開鍵で暗号化したデータは、対になる秘密鍵でしか復号できない。RSA などがある。",
    analogy: "誰でも閉められる南京錠（公開鍵）を配っておき、開ける鍵（秘密鍵）は自分だけが持つ。",
    scene: {
      channel: "study-session",
      title: "セキュリティ勉強会",
      lines: [
        { who: "yamamoto", text: "今日はHTTPSの仕組みの勉強会です。" },
        { who: "yamamoto", text: "公開鍵暗号 では、誰でも使える「公開鍵」で暗号化して、持ち主だけが持つ「秘密鍵」で開けます。" },
        { who: "ito", text: "鍵を配っても安全なんですね。" }
      ],
      role: "鍵を事前に安全に渡せない相手とも、安全に通信するための仕組みの説明だったんだ。",
      reaction: { who: "yamamoto", text: "正解です。秘密鍵は絶対に渡さないでくださいね。" }
    }
  },
  {
    id: "t039",
    category: "security",
    term: "ハッシュ関数",
    reading: "Hash Function",
    desc: "任意のデータから固定長の値（ハッシュ値）を作る関数。元のデータに戻せない性質を利用し、パスワード保存や改ざん検知に使う。",
    analogy: "ミキサーにかけたジュース。元の果物には戻せないが、同じ果物なら同じ味になる。",
    scene: {
      channel: "security",
      title: "セキュリティ確認",
      lines: [
        { who: "yamamoto", text: "念のための確認です。会員のパスワード、データベースにそのまま保存していませんよね？" },
        { who: "sato", text: "大丈夫です。ハッシュ関数 で変換した値だけを保存しています。" },
        { who: "yamamoto", text: "それなら、漏えいしても元のパスワードは分かりませんね。" }
      ],
      role: "パスワードを、元に戻せない形に変換して保存しているかを確認していたんだ。",
      reaction: { who: "yamamoto", text: "その通りです。安心しました。" }
    }
  },
  {
    id: "t040",
    category: "security",
    term: "ファイアウォール",
    reading: "Firewall",
    desc: "ネットワークの境界で通信を監視し、あらかじめ決めたルールに基づいて不正な通信を遮断するセキュリティの仕組み。",
    analogy: "建物の入口にいる警備員。許可された人だけを通す。",
    scene: {
      channel: "security",
      title: "不正アクセス対応",
      lines: [
        { who: "suzuki", text: "海外から管理画面へのアクセスが大量に来てる。" },
        { who: "yamamoto", text: "ファイアウォール で、社内以外からの管理画面へのアクセスを遮断しましょう。" },
        { who: "suzuki", text: "設定した。" }
      ],
      role: "不審な通信を、決めたルールに基づいて入口で止める対策をしていたんだ。",
      reaction: { who: "yamamoto", text: "正解です。入口で止めるのが基本ですね。" }
    }
  },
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
  {
    id: "t042",
    category: "security",
    term: "SQLインジェクション",
    reading: "SQL Injection",
    desc: "入力欄に不正なSQL文を入力し、データベースを不正に操作する攻撃。入力値を適切に処理（プレースホルダの利用など）して防ぐ。",
    analogy: "注文票に「ついでに金庫も開けて」と書き足され、店員がそのまま実行してしまうようなもの。",
    scene: {
      channel: "security",
      title: "脆弱性診断",
      lines: [
        { who: "yamamoto", text: "念のため、検索フォームの脆弱性診断をしました。" },
        { who: "yamamoto", text: "入力欄に ' OR 1=1 -- と入れたら、全会員のデータが表示されました。SQLインジェクション です。" },
        { who: "sato", text: "入力をそのままSQL文につなげていました……プレースホルダを使って直します。" }
      ],
      role: "入力欄から不正な命令を混ぜ込まれて、データベースを勝手に操作されてしまう問題が見つかった、という話だよ。",
      reaction: { who: "yamamoto", text: "正解です。リリース前に見つかってよかったです。" }
    }
  },
  // ===== database =====
  {
    id: "t043",
    category: "database",
    term: "SQL",
    reading: "Structured Query Language",
    desc: "リレーショナルデータベースを操作するための言語。SELECT（検索）、INSERT（追加）、UPDATE（更新）、DELETE（削除）などの命令がある。",
    analogy: "データベースへの「注文書」。決まった書き方で頼むと、欲しいデータを出してくれる。",
    scene: {
      channel: "db-team",
      title: "データ抽出の依頼",
      lines: [
        { who: "takahashi", text: "先月の売上トップ10の商品、すぐ出せますか？" },
        { who: "sato", text: "SQL を1本書けば出せますよ。売上で集計して、多い順に並べて、上位10件です。" },
        { who: "takahashi", text: "5分後の会議で使いたいです！" }
      ],
      role: "データベースから必要なデータを取り出すための命令を書く、という話だよ。",
      reaction: { who: "sato", text: "正解！ SELECT 文の出番だね" }
    }
  },
  {
    id: "t044",
    category: "database",
    term: "主キー",
    reading: "Primary Key",
    desc: "表の中で各行を一意に識別するための列。値の重複や空（NULL）は許されない。",
    analogy: "学籍番号。同じ名前の学生がいても、番号で1人に決まる。",
    scene: {
      channel: "db-team",
      title: "設計レビュー",
      lines: [
        { who: "sato", text: "会員テーブル、名前で会員を区別してるけど、同姓同名の人がいたら困るよね。" },
        { who: "sato", text: "会員IDを 主キー にして、1人ずつ確実に区別できるようにしよう。" },
        { who: "takahashi", text: "確かに、田中さんは何人もいそうです。" }
      ],
      role: "各行を一意に見分けられる列を決めて、同姓同名でも混ざらないようにしよう、という話だよ。",
      reaction: { who: "sato", text: "正解！ 重複しない番号が大事なんだ" }
    }
  },
  {
    id: "t045",
    category: "database",
    term: "正規化",
    reading: "Normalization",
    desc: "データの重複や矛盾をなくすために、表を適切に分割して整理すること。第1正規形〜第3正規形などの段階がある。",
    analogy: "同じ住所録を何冊もコピーせず、1冊だけ用意してみんなでそれを見るようなもの。",
    scene: {
      channel: "db-team",
      title: "設計レビュー",
      lines: [
        { who: "sato", text: "注文テーブルに、毎回お客様の住所まで書き込んでるね。" },
        { who: "sato", text: "住所が変わると全部の注文を直す羽目になるから、正規化 して顧客テーブルに分けよう。" },
        { who: "takahashi", text: "データの食い違いも防げますね。" }
      ],
      role: "同じデータがあちこちに重複していたので、表を分けて整理しよう、という話だよ。",
      reaction: { who: "sato", text: "正解！ 重複は食い違いのもとだからね" }
    }
  },
  {
    id: "t046",
    category: "database",
    term: "トランザクション",
    reading: "Transaction",
    desc: "複数の処理をひとまとまりとして扱う単位。すべて成功（コミット）か、すべて取り消し（ロールバック）のどちらかになる。",
    analogy: "「お金を払う」と「商品を受け取る」をセットにして、片方だけでは成立させない約束。",
    scene: {
      channel: "incident",
      title: "障害対応",
      lines: [
        { who: "suzuki", text: "ポイント交換で、ポイントだけ減って商品が付与されてない人が5人。" },
        { who: "sato", text: "途中でエラーになったんですね。" },
        { who: "sato", text: "トランザクション にまとめて、失敗したら全部取り消すように直します。" }
      ],
      role: "一連の処理が途中で止まって、中途半端な状態が残ってしまった問題の話だよ。",
      reaction: { who: "suzuki", text: "正解。全部やるか、全部やらないか。" }
    }
  },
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
  {
    id: "t048",
    category: "database",
    term: "NoSQL",
    reading: "Not only SQL",
    desc: "表形式にこだわらないデータベースの総称。キー・バリュー型やドキュメント型などがあり、大量データや柔軟な構造に向く。",
    analogy: "決まった欄に書き込む帳簿ではなく、形を問わずに放り込める大きな箱。",
    scene: {
      channel: "db-team",
      title: "データ基盤の相談",
      lines: [
        { who: "ito", text: "センサーのデータ、形式がバラバラで、1秒に1万件来ます……" },
        { who: "sato", text: "表の形にきっちり揃えるのは大変だから、NoSQL のデータベースを使うのはどうかな。" },
        { who: "ito", text: "柔軟に保存できるなら、それがいいです！" }
      ],
      role: "形式がバラバラで大量のデータに向いたデータベースを選ぼう、という話だよ。",
      reaction: { who: "sato", text: "正解！ 用途で使い分けるのが大事" }
    }
  },
  // ===== ai =====
  {
    id: "t049",
    category: "ai",
    term: "機械学習",
    reading: "Machine Learning",
    desc: "大量のデータからコンピュータが規則性やパターンを学習し、予測や分類を行えるようにする技術。AIの中心的な手法。",
    analogy: "大量の例題を解かせて、コツを自分でつかませる勉強法。",
    scene: {
      channel: "data-ai",
      title: "業務改善の相談",
      lines: [
        { who: "takahashi", text: "問い合わせメールの振り分け、ルールを手で作るのが限界です……" },
        { who: "ito", text: "過去のメール1万件を使って 機械学習 させれば、自動で振り分けられますよ！" },
        { who: "sato", text: "まずは試してみる価値がありそうだね。" }
      ],
      role: "ルールを人が手で書く代わりに、過去のデータからパターンを学ばせよう、という提案だったんだ。",
      reaction: { who: "ito", text: "正解です！ データが先生なんです！" }
    }
  },
  {
    id: "t050",
    category: "ai",
    term: "深層学習",
    reading: "Deep Learning / ディープラーニング",
    desc: "多層のニューラルネットワークを使う機械学習の手法。画像認識や音声認識、自然言語処理で大きな成果を上げている。",
    analogy: "何段階もの検査係が、線 → 形 → 物体と、だんだん細かく特徴を見ていく流れ作業。",
    scene: {
      channel: "data-ai",
      title: "成果報告",
      lines: [
        { who: "ito", text: "商品写真から、自動でカテゴリを判定するAIを作りました！" },
        { who: "sato", text: "画像認識ってことは、深層学習？" },
        { who: "ito", text: "はい！ 何層も重ねたニューラルネットワークで、98%当たります！" }
      ],
      role: "画像のような複雑なデータを、層を重ねたネットワークで学習させた、という話だよ。",
      reaction: { who: "ito", text: "正解です！ 層が深いからディープなんです！" }
    }
  },
  {
    id: "t051",
    category: "ai",
    term: "教師あり学習",
    reading: "Supervised Learning",
    desc: "正解（ラベル）付きのデータを使って学習する機械学習の方法。分類や回帰の問題に使われる。",
    analogy: "答え付きの問題集で勉強するようなもの。",
    scene: {
      channel: "data-ai",
      title: "データ準備",
      lines: [
        { who: "ito", text: "迷惑メール判定AIのために、メール5000件に「迷惑」「普通」のラベルを付けてほしいです！" },
        { who: "takahashi", text: "全員で手分けしてやりましょう……" },
        { who: "sato", text: "正解付きのデータで学ばせる、教師あり学習 だね。" }
      ],
      role: "正解（ラベル）を付けたデータを用意して学習させる準備をしていたんだ。",
      reaction: { who: "ito", text: "正解です！ ラベル付け、よろしくお願いします！" }
    }
  },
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
        { who: "ito", text: "……62%でした。学習に使ったデータに合わせすぎて、新しいデータに弱くなってるみたいです。" },
        { who: "sato", text: "典型的な 過学習 だね。学習データを増やして、やり直してみようか。" }
      ],
      role: "手元のデータでは99%なのに、本番では62%に落ちてしまった、という話だったんだ。",
      reaction: { who: "ito", text: "正解です……！ データを増やして、もう一回やり直します 😇" }
    }
  },
  {
    id: "t053",
    category: "ai",
    term: "大規模言語モデル",
    reading: "Large Language Model / LLM",
    desc: "膨大な文章データで学習した、文章の理解や生成ができるAIモデル。対話型AIや翻訳、要約などに利用される。",
    analogy: "膨大な本を読んで、言葉のつながり方を身につけた物知りな話し相手。",
    scene: {
      channel: "client-hanamaru",
      title: "お客様との打ち合わせ",
      lines: [
        { who: "nakamura", text: "問い合わせ対応を自動化したいのですが、最近話題のAIは使えますか？" },
        { who: "ito", text: "大規模言語モデル を使ったチャットボットなら、自然な文章で回答できます！" },
        { who: "sato", text: "ただ、間違ったことを答えることもあるので、人の確認は残しましょう。" }
      ],
      role: "文章を理解・生成できるAIを、問い合わせ対応に使えるか、という相談だったんだ。",
      reaction: { who: "ito", text: "正解です！ LLMとも呼ばれます！" }
    }
  },
  {
    id: "t054",
    category: "ai",
    term: "生成AI",
    reading: "Generative AI",
    desc: "学習したデータをもとに、文章・画像・音声・プログラムなどの新しいコンテンツを作り出すAI。",
    analogy: "指示を出すと、絵や文章の下書きを作ってくれるアシスタント。",
    scene: {
      channel: "standup",
      title: "朝会",
      lines: [
        { who: "takahashi", text: "来週のキャンペーン、バナー画像を30パターン作りたいです。" },
        { who: "ito", text: "生成AI でたたき台を作って、デザイナーさんに仕上げてもらいましょう！" },
        { who: "yamamoto", text: "念のため、著作権と社外秘の情報には注意してくださいね。" }
      ],
      role: "新しい画像のたたき台をAIに作らせて、作業を効率化しよう、という話だよ。",
      reaction: { who: "ito", text: "正解です！ 使い方には注意しつつ、ですね" }
    }
  },
  // ===== cloud =====
  {
    id: "t055",
    category: "cloud",
    term: "クラウドコンピューティング",
    reading: "Cloud Computing",
    desc: "サーバやストレージ、ソフトウェアなどをインターネット経由で必要な分だけ利用する形態。",
    analogy: "自家発電ではなく電力会社の電気を使う感覚。使った分だけ払う。",
    scene: {
      channel: "standup",
      title: "朝会",
      lines: [
        { who: "takahashi", text: "来月のセールで、アクセスが普段の10倍になる見込みです。" },
        { who: "suzuki", text: "うちは クラウドコンピューティング だから、その期間だけサーバを増やせる。" },
        { who: "sato", text: "終わったら減らせばいいので、費用も使った分だけです。" }
      ],
      role: "サーバを自前で持たず、必要なときに必要なだけ借りられる利点の話だよ。",
      reaction: { who: "suzuki", text: "正解。必要な分だけ。" }
    }
  },
  {
    id: "t056",
    category: "cloud",
    term: "コンテナ",
    reading: "Container / 例: Docker",
    desc: "アプリケーションと実行に必要な環境をひとまとめにして、他と隔離して動かす技術。仮想マシンより軽量で起動が速い。",
    analogy: "引っ越し用のコンテナ。中身と必要な道具を丸ごと詰めて、どこへでも運べる。",
    scene: {
      channel: "release",
      title: "リリース準備",
      lines: [
        { who: "ito", text: "僕のPCだと動くのに、サーバだと動かないんです……" },
        { who: "sato", text: "あるあるだね。アプリを実行環境ごと コンテナ にまとめれば、どこでも同じように動くよ。" },
        { who: "suzuki", text: "設定ファイル、書いておく。" }
      ],
      role: "環境の違いで動かない問題を、実行環境ごとまとめて持ち運ぶことで解決しよう、という話だよ。",
      reaction: { who: "sato", text: "正解！ 「自分のPCでは動く」問題の特効薬だね" }
    }
  },
  {
    id: "t057",
    category: "cloud",
    term: "ロードバランサ",
    reading: "Load Balancer / 負荷分散装置",
    desc: "大量のアクセスを複数のサーバに振り分け、負荷を分散させる仕組み。処理能力と可用性を高める。",
    analogy: "混雑したレジで、空いているレジへお客さんを案内する係。",
    scene: {
      channel: "incident",
      title: "障害対応",
      lines: [
        { who: "suzuki", text: "テレビで紹介されてアクセス急増。サーバ1台では限界。" },
        { who: "sato", text: "サーバを3台に増やして、ロードバランサ で振り分けましょう。" },
        { who: "suzuki", text: "了解。5分で増やす。" }
      ],
      role: "増えたアクセスを複数のサーバに分散させて、サイトが落ちないようにする対応だよ。",
      reaction: { who: "suzuki", text: "正解。分散完了。" }
    }
  },
  {
    id: "t058",
    category: "cloud",
    term: "Git",
    reading: "ギット",
    desc: "代表的な分散型バージョン管理システム。コミットで変更を記録し、ブランチで作業を分けて並行開発できる。",
    analogy: "ゲームのセーブポイント。いつでも過去の状態に戻せる。",
    scene: {
      channel: "release",
      title: "不具合調査",
      lines: [
        { who: "takahashi", text: "昨日の修正で、別の画面が壊れたみたいです！" },
        { who: "sato", text: "Git の履歴を見れば、どの変更が原因か分かります。" },
        { who: "sato", text: "……この変更ですね。いったん元に戻します。" }
      ],
      role: "変更の履歴をたどって原因を見つけ、前の状態に戻した、という話だよ。",
      reaction: { who: "sato", text: "正解！ 履歴があると安心だね" }
    }
  },
  {
    id: "t059",
    category: "cloud",
    term: "CI/CD",
    reading: "Continuous Integration / Continuous Delivery",
    desc: "コードの変更を自動でビルド・テストし（CI）、自動で本番環境などへ届ける（CD）仕組み。",
    analogy: "工場のベルトコンベア。検品から出荷までを自動で流す。",
    scene: {
      channel: "release",
      title: "業務改善",
      lines: [
        { who: "takahashi", text: "リリース作業、毎回2時間かかっていて大変です。" },
        { who: "sato", text: "CI/CD を整えれば、プッシュするだけで自動でテストして、本番に反映できますよ。" },
        { who: "suzuki", text: "手作業のミスも減る。" }
      ],
      role: "テストからリリースまでを自動化して、手間とミスを減らそう、という話だよ。",
      reaction: { who: "sato", text: "正解！ 自動化は正義" }
    }
  },
  {
    id: "t060",
    category: "cloud",
    term: "リファクタリング",
    reading: "Refactoring",
    desc: "プログラムの動作を変えずに、内部の構造を読みやすく保守しやすい形に整理すること。",
    analogy: "引っ越さずに部屋を片付けること。住み心地（動作）は同じで、使いやすくなる。",
    scene: {
      channel: "standup",
      title: "朝会",
      lines: [
        { who: "sato", text: "今週は、この3000行ある関数を リファクタリング します。" },
        { who: "takahashi", text: "機能は増えないんですよね？" },
        { who: "sato", text: "はい。動きは変えずに中身を整理します。来月の機能追加がぐっと速くなりますよ。" }
      ],
      role: "動作を変えずにコードを整理して、今後の開発を楽にしよう、という話だよ。",
      reaction: { who: "sato", text: "正解！ 未来の自分への投資だね" }
    }
  }
];
