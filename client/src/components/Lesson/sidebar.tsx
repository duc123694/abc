import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Play,
  CheckCircle2,
  HelpCircle,
  PenSquare,
  Circle,
} from "lucide-react";

export default function Sidebar() {
  const [expandedSessions, setExpandedSessions] = useState<
    Record<string, boolean>
  >({
    session1: true,
  });

  const toggleSession = (id: string) => {
    setExpandedSessions((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="flex flex-row-reverse ">
      <div
        className="w-96 bg-white border-l border-gray-200 overflow-y-auto"
        style={{ maxHeight: "calc(100vh - 72px)" }}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <svg
              className="w-5 h-5 text-orange-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 10h16M4 14h16M4 18h16"
              />
            </svg>
            Danh sách bài học
          </h3>
        </div>

        {/* ====================== SESSION 1 - BAO GỒM TẤT CẢ ====================== */}
        <div className="border-b border-gray-200">
          <button
            onClick={() => toggleSession("session1")}
            className="w-full px-6 py-4 flex items-center justify-between "
          >
            <span className="font-semibold ">
              Session 1: Từ vựng cơ bản đến nâng cao
            </span>
            {expandedSessions.session1 ? (
              <ChevronUp className="w-5 h-5 " />
            ) : (
              <ChevronDown className="w-5 h-5 " />
            )}
          </button>

          {expandedSessions.session1 && (
            <div>
              {/* Từ vựng */}
              <div className="px-6 py-3 bg-orange-100 border-l-4 border-orange-500">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      Form & Table
                    </div>
                    <div className="text-sm text-gray-600">Video • 10:34</div>
                  </div>
                </div>
              </div>

              <div className="px-6 py-3 hover:bg-orange-100 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Play className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-medium">Luyện tập Function</div>
                    <div className="text-xs text-gray-500">Video • 10:34</div>
                  </div>
                </div>
              </div>

              <div className="px-6 py-3 hover:bg-orange-100 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Play className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-medium">Tiếng quan về Git</div>
                    <div className="text-xs text-gray-500">Video • 5 phút</div>
                  </div>
                </div>
              </div>

              <div className="px-6 py-3 hover:bg-orange-100 cursor-pointer">
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-medium">[Quiz] JS Cơ bản</div>
                    <div className="text-xs text-gray-500">
                      Quiz • 6 câu hỏi
                    </div>
                  </div>
                </div>
              </div>

              {/* Tính từ - Lesson 2 */}
              <div className="px-6 py-4 font-medium text-gray-800 mt-4">
                Lesson 2: Tính từ
              </div>
              <div className="px-6 py-3 hover:bg-orange-100 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Play className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-medium">Basic HTML Tag</div>
                    <div className="text-xs text-gray-500">Video • 10:34</div>
                  </div>
                </div>
              </div>
              <div className="px-6 py-3 hover:bg-orange-100 cursor-pointer">
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-medium">[Quiz] JS Nâng cao</div>
                    <div className="text-xs text-gray-500">
                      Bài kiểm tra • 0 câu hỏi
                    </div>
                  </div>
                </div>
              </div>

              {/* Danh từ - Lesson 3 */}
              <div className="px-6 py-4 font-medium text-gray-800">
                Lesson 3: Danh từ
              </div>
              {["HTML Layout Structure", "HTML In Real World"].map((title) => (
                <div
                  key={title}
                  className="px-6 py-3 hover:bg-orange-100 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Play className="w-5 h-5 text-gray-600" />
                    <div>
                      <div className="font-medium">{title}</div>
                      <div className="text-xs text-gray-500">Video • 10:34</div>
                    </div>
                  </div>
                </div>
              ))}
              <div className="px-6 py-3 hover:bg-orange-100 cursor-pointer">
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-medium">[Quiz] JS Cơ bản</div>
                    <div className="text-xs text-gray-500">
                      Bài kiểm tra • 0 câu hỏi
                    </div>
                  </div>
                </div>
              </div>

              {/* Bài tập về nhà */}
              <div className="px-6 py-4 font-medium text-gray-800 ">
                Bài tập về nhà
              </div>
              <div className="px-6 py-3 hover:bg-orange-100 cursor-pointer">
                <div className="flex items-center gap-3">
                  <PenSquare className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-medium">Check-in nhanh</div>
                    <div className="text-xs text-gray-500">Bài tập ngắn</div>
                  </div>
                </div>
              </div>
              <div className="px-6 py-3 hover:bg-orange-100 cursor-pointer">
                <div className="flex items-center gap-3">
                  <PenSquare className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-medium">Tự ôn tập cá nhân</div>
                    <div className="text-xs text-gray-500">
                      Checklist • 3 mục
                    </div>
                  </div>
                </div>
              </div>

              {/* Chữ Hán & Ngữ pháp */}
            </div>
          )}
        </div>

        {/* ====================== SESSION 2 ====================== */}
        <div className="border-b border-gray-200">
          <button
            onClick={() => toggleSession("session2")}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50"
          >
            <span className="font-medium text-gray-900">
              Session 2: Ngữ pháp N2
            </span>
            {expandedSessions.session2 ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
          {expandedSessions.session2 && (
            <div className="bg-gray-50">
              <div className="px-6 py-3 cursor-pointer hover:bg-orange-100">
                <div className="flex items-center gap-3 ">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-gray-300 ">
                    <Circle className="w-4 h-4 text-gray-700" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">
                      Lesson 1: HTML Introduction
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Video • 12:00
                    </div>
                  </div>
                </div>
              </div>
              <div className="px-6 py-3 hover:bg-gray-100 cursor-pointer hover:bg-orange-100 ">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-gray-300">
                    <Circle className="w-4 h-4 text-gray-700" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 ">
                      Lesson 2: HTML Basic
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Video • 14:20
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ====================== SESSION 3 ====================== */}
        <div className="border-b border-gray-200">
          <button
            onClick={() => toggleSession("session3")}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50"
          >
            <span className="font-medium text-gray-900">
              Session 3: Luyện đọc hiểu
            </span>
            {expandedSessions.session3 ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
          {expandedSessions.session3 && (
            <div className="bg-gray-50 ">
              <div className="px-6 py-3 cursor-pointer hover:bg-orange-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-gray-300">
                    <Circle className="w-4 h-4 text-gray-700" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 ">
                      Lesson 1: HTML Introduction
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Video • 12:00
                    </div>
                  </div>
                </div>
              </div>
              <div className="px-6 py-3cursor-pointer hover:bg-orange-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-gray-300">
                    <Circle className="w-4 h-4 text-gray-700" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">
                      Lesson 2: HTML Basic
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Video • 14:20
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
