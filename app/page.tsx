"use client";

import { useAuth } from "./contexts/AuthContext";
import Link from "next/link";

export default function Home() {
  const { user, loading, logout, sendVerificationEmail, reloadUser, emailVerified } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleResendEmail = async () => {
    try {
      await sendVerificationEmail();
      alert("確認メールを送信しました！");
    } catch (error) {
      console.error("Send email error:", error);
      if (error instanceof Error) {
        alert("エラー: " + error.message);
      } else {
        alert("メール送信に失敗しました");
      }
    }
  };

  const handleRefreshStatus = async () => {
    try {
      await reloadUser();
    } catch (error) {
      console.error("Reload error:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">読み込み中...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold text-gray-900 hover:text-gray-600">
            ホーム
          </Link>
          {user && (
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              ログアウト
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-12">
        {user ? (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              ようこそ！
            </h2>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <h3 className="text-sm font-medium text-gray-500 mb-3">
                ユーザー情報
              </h3>
              <dl className="space-y-2 text-sm">
                <div className="flex">
                  <dt className="w-24 text-gray-500">メール</dt>
                  <dd className="text-gray-900">{user.email}</dd>
                </div>
                <div className="flex">
                  <dt className="w-24 text-gray-500">UID</dt>
                  <dd className="text-gray-900 font-mono text-xs">{user.uid}</dd>
                </div>
                <div className="flex items-center">
                  <dt className="w-24 text-gray-500">認証確認</dt>
                  <dd className="text-gray-900 flex items-center gap-2">
                    {emailVerified ? (
                      <span className="text-green-600">確認済み ✓</span>
                    ) : (
                      <>
                        <span className="text-yellow-600">未確認</span>
                        <button
                          onClick={handleResendEmail}
                          className="text-xs text-blue-600 hover:text-blue-800 underline"
                        >
                          再送信
                        </button>
                        <button
                          onClick={handleRefreshStatus}
                          className="text-xs text-gray-500 hover:text-gray-700"
                        >
                          更新
                        </button>
                      </>
                    )}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              ログインしていません
            </h2>
            <p className="text-gray-500 mb-4">
              アカウントにログインするか、新規登録してください
            </p>
            <div className="flex justify-center gap-3">
              <Link
                href="/login"
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                ログイン
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 text-white bg-gray-900 rounded-md hover:bg-gray-800"
              >
                新規登録
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
