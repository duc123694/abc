import girl from "../../assets/IMG.png";

export default function Welcome() {
  return (
    <section className="relative w-11/12 mx-auto mt-45 bg-orange-50 rounded-2xl p-6 md:p-10 overflow-visible flex items-center">
      {/* Text */}
      <div className="flex-1">
        <h1 className="text-2xl md:text-4xl font-bold mb-2">Xin Chào, Viên</h1>
        <p className="text-gray-600 text-sm md:text-base">
          Cùng khám phá kho tàng kiến thức bất tận cùng bộ tài liệu độc quyền
          với Rikkei Education nhé!
        </p>
      </div>

      {/* Image – Desktop */}
      <img
        src={girl}
        alt="Girl"
        className="hidden md:block absolute -right-4 -bottom-10 w-64"
      />

      {/* Image – Mobile (nằm dưới text, không đè) */}
      <img src={girl} alt="Girl" className="md:hidden w-40 mt-4 mx-auto" />
    </section>
  );
}
