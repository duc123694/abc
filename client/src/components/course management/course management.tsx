import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  FileText,
  ClipboardList,
  Clock,
  Calendar,
  Folder,
  UserCircle,
  Settings,
  LogOut,
  Search,
  Filter,
  Download,
  MoreVertical,
} from "lucide-react";

export default function AdminSidebar() {
  const [activeMenu, setActiveMenu] = useState("courses");
  const [showAddModal, setShowAddModal] = useState(false);

  const menuItems = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "students", icon: Users, label: "Quản lý học viên" },
    { id: "teachers", icon: GraduationCap, label: "Quản lý giảng viên" },
    { id: "courses", icon: BookOpen, label: "Quản lý khóa học" },
    { id: "lessons", icon: FileText, label: "Quản lý bài học" },
    { id: "exams", icon: ClipboardList, label: "Quản lý đề thi" },
    { id: "schedule", icon: Clock, label: "Quản lý ca học" },
    { id: "timetable", icon: Calendar, label: "Quản lý thời khóa biểu" },
    { id: "curriculum", icon: Folder, label: "Quản lý lộ trình học" },
  ];

  const bottomMenuItems = [
    { id: "profile", icon: UserCircle, label: "Hồ sơ" },
    { id: "settings", icon: Settings, label: "Cài đặt" },
    { id: "logout", icon: LogOut, label: "Đăng xuất" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-72 bg-gradient-to-b from-orange-500 to-orange-600 text-white flex flex-col fixed top-0 left-0">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-orange-500" />
            </div>
            <div>
              <h1 className="text-xl font-bold">LMS Admin</h1>
              <p className="text-sm text-orange-100">
                Hệ thống quản lý học tập
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 overflow-y-auto">
          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveMenu(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? "bg-white text-orange-600 shadow-lg"
                      : "text-white hover:bg-orange-400"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-3 border-t border-orange-400">
          <div className="space-y-1">
            {bottomMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveMenu(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? "bg-white text-orange-600 shadow-lg"
                      : "text-white hover:bg-orange-400"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-8 ml-70 ">
        {/* Header */}
        <h1 className="text-2xl font-semibold mb-1 mt-15">Quản lý khóa học</h1>
        <p className="text-gray-500 mb-6">
          Quản lý và theo dõi thông tin khóa học
        </p>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: "Tổng khóa học", value: 89 },
            { label: "Đang hoạt động", value: 67 },
            { label: "Nháp", value: 15 },
            { label: "Đã lưu trữ", value: 7 },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-xl shadow-sm border border-none  "
            >
              <p className="text-gray-500">{item.label}</p>
              <p className="text-3xl font-semibold">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Search + Buttons */}
        <div className="flex justify-between items-center mb-6 border border-none bg-white p-3 rounded-2xl shadow-sm">
          <div className="flex items-center w-96 bg-white rounded-xl px-4 border border-gray-300">
            <Search size={18} className="text-gray-400" />
            <input
              placeholder="Tìm kiếm khóa học..."
              className="w-full p-2 outline-none"
            />
          </div>

          <div className="flex gap-3">
            <button className="px-4 py-2 flex items-center gap-2 border rounded-lg border-gray-300">
              <Filter size={16} /> Lọc
            </button>
            <button className="px-4 py-2 flex items-center gap-2 border rounded-lg border-gray-300">
              <Download size={16} /> Xuất
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg"
            >
              + Tạo khóa học
            </button>
          </div>
        </div>

        {/* Course Cards */}
        <div className="grid grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow border overflow-hidden border-none">
            <div className="h-36 bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white">
              <BookOpen size={45} />
            </div>

            <div className="p-5 ">
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold text-lg">
                    Lập trình Web với React
                  </p>
                  <p className="text-gray-500 text-sm mb-2">
                    PGS.TS Nguyễn Văn X
                  </p>
                </div>
                <MoreVertical className="text-gray-400" />
              </div>

              <div className="flex gap-2 mb-3">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                  Lập trình
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                  Trung cấp
                </span>
              </div>

              <div className="text-sm text-gray-500 space-y-2 mb-4 ">
                <div className="flex items-center gap-2">
                  <Users size={16} /> 245 học viên
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen size={16} /> 48 bài học
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} /> 12 tuần
                </div>
              </div>

              <p className="text-red-500 font-semibold mb-2">2,500,000đ</p>

              <button className="w-full bg-green-100 text-green-600 py-2 rounded-lg">
                Hoạt động
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow border overflow-hidden border-none">
            <div className="h-36 bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center text-white">
              <BookOpen size={45} />
            </div>

            <div className="p-5">
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold text-lg">
                    Data Science với Python
                  </p>
                  <p className="text-gray-500 text-sm mb-2">TS. Trần Thị Y</p>
                </div>
                <MoreVertical className="text-gray-400" />
              </div>

              <div className="flex gap-2 mb-3">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                  Lập trình
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                  Nâng cao
                </span>
              </div>

              <div className="text-sm text-gray-500 space-y-2 mb-4">
                <div className="flex items-center gap-2">
                  <Users size={16} /> 189 học viên
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen size={16} /> 56 bài học
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} /> 16 tuần
                </div>
              </div>

              <p className="text-red-500 font-semibold mb-2">3,200,000đ</p>

              <button className="w-full bg-green-100 text-green-600 py-2 rounded-lg">
                Hoạt động
              </button>
            </div>
          </div>

          {/* card 3 */}
          <div className="bg-white rounded-xl shadow border overflow-hidden border-none">
            <div className="h-36 bg-gradient-to-r from-red-500 to-red-600 flex items-center justify-center text-white">
              <BookOpen size={45} />
            </div>

            <div className="p-5 ">
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold text-lg">
                    Lập trình Web với React
                  </p>
                  <p className="text-gray-500 text-sm mb-2">
                    PGS.TS Nguyễn Văn X
                  </p>
                </div>
                <MoreVertical className="text-gray-400" />
              </div>

              <div className="flex gap-2 mb-3">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                  Lập trình
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                  Trung cấp
                </span>
              </div>

              <div className="text-sm text-gray-500 space-y-2 mb-4 ">
                <div className="flex items-center gap-2">
                  <Users size={16} /> 245 học viên
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen size={16} /> 48 bài học
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} /> 12 tuần
                </div>
              </div>

              <p className="text-red-500 font-semibold mb-2">2,500,000đ</p>

              <button className="w-full bg-green-100 text-green-600 py-2 rounded-lg">
                Hoạt động
              </button>
            </div>
          </div>

          {/* card 4 */}
          <div className="bg-white rounded-xl shadow border overflow-hidden border-none">
            <div className="h-36 bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center text-white">
              <BookOpen size={45} />
            </div>

            <div className="p-5 ">
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold text-lg">
                    Lập trình Web với React
                  </p>
                  <p className="text-gray-500 text-sm mb-2">
                    PGS.TS Nguyễn Văn X
                  </p>
                </div>
                <MoreVertical className="text-gray-400" />
              </div>

              <div className="flex gap-2 mb-3">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                  Lập trình
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                  Trung cấp
                </span>
              </div>

              <div className="text-sm text-gray-500 space-y-2 mb-4 ">
                <div className="flex items-center gap-2">
                  <Users size={16} /> 245 học viên
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen size={16} /> 48 bài học
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} /> 12 tuần
                </div>
              </div>

              <p className="text-red-500 font-semibold mb-2">2,500,000đ</p>

              <button className="w-full bg-green-100 text-green-600 py-2 rounded-lg">
                Hoạt động
              </button>
            </div>
          </div>

          {/* card5 */}
          <div className="bg-white rounded-xl shadow border overflow-hidden border-none">
            <div className="h-36 bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center text-white">
              <BookOpen size={45} />
            </div>

            <div className="p-5 ">
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold text-lg">
                    Lập trình Web với React
                  </p>
                  <p className="text-gray-500 text-sm mb-2">
                    PGS.TS Nguyễn Văn X
                  </p>
                </div>
                <MoreVertical className="text-gray-400" />
              </div>

              <div className="flex gap-2 mb-3">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                  Lập trình
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                  Trung cấp
                </span>
              </div>

              <div className="text-sm text-gray-500 space-y-2 mb-4 ">
                <div className="flex items-center gap-2">
                  <Users size={16} /> 245 học viên
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen size={16} /> 48 bài học
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} /> 12 tuần
                </div>
              </div>

              <p className="text-red-500 font-semibold mb-2">2,500,000đ</p>

              <button className="w-full bg-green-100 text-green-600 py-2 rounded-lg">
                Hoạt động
              </button>
            </div>
          </div>

          {/* card 6 */}
          <div className="bg-white rounded-xl shadow border overflow-hidden border-none">
            <div className="h-36 bg-gradient-to-r from-violet-500 to-violet-600 flex items-center justify-center text-white">
              <BookOpen size={45} />
            </div>

            <div className="p-5 ">
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold text-lg">
                    Lập trình Web với React
                  </p>
                  <p className="text-gray-500 text-sm mb-2">
                    PGS.TS Nguyễn Văn X
                  </p>
                </div>
                <MoreVertical className="text-gray-400" />
              </div>

              <div className="flex gap-2 mb-3">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                  Lập trình
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                  Trung cấp
                </span>
              </div>

              <div className="text-sm text-gray-500 space-y-2 mb-4 ">
                <div className="flex items-center gap-2">
                  <Users size={16} /> 245 học viên
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen size={16} /> 48 bài học
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} /> 12 tuần
                </div>
              </div>

              <p className="text-red-500 font-semibold mb-2">2,500,000đ</p>

              <button className="w-full bg-green-100 text-green-600 py-2 rounded-lg">
                Hoạt động
              </button>

              {/* Thêm kháo học */}
              {showAddModal && (
                <div className="fixed inset-0 bg-black/20 bg-opacity-40 flex items-center justify-center z-50">
                  <div className="bg-white w-[550px] rounded-xl shadow-lg p-6 animate-fadeIn">
                    <h2 className="text-xl font-semibold mb-4">
                      Tạo khóa học mới
                    </h2>

                    {/* Form */}
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium">
                          Tên khóa học
                        </label>
                        <input
                          type="text"
                          className="w-full mt-1 p-2 border border-gray-300 rounded-lg outline-orange-500"
                          placeholder="Nhập tên khóa học..."
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium">
                          Giảng viên
                        </label>
                        <input
                          type="text"
                          className="w-full mt-1 p-2 border border-gray-300 rounded-lg outline-orange-500"
                          placeholder="Tên giảng viên..."
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">
                            Danh mục
                          </label>
                          <select className="w-full mt-1 p-2 border border-gray-300 rounded-lg outline-orange-500">
                            <option>Lập trình</option>
                            <option>Kinh doanh</option>
                            <option>Thiết kế</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-sm font-medium">
                            Trình độ
                          </label>
                          <select className="w-full mt-1 p-2 border border-gray-300 rounded-lg outline-orange-500">
                            <option>Cơ bản</option>
                            <option>Trung cấp</option>
                            <option>Nâng cao</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium">
                          Mô tả ngắn
                        </label>
                        <textarea
                          rows={3}
                          className="w-full mt-1 p-2 border border-gray-300 rounded-lg outline-orange-500"
                          placeholder="Nhập mô tả khóa học..."
                        ></textarea>
                      </div>

                      <div>
                        <label className="text-sm font-medium">
                          Giá khóa học
                        </label>
                        <input
                          type="number"
                          className="w-full mt-1 p-2 border border-gray-300 rounded-lg outline-orange-500"
                          placeholder="VD: 2500000"
                        />
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end mt-6 gap-3">
                      <button
                        onClick={() => setShowAddModal(false)}
                        className="px-4 py-2 rounded-lg border border-gray-300"
                      >
                        Hủy
                      </button>

                      <button className="px-5 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                        Tạo khóa học
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
