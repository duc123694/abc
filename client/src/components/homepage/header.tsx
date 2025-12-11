import logo from "../../assets/Copy of LogoMankai 2.png";
import avatar from "../../assets/user.png";
import home from "../../assets/home.png";
import notification from "../../assets/notification.png";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="w-11/12 mx-auto flex items-center justify-between py-3">
        {/* Logo */}
        <div className="flex items-center gap-2 ">
          <img src={logo} alt="logo" className="w-12 mr-4" />
          <div className="flex">
            <img src={home} width={24} />
            <p className="text-[#E95E2E] cursor-pointer">Trang chủ</p>
          </div>
          <div>
            <p className="cursor-pointer">Bài viết</p>
          </div>
        </div>

        {/* SEARCH + AVATAR (PC only) */}
        <div className="hidden md:flex items-center gap-5">
          <input
            placeholder="Tìm kiếm…"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
          />
          <img src={notification} width={24} />
          <img src={avatar} alt="User" className="w-10" />
        </div>
      </div>
    </header>
  );
}
