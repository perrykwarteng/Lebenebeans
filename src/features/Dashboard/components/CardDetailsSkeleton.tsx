import ContentLoader from "react-content-loader";

const CardDetailsSkeleton = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <ContentLoader
        speed={2}
        width="100%"
        height={320}
        viewBox="0 0 600 320"
        backgroundColor="#f3f3f3"
        foregroundColor="#ecebeb"
      >
        <rect x="180" y="10" rx="6" ry="6" width="240" height="20" />

        <rect x="20" y="60" rx="4" ry="4" width="120" height="10" />
        <rect x="20" y="85" rx="4" ry="4" width="160" height="10" />
        <rect x="20" y="110" rx="4" ry="4" width="140" height="10" />
        <rect x="20" y="135" rx="4" ry="4" width="180" height="10" />
        <rect x="20" y="160" rx="4" ry="4" width="100" height="10" />

        <rect x="350" y="60" rx="4" ry="4" width="180" height="10" />
        <rect x="350" y="85" rx="4" ry="4" width="150" height="10" />
        <rect x="350" y="110" rx="4" ry="4" width="170" height="10" />
        <rect x="350" y="135" rx="4" ry="4" width="160" height="10" />

        <rect x="20" y="190" rx="0" ry="0" width="560" height="1" />

        <rect x="20" y="210" rx="4" ry="4" width="120" height="12" />

        <rect x="20" y="235" rx="8" ry="8" width="560" height="50" />

        <rect x="40" y="250" rx="4" ry="4" width="220" height="10" />
        <rect x="40" y="265" rx="4" ry="4" width="160" height="8" />

        <rect x="480" y="255" rx="4" ry="4" width="80" height="10" />

        <rect x="20" y="300" rx="10" ry="10" width="250" height="35" />
        <rect x="330" y="300" rx="10" ry="10" width="250" height="35" />
      </ContentLoader>
    </div>
  );
};

export default CardDetailsSkeleton;
