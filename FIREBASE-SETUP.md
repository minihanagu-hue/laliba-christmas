# 聖誕公布欄：Firebase 設定步驟（約 10 分鐘）

族人在「聖誕拍立得」按「分享到公布欄」後，照片會先存到 Firebase 的「待審核」區。你在審核頁按「貼上公布欄」，照片才會出現在公布欄網頁。全部用免費方案（Spark），不用綁信用卡。

## 1. 建立 Firebase 專案
1. 打開 https://console.firebase.google.com ，用你的 Google 帳號登入。
2. 按「建立專案」，名稱輸入 `laliba-christmas`（或任何名字）。
3. 問到 Google Analytics 時，關掉它，按「建立專案」。

## 2. 開資料庫（Firestore）
1. 左邊選單「建構（Build）」→「Firestore Database」→「建立資料庫」。
2. 位置選 **asia-east1（台灣）**。
3. 模式選「**正式版模式（production mode）**」，按建立。
4. 建好後點上方「**規則（Rules）**」分頁，把裡面的字全部刪掉，貼上這個庫裡的 `firestore.rules` 全文。
5. 把規則裡的 `你的Gmail@gmail.com` 換成你自己的 Gmail（負責審核的人），按「發布」。

## 3. 開啟 Google 登入（審核頁要用）
1. 左邊選單「建構」→「Authentication」→「開始使用」。
2. 「登入方式」選「Google」→ 打開「啟用」→ 選你的信箱當支援電子郵件 → 儲存。
3. 點上方「設定（Settings）」→「授權網域（Authorized domains）」→「新增網域」，輸入 `minihanagu-hue.github.io`。

## 4. 拿到網頁設定，交給 Claude
1. 左上角齒輪「專案設定」→ 往下到「你的應用程式」→ 按 `</>`（網頁）圖示。
2. 暱稱輸入 `公布欄`，**不要**勾 Firebase Hosting，按「註冊應用程式」。
3. 畫面會出現一段 `const firebaseConfig = { apiKey: ..., ... }`，整段複製，貼給 Claude。
   （這些值會公開在網頁上，不是密碼，可以放心貼。）

## 之後怎麼審核
- 審核頁：https://minihanagu-hue.github.io/laliba-christmas/admin/ ，用你的 Gmail 登入。
- 「貼上公布欄」＝公開；「不要」＝刪掉；已公開的也可以按「撤下」。
- 要多加一個審核的人：在 Firestore 規則的清單加上他的 Gmail，用逗號隔開，再按發布。
