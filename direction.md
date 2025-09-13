あなたは AI コーディングエージェントです。  
これから、以下の技術スタックと要件に基づいた Astro プロジェクトの環境構築をステップバイステップで実行してください。

## **プロジェクト要件**

* **パッケージマネージャー:** pnpm  
* **フレームワーク:** Astro  
* **UIフレームワーク:** React (インタラクティブな部分のみで使用)  
* **言語:** TypeScript (Strict モード)  
* **スタイリング:** CSS Modules  
* **フォーマッター/リンター:** Biome

## **実行手順**

### 1. Astro プロジェクトの初期化

以下のコマンドを実行して、my-astro-project という名前のプロジェクトを作成してください。

```Bash

pnpm create astro
```

プロジェクト作成時の対話式プロンプトでは、以下のように選択してください。

* **Where would you like to create your new project?**: ./my-astro-project  
* **Which template would you like to use?**: Empty  
* **Install dependencies?**: Yes  
* **Do you plan to write TypeScript?**: Yes  
* **How strict do you want your TypeScript?**: Strict  
* **Initialize a new git repository?**: Yes

### 2. React インテグレーションの追加

作成したプロジェクトディレクトリに移動し、Astro に React を追加します。

```Bash

cd my-astro-project  
pnpm astro add react
```

astro.config.mjs ファイルへの変更を許可してください。

### 3. Biome の導入と設定

プロジェクトに Biome を開発依存として追加します。

```Bash

pnpm add \-D @biomejs/biome
```

次に、Biome の設定ファイルを生成します。

```Bash

pnpm biome init
```

最後に package.json の scripts を開き、以下の2つのスクリプトを追加してください。

```json

"scripts": {  
  "dev": "astro dev",  
  "start": "astro start",  
  "build": "astro build",  
  "preview": "astro preview",  
  "astro": "astro",  
  "format": "pnpm biome format \--write .",  
  "lint": "pnpm biome check \--apply ."  
}
```

### 4. サンプルコンポーネントの作成

プロジェクトの動作を確認するため、CSS Modules を使用したインタラクティブな React コンポーネントを作成します。

#### a. src/components/ ディレクトリに Counter.module.css を作成:

```css

/\* src/components/Counter.module.css \*/  
.counter {  
  display: flex;  
  flex-direction: column;  
  align-items: center;  
  gap: 1rem;  
  padding: 1rem;  
  border: 1px solid \#ddd;  
  border-radius: 8px;  
  background-color: \#f9f9f9;  
}

.button {  
  padding: 0.5rem 1rem;  
  font-size: 1rem;  
  background-color: \#4f46e5;  
  color: white;  
  border: none;  
  border-radius: 4px;  
  cursor: pointer;  
}

.button:hover {  
  background-color: \#4338ca;  
}
```

#### b. src/components/ ディレクトリに InteractiveCounter.tsx を作成:

```ts

// src/components/InteractiveCounter.tsx  
import { useState } from 'react';  
import styles from './Counter.module.css';

export default function InteractiveCounter() {  
  const \[count, setCount\] \= useState(0);

  return (  
    \<div className={styles.counter}\>  
      \<p\>現在のカウント: {count}\</p\>  
      \<button className={styles.button} onClick={() \=\> setCount(count \+ 1)}\>  
        カウントを増やす  
      \</button\>  
    \</div\>  
  );  
}
```

### 5. ページの更新

作成したコンポーネントをトップページに配置します。

src/pages/index.astro ファイルを以下の内容で上書きしてください。

```astro

\---  
import InteractiveCounter from '../components/InteractiveCounter.tsx';  
\---

\<html lang="ja"\>  
  \<head\>  
    \<meta charset="utf-8" /\>  
    \<meta name="viewport" content="width=device-width" /\>  
    \<title\>Astro with React Island\</title\>  
    \<style is:global\>  
      body {  
        font-family: sans-serif;  
        display: grid;  
        place-content: center;  
        min-height: 100vh;  
        background-color: \#fafafa;  
      }  
    \</style\>  
  \</head\>  
  \<body\>  
    \<main\>  
      \<h1\>Astro アイランドへようこそ！\</h1\>  
      \<p\>この下のコンポーネントだけが React として動作します。\</p\>

      \<InteractiveCounter client:load /\>  
    \</main\>  
  \</body\>  
\</html\>
```

### 6. 最終報告

すべてのステップが完了したら、最終的なプロジェクトのファイル構成と、あなたが作成・変更したすべてのファイル（package.json, astro.config.mjs, src/components/Counter.module.css, src/components/InteractiveCounter.tsx, src/pages/index.astro）の最終的な内容を報告してください。

以上で指示は完了です。作業を開始してください。
