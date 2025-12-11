import lms from "../../assets/lms icon.png";
import elearning from "../../assets/elearning icon.png";
import test from "../../assets/test.png";
import qldt from "../../assets/qldt.png";

export default function Main() {
  return (
    <section className="w-11/12 mx-auto text-center">
      <h2 className="text-4xl font-bold mb-8 mt-10">Hệ thống học tập</h2>

      <div
        className="
        grid 
        grid-cols-1       // Mobile: 1 cột 
        sm:grid-cols-2    // Tablet + PC: 2 cột
        gap-6
        text-left
      "
      >
        {/* LMS */}
        <div className="p-8 bg-[#FAFAFA] rounded-xl shadow hover:shadow-md transition">
          <img src={lms} width={48} />
          <h3 className="text-2xl font-bold mb-2">LMS</h3>
          <p className="text-gray-600">
            Nền tảng quản lý học tập trực tuyến giúp tổ chức, theo dõi, và đánh
            giá các khóa học.
          </p>
        </div>

        {/* E-learning */}
        <div className="p-8 bg-[#FAFAFA] rounded-xl shadow hover:shadow-md transition">
          <img src={elearning} width={48} />
          <h3 className="text-2xl font-bold mb-2">E-Learning</h3>
          <p className="text-gray-600">
            Phương pháp học tập trực tuyến linh hoạt qua thiết bị điện tử.
          </p>
        </div>

        {/* Bài kiểm tra */}
        <div className="p-8 bg-[#FAFAFA] rounded-xl shadow hover:shadow-md transition">
          <img src={test} width={48} />
          <h3 className="text-2xl font-bold mb-2">Bài kiểm tra</h3>
          <p className="text-gray-600">
            Đánh giá trình độ và kiến thức người học qua các bài kiểm tra.
          </p>
        </div>

        {/* Quản lý đào tạo */}
        <div className="p-8 bg-[#FAFAFA] rounded-xl shadow hover:shadow-md transition">
          <img src={qldt} width={48} />
          <h3 className="text-2xl font-bold mb-2">Quản lý đào tạo</h3>
          <p className="text-gray-600">
            Công cụ quản lý bài kiểm tra giúp đánh giá nhanh chóng.
          </p>
        </div>
      </div>
    </section>
  );
}
