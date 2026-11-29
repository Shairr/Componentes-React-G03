import BannerPromocion from "./components/BannerPromocion.jsx";
import FichaOrigen from "./components/FichaOrigen.jsx";

const bannerProm = {
  id: 1,
  image: "/images/coffee-beans.png",
  discount: 100,
  title: "¡Envío gratis por tiempo limitado!",
  description: "Por la compra de 3 o más bolsas de especialidad a todo el país",
  code: "ENVIOGRATIS",
  action: "Ver variedades"
}

const App = () => {
  return(
  <>
    <main>
        <BannerPromocion bannerPromocion={bannerProm} />
        <FichaOrigen/>
    </main>
  </>
  );
};
export default App;
