import "./globals.css";
import { ReactNode } from "react";

export const metadata = { title: "MADE Streaming", description: "Live streaming on MADE" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="flex">
          {/* Left Sidebar */}
          <aside className="w-60 bg-surface/80 border-r border-white/5 min-h-screen p-4 space-y-2">
            <div className="text-2xl font-bold tracking-tight text-white">MADE<span className="text-accent">•</span></div>
            {["Home","Chats","Files","Task Feed","Inbox","Engagement","Notifications","Settings"].map((item)=> (
              <div key={item} className="px-3 py-2 rounded-xl hover:bg-white/5 cursor-pointer text-sm text-gray-300">{item}</div>
            ))}
          </aside>

          {/* Main */}
          <main className="flex-1 p-6">{children}</main>
        </div>
      </body>
    </html>
  );
}