import { useEffect } from "react";

const Store = () => {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll ke atas saat komponen dimuat
  }, []);

  const products = [
    {
      id: 1,
      name: "KEYCHAIN EUFORIA",
      price: "Rp 99.000,00",
      imageSrc: "src/assets/product/keychain.png",
    },
    {
      id: 2,
      name: "CREWNECK EUFORIA MEN",
      price: "Rp 599.000,00",
      imageSrc: "src/assets/product/man.png",
    },
    {
      id: 3,
      name: "CREWNECK EUFORIA WOMEN",
      price: "Rp 599.000,00",
      imageSrc: "src/assets/product/women.png",
    },
    {
      id: 4,
      name: "BUCKET HAT EUFORIA",
      price: "Rp 199.000,00",
      imageSrc: "src/assets/product/bucket hat.png",
    },
    {
      id: 5,
      name: "TOTE BAG EUFORIA",
      price: "Rp 199.000,00",
      imageSrc: "src/assets/product/tote.jpg",
    },
    {
      id: 6,
      name: "POD EUFORIA",
      price: "Rp 2.799.000,00",
      imageSrc: "src/assets/product/pod.png",
    },
    {
      id: 7,
      name: "THUMBLER EUFORIA",
      price: "Rp 199.000,00",
      imageSrc: "src/assets/product/thumb.jpg",
    },
  ];

  return (
    <div
      className="text-black w-full pt-0 pb-20"
      style={{
        background: "linear-gradient(to bottom, #2f95d2, #2f95d2)",
      }}
    >
      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden text-center p-4"
            >
              {/* Product Image */}
              <div className="w-full h-56 flex items-center justify-center mb-4 overflow-hidden">
                <img
                  src={product.imageSrc}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Product Info */}
              <h3 className="font-medium text-sm mb-1 text-black group-hover:text-blue-600 transition-colors duration-300">
                {product.name}
              </h3>
              <p className="text-blue-600 font-medium text-sm">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Store;
