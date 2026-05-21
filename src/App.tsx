import { useSearchParams } from "react-router-dom";
import { Banner } from "./components/Banner";
import { MainLayout } from "./components/layouts/MainLayout";
import { OpeningHours } from "./components/OpeningHours";
import { usePromoStore } from "./store/usePromoStore";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPromotion } from "./features/Cart/services";
import { formatDate } from "./utils/formatDateTime";
import { HeroMenu } from "./components/Hero";
import { Modal } from "./components/ui/modal";
import PromoImg from "./assets/images/promo.png";
import NoPromoImg from "./assets/images/nopromo.png";

function App() {
  const [getParams] = useSearchParams();
  const [isPromo, setIsPromo] = useState(false);
  const [promoError, setPromoError] = useState("");
  const { setPromo, clearPromo } = usePromoStore();

  const code = getParams.get("code");
  const type = getParams.get("type");

  const { data } = useQuery({
    queryKey: ["Promotion", code, type],
    queryFn: () => getPromotion(code!, type!),
    enabled: !!code && !!type,
  });

  useEffect(() => {
    if (!code && !type) {
      setIsPromo(false);
      clearPromo();
      return;
    }

    if (!data) {
      clearPromo();
      setIsPromo(false);
      return;
    }
    if (data.status === 200) {
      setPromo(data.data.data);
      setPromoError("");
      setIsPromo(true);

      setTimeout(() => setIsPromo(false), 4000);
    } else if (data.status === 400) {
      setIsPromo(true);
      clearPromo();
      setPromoError(data.data.message);

      setTimeout(() => setIsPromo(false), 4000);
    } else {
      setPromoError("");
      setIsPromo(false);
      clearPromo();
    }
  }, [code, type, data]);

  const getPromo = JSON.parse(localStorage.getItem("promo") ?? "null");
  const promo = getPromo?.state?.promo;

  return (
    <>
      <MainLayout>
        <HeroMenu />
        <OpeningHours />
        <Banner />
      </MainLayout>

      <Modal
        isOpen={isPromo}
        onClose={() => setIsPromo(false)}
        title={
          promoError
            ? "Promotion Unavailable"
            : "Promotion Activated Successfully"
        }
      >
        <div className="w-full px-4 py-6">
          {promo && data?.status === 200 && (
            <div className="flex flex-col items-center text-center gap-5">
              <div className="flex justify-center">
                <img
                  src={PromoImg}
                  alt="Promotion"
                  className="w-28 md:w-40 drop-shadow-lg"
                />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl md:text-4xl font-bold text-green-600">
                  Congratulations
                </h3>

                <p className="text-gray-600 text-sm md:text-base max-w-md">
                  Your promotion has been activated successfully. Enjoy the
                  benefits and start exploring now.
                </p>
              </div>

              <div className="flex items-center justify-center">
                <div className="p-4 text-center">
                  <p className="text-sm text-gray-500">Start Date</p>
                  <p className="font-semibold text-secondary mt-1 wrap-break-word">
                    {formatDate(promo.startAt)}
                  </p>
                </div>

                <div className="p-4 text-center">
                  <p className="text-sm text-gray-500">Expiry Date</p>
                  <p className="font-semibold text-secondary mt-1 wrap-break-word">
                    {formatDate(promo.expiresAt)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {promoError && (
            <div className="flex flex-col items-center justify-center text-center gap-5 py-4">
              <img
                src={NoPromoImg}
                alt="No Promotion"
                className="w-28 md:w-40 opacity-90"
              />

              <div className="space-y-2">
                <h3 className="text-xl md:text-2xl font-bold text-red-500">
                  Oops
                </h3>

                <p className="text-gray-600 max-w-sm text-sm md:text-base">
                  {promoError}
                </p>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}

export default App;
