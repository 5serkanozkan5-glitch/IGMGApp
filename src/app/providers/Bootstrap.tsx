import HomeScreen from "@/features/home/HomeScreen";
import SplashScreen from "@/features/splash/SplashScreen";
import { useEffect, useState } from "react";

// export default function Bootstrap() {
//   return <SplashScreen />;
// }

export default function Bootstrap() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      // await initializeApp();
      setLoading(false);
    }

    init();
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return <HomeScreen />;
}
