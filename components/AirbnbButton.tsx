export default function AirbnbButton({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-3 w-full bg-[#FF5A5F] hover:bg-[#e0484d] text-white font-semibold py-4 px-6 rounded-xl transition-colors text-lg shadow-md"
    >
      <svg viewBox="0 0 32 32" className="w-6 h-6 fill-white" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 1C8.268 1 2 7.268 2 15c0 4.193 1.791 7.96 4.644 10.617L16 31l9.356-5.383A13.942 13.942 0 0030 15C30 7.268 23.732 1 16 1zm0 25.05l-7.453-4.29A11.944 11.944 0 014 15C4 8.373 9.373 3 16 3s12 5.373 12 12a11.944 11.944 0 01-4.547 9.76L16 26.05z" />
      </svg>
      Book on Airbnb
    </a>
  );
}
