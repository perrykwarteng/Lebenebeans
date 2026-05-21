import ContentLoader from "react-content-loader";

const SkeletonLoader = () => (
  <div className="bg-white p-5 rounded-xl border-2 border-gray-200">
    <ContentLoader
      speed={2}
      width={476}
      height={124}
      viewBox="0 0 476 124"
      backgroundColor="#f3f3f3"
      foregroundColor="#ecebeb"
    >
      <circle cx="30" cy="30" r="20" />

      <rect x="60" y="15" rx="4" ry="4" width="300" height="10" />
      <rect x="60" y="35" rx="4" ry="4" width="250" height="8" />
      <rect x="60" y="52" rx="4" ry="4" width="180" height="8" />

      <rect x="10" y="85" rx="4" ry="4" width="100" height="8" />
      <rect x="120" y="85" rx="4" ry="4" width="80" height="8" />
      <rect x="210" y="85" rx="4" ry="4" width="90" height="8" />
    </ContentLoader>
  </div>
);

export default SkeletonLoader;
