import { useState } from "react";
import { ChevronRight, ChevronLeft, Play } from "lucide-react";
import Sidebar from "../Lesson/sidebar";
import img from "../../assets/Image 2.png";

export default function Lesson() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb - full width */}
      <div className="bg-white border-b border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <a href="#" className="hover:text-orange-500">
              Trang chủ
            </a>
            <ChevronRight className="w-4 h-4" />
            <span className="font-medium text-gray-800">
              Web Frontend Fundamental
            </span>
          </div>
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 text-gray-600 hover:text-orange-500 text-sm">
              <ChevronLeft className="w-4 h-4" />
              Bài trước
            </button>
            <button className="flex items-center gap-2 text-orange-500 font-medium text-sm">
              Bài tiếp theo
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT + SIDEBAR - Layout chính xác như Udemy */}
      <div className="flex">
        {/* ==================== PHẦN NỘI DUNG CHÍNH (căn giữa) ==================== */}
        <main className="flex-1 min-w-0">
          <div className="max-w-4xl mx-auto px-6 py-8 lg:px-8">
            {/* Video Player */}
            <div className="relative bg-gradient-to-r from-orange-600 to-orange-400 rounded-2xl overflow-hidden shadow-2xl mb-8">
              <div className="aspect-video relative">
                {/* Thay bằng <iframe> YouTube thật khi cần */}
                <img
                  src={img}
                  alt="Video thumbnail"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="absolute inset-0 flex items-center justify-center group"
                >
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <Play
                      className="w-12 h-12 text-orange-500 ml-2"
                      fill="currentColor"
                    />
                  </div>
                </button>
              </div>
            </div>

            <div className="border-t pt-8 mt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Mô tả bài học
              </h3>

              <div className="space-y-7 text-gray-700 leading-relaxed">
                {/* Phần luôn hiển thị */}
                <div>
                  <p className="font-semibold text-gray-900 mb-2">
                    Lorem ipsum dolor sit amet consectetur:
                  </p>
                  <p className="text-gray-600">
                    Ornare eu elementum felis porttitor nunc tortor. Ornare
                    neque accumsan metus nulla ultricies maecenas rhoncus
                    ultricies eros. Vestibulum varius adipiscing ipsum pharetra.
                    Semper ullamcorper malesuada ut auctor scelerisque. Sit
                    morbi pellentesque adipiscing pellentesque habitant
                    ullamcorper est.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-gray-900 mb-3">
                    Semper lacinia non lectus mauris sed eget scelerisque
                    facilisis donec:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 ml-5">
                    <li>
                      Tellus molestie leo gravida feugiat. Ipsum est lacus
                      lobortis accumsan eget.
                    </li>
                    <li>
                      Sit parturient viverra ut cursus. Vestibulum non et
                      ullamcorper fermentum fringilla est.
                    </li>
                    <li>
                      A nullam diam rhoncus pellentesque eleifend risus ut
                      libero.
                    </li>
                    <li>
                      Pellentesque scelerisque arcu congue lorem risus sagittis
                      risus facilisis vitae.
                    </li>
                  </ul>
                </div>

                {/* Nội dung mở rộng – chỉ hiện khi isDescriptionExpanded = true */}
                {isDescriptionExpanded && (
                  <div className="pt-6 space-y-7 animate-in fade-in slide-in-from-top-4 duration-500">
                    <div>
                      <p className="font-semibold text-gray-900 mb-2">
                        Lorem ipsum dolor sit amet consectetur (tiếp):
                      </p>
                      <p className="text-gray-600">
                        Ornare eu elementum felis porttitor nunc tortor. Ornare
                        neque accumsan metus nulla ultricies maecenas rhoncus
                        ultricies eros. Vestibulum varius adipiscing ipsum
                        pharetra.
                      </p>
                    </div>

                    <div>
                      <p className="font-semibold text-gray-900 mb-3">
                        Semper lacinia non lectus mauris sed eget scelerisque
                        facilisis donec (tiếp):
                      </p>
                      <ul className="list-disc list-inside space-y-2 text-gray-600 ml-5">
                        <li>
                          Tellus molestie leo gravida feugiat ipsum sed lectus
                          lobortis accumsan eget.
                        </li>
                        <li>
                          Sit pulvinar viverra eu cursus. Vestibulum non ut
                          ullamcorper fermentum fringilla sed.
                        </li>
                        <li>
                          A nullam diam rhoncus pellentesque sed nisl a libero.
                        </li>
                        <li>
                          Pellentesque scelerisque arcu congue lorem risus
                          sagittis risus facilisis vitae.
                        </li>
                      </ul>
                    </div>

                    <div>
                      <p className="font-semibold text-gray-900 mb-2">Án bớt</p>
                      <p className="text-gray-600 italic">
                        Ut enim ad minim veniam, quis nostrud exercitation
                        ullamco laboris nisi ut aliquip ex ea commodo consequat.
                      </p>
                    </div>
                  </div>
                )}

                {/* NÚT DUY NHẤT – LUÔN NẰM CUỐI CÙNG */}
                <div
                  className={`pt-8 border-t border-gray-200 ${
                    isDescriptionExpanded ? "mt-6" : ""
                  }`}
                >
                  <button
                    onClick={() =>
                      setIsDescriptionExpanded(!isDescriptionExpanded)
                    }
                    className="flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700 transition-all group"
                  >
                    <span>{isDescriptionExpanded ? "Ẩn bớt" : "Xem thêm"}</span>
                    <svg
                      className={`w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 ${
                        isDescriptionExpanded ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* ==================== SIDEBAR DÍNH SÁT MÉP PHẢI (chuẩn Udemy) ==================== */}
        <aside className="w-96 bg-white border-l border-gray-200 hidden xl:block">
          <div className="sticky top-0 h-screen overflow-y-auto">
            <Sidebar />
          </div>
        </aside>
      </div>
    </div>
  );
}
