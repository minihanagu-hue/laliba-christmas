# 歡樂聖誕在啦里吧

台東縣達仁鄉台坂村・啦里吧部落 2026 聖誕活動的網頁。

- `web/`：點亮啦里吧聖誕市集活動網頁（活動、地圖、報名表單，報名截止 12/14）
- `polaroid/`：聖誕拍立得相片編輯器（拍照或選照片，加濾鏡、文字、87 張聖誕插圖，下載列印）
- `board/`：啦里吧聖誕公布欄（族人分享、審核通過的拍立得）
- `admin/`：公布欄審核頁（Google 登入）
- `shared/`：公布欄共用的 Firebase 設定與程式；`firestore.rules` 是資料庫規則，設定步驟見 `FIREBASE-SETUP.md`
- `polaroid/插圖切圖/`：拍立得用的插圖原檔

以 GitHub Pages 發布，單純靜態網頁，不需建置。公布欄照片存在 Firebase Firestore（免費方案）。

## 網址

- 活動網頁：https://minihanagu-hue.github.io/laliba-christmas/
- 聖誕拍立得：https://minihanagu-hue.github.io/laliba-christmas/polaroid/
- 聖誕公布欄：https://minihanagu-hue.github.io/laliba-christmas/board/
