

export default  function Footer(){
return(

        <footer className="bg-gray-900 dark:bg-gray-800 pt-4 pb-8 xl:pt-8">
        <div className="max-w-screen-lg px-4 mx-auto text-gray-400 xl:max-w-screen-xl sm:px-6 md:px-8 dark:text-gray-300">
            <div className="footer-map">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4494.533665243246!2d-64.35888352321244!3d-33.1214007807386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d20014b7e320c9%3A0x413e324513935b12!2sMar%C3%ADa%20Olguin%20700%2C%20X5800%20R%C3%ADo%20Cuarto%2C%20C%C3%B3rdoba!5e1!3m2!1ses-419!2sar!4v1796990723221!5m2!1ses-419!2sar" width="600"
                    height="450"
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin">
                </iframe>

            </div>
            <div className="pt-8 flex border-t border-gray-200 max-w-xs mx-auto items-center justify-between">
                <a href="https://www.facebook.com/">
                    <svg width="20" height="20" fill="currentColor" className="text-xl transition-colors duration-200 hover:text-orange-600 dark:hover:text-white" viewBox="0 0 1792 1792" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1343 12v264h-157q-86 0-116 36t-30 108v189h293l-39 296h-254v759h-306v-759h-255v-296h255v-218q0-186 104-288.5t277-102.5q147 0 228 12z">
                        </path>
                    </svg>
                </a>
                <a href="https://www.x.com/">
                    <svg width="20" height="20" fill="currentColor" className="text-xl transition-colors duration-200 hover:text-orange-600 dark:hover:text-white" viewBox="0 0 1792 1792" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1684 408q-67 98-162 167 1 14 1 42 0 130-38 259.5t-115.5 248.5-184.5 210.5-258 146-323 54.5q-271 0-496-145 35 4 78 4 225 0 401-138-105-2-188-64.5t-114-159.5q33 5 61 5 43 0 85-11-112-23-185.5-111.5t-73.5-205.5v-4q68 38 146 41-66-44-105-115t-39-154q0-88 44-163 121 149 294.5 238.5t371.5 99.5q-8-38-8-74 0-134 94.5-228.5t228.5-94.5q140 0 236 102 109-21 205-78-37 115-142 178 93-10 186-50z">
                        </path>
                    </svg>
                </a>
                <a href="https://www.instagram.com/">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="text-xl transition-colors duration-200 hover:text-orange-600 dark:hover:text-white"viewBox="0 0 24 24">
                        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"/>
                    </svg>
                </a>
            </div>
            <div className="text-center pt-10 sm:pt-12 font-light flex items-center justify-center">
                Created by Tomas Alonso
            </div>
        </div>
    </footer>


)
}