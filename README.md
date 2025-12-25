# React Query + Recoil 入門サンプル

React Query と Recoil を組み合わせた基本的なデータフェッチアプリです。

## 技術スタック

- React 18 (TypeScript)
- TanStack React Query - サーバーデータのフェッチ・キャッシュ管理
- Recoil - クライアント側の状態管理
- Axios - HTTPリクエスト

## 機能

JSONPlaceholder API から投稿データを取得し、一覧表示します。

## セットアップ

```bash
npm install
npm start
```

http://localhost:3000 で開きます。

## ファイル構成

```
src/
├── App.tsx          # メインコンポーネント（Provider設定）
├── DataComponent.tsx # データ表示コンポーネント
├── atoms.ts         # Recoil atom定義
├── fetchData.ts     # API呼び出し関数
└── types.ts         # 型定義
```

## 処理の流れ

1. `fetchData.ts` - Axiosで外部APIからPostsを取得
2. `DataComponent.tsx` - React Queryでデータをフェッチし、Recoilのatomに保存
3. 投稿のタイトルと本文をリスト表示

## ポイント

- **React Query**: データフェッチ、ローディング状態、エラーハンドリングを担当
- **Recoil**: 取得したデータをグローバルステートとして管理
