import mankai from "../../assets/mankai footer.png";
import fb from "../../assets/facebook.png";
import yt from "../../assets/youtube.png";
export default function Footer() {
  return (
    <footer className="bg-[#E95E2E] text-white pt-12 pb-6 px-6 mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Logo + Title */}
        <div className="text-center mb-10">
          <img src={mankai} alt="logo" className="mx-auto w-20 h-20" />
          <h2 className="font-semibold text-lg mt-3">
            MANKAI ACADEMY - HỌC VIỆN ĐÀO TẠO PHÁT TRIỂN TIẾNG NHẬT THỰC CHIẾN
          </h2>
        </div>

        <hr className="border-white/40 mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Cột 1 */}
          <div>
            <h3 className="font-semibold mb-4">THÔNG TIN LIÊN HỆ</h3>

            <div className="space-y-3 text-sm leading-6">
              <p>
                <strong>Địa chỉ:</strong> Tòa Sông Đà, Đường Phạm Hùng, Mỹ Đình,
                Nam Từ Liêm, Hà Nội
              </p>

              <p>
                <strong>Hotline:</strong> 0835 662 538
              </p>

              <p>
                <strong>Email:</strong> support@mankai.edu.vn
              </p>
            </div>
          </div>

          {/* Cột 2 */}
          <div>
            <h3 className="font-semibold mb-4">THEO DÕI CHÚNG TÔI TẠI</h3>
            <div className="flex gap-4 text-2xl">
              <img src={fb} width={24} />
              <img src={yt} width={24} />
            </div>
          </div>

          {/* Cột 3 */}
          <div className="text-sm leading-6 ">
            “Hạnh phúc là điểm khởi đầu của giáo dục và cũng là đích đến cuối
            cùng. Giang, với hơn 10 năm kinh nghiệm giảng dạy và luyện thi JLPT,
            mong muốn giúp các bạn rút ngắn thời gian, vượt qua khó khăn trong
            việc học tiếng Nhật…”
            <p className="mt-3 font-semibold not-italic">
              Anh Nguyễn Viết Lâm – CEO Rikkei Academy
            </p>
          </div>
        </div>

        <p className="text-center text-xs opacity-80 mt-10">
          © 2024 by Rikkei Academy – All rights reserved.
        </p>
      </div>
    </footer>
  );
}
