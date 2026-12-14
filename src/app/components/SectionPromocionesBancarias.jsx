import Image from "next/image";


export default function SectionPromocionesBancarias() {

    return(
        <div className="w-full max-w-6xl mx-auto px-4 py-10">

        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800">
          Nuestras promociones bancarias y billeteras virtuales
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Mercado Pago */}
          <div className="relative flex flex-col items-center justify-center bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-xl transition duration-300">

            <div className="relative w-full h-36 mb-5">
              <Image
                src="https://media.mercado.com.ar/media-dev-central/wp/2021/12/D_NQ_NP_957481-MLA43181541738_082020-O.jpg?v=1791760409876"
                alt="Mercado Pago"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain"
              />
            </div>

            <span className="text-xl font-extrabold text-blue-600">
              HASTA 6 CUOTAS
            </span>

            <p className="text-sm text-gray-600 text-center mt-2">
              Con tarjeta de crédito de Mercado Pago
            </p>
          </div>

          {/* ICBC */}
          <div className="flex flex-col items-center justify-center bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-xl transition duration-300">

            <div className="relative w-full h-36 mb-5">
              <Image
                src="https://cloudfront-us-east-1.images.arcpublishing.com/infobae/Z2KKACJNPNEZNFNAK3FS3IK6SA.jpg"
                alt="ICBC"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain"
              />
            </div>

            <span className="text-xl font-extrabold text-red-600">
              HASTA 18 CUOTAS
            </span>

            <p className="text-sm text-gray-600 text-center mt-2">
              Sin interés en todos los productos
            </p>
          </div>

          {/* MODO */}
          <div className="flex flex-col items-center justify-center bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-xl transition duration-300">

            <div className="relative w-full h-36 mb-5">
              <Image
                src="https://dossier-api.s3.amazonaws.com/estoesmedia/653136c53c4cf_logo-colores-04-2.png"
                alt="MODO"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain"
              />
            </div>

            <span className="text-xl font-extrabold text-purple-600">
              HASTA 4 CUOTAS
            </span>

            <p className="text-sm text-gray-600 text-center mt-2">
              Con tarjetas bancarizadas
            </p>
          </div>

        </div>
      </div>
        
    )
}