import ContentLoader from "react-content-loader";

const TableRowSkeleton = () => {
  return (
    <>
      {[...Array(5)].map((_, index) => (
        <tr key={index} className="border-b border-gray-300">
          <td colSpan={3} className="px-6 py-3">
            <ContentLoader
              speed={2}
              width="100%"
              height={60}
              viewBox="0 0 1000 60"
              backgroundColor="#f3f3f3"
              foregroundColor="#ecebeb"
            >
              <rect x="0" y="18" rx="6" ry="6" width="180" height="16" />

              <rect x="350" y="18" rx="6" ry="6" width="100" height="16" />

              <circle cx="900" cy="25" r="18" />
              <circle cx="950" cy="25" r="18" />
            </ContentLoader>
          </td>
        </tr>
      ))}
    </>
  );
};

export default TableRowSkeleton;
