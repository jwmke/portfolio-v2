"use client";
import Grain from "../../components/Grain"
import DiagonalCornerContainer from "../../components/DiagonalCornerContainer";
import { Lato } from "next/font/google";
import { useState, useCallback } from "react";
import OriginalCustomLightBox from "@/app/components/OriginalCustomLightBox";
import ImageMosaic from "@/app/components/ImageMosaic";

const text = Lato({
  subsets: ['latin'],
  weight: ["100", "400"]
});

const VIETNAM = [
    
    { src: '/img/asia_final/v42.JPG', height: 9, width: 16, full: true },
    
    { src: '/img/asia_final/v07.JPG', height: 3, width: 2 },
    { src: '/img/asia_final/v02.jpg', height: 2, width: 3 },
    
    { src: '/img/asia_final/v05.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/v04.jpg', height: 1, width: 1 },


    // { src: '/img/asia_final/v01.JPG', height: 3, width: 2 },
    { src: '/img/asia_final/v01_1.jpg', height: 5, width: 4, full: true },


    { src: '/img/asia_final/v01_2.JPG', height: 3, width: 2 },
    { src: '/img/asia_final/v06.JPG', height: 3, width: 2 },

    { src: '/img/asia_final/v08.jpg', height: 5, width: 17, full: true },
    
    // keep together
    { src: '/img/asia_final/v11.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/v10.JPG', height: 2, width: 3 },
    //
    { src: '/img/asia_final/v12.JPG', height: 2, width: 3, full: true },

    { src: '/img/asia_final/v09.jpg', height: 2, width: 3 },
    
    { src: '/img/asia_final/v13.jpg', height: 2, width: 3 },
    { src: '/img/asia_final/v20.JPG', height: 2, width: 3, full: true },

    { src: '/img/asia_final/v16.jpg', height: 2, width: 3 },
    { src: '/img/asia_final/v14.JPG', height: 2, width: 3 },
    
    { src: '/img/asia_final/v18.JPG', height: 9, width: 16, full: true },
    { src: '/img/asia_final/v15.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/v17.jpg', height: 2, width: 3 },
    { src: '/img/asia_final/v19.JPG', height: 2, width: 5, full: true },

    { src: '/img/asia_final/v22.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/v21.jpg', height: 3, width: 2 },
    
    { src: '/img/asia_final/v24.JPG', height: 1, width: 1 },
    { src: '/img/asia_final/v25.JPG', height: 2, width: 3 },
    
    { src: '/img/asia_final/v23.JPG', height: 2, width: 3, full: true },
    { src: '/img/asia_final/v27.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/v26.JPG', height: 3, width: 2 },
    { src: '/img/asia_final/v28.JPG', height: 2, width: 3, full: true },
    { src: '/img/asia_final/v29.JPG', height: 3, width: 4 },
    { src: '/img/asia_final/v30.JPG', height: 3, width: 2 },
    // keep together
    { src: '/img/asia_final/v32.JPG', height: 16, width: 9 },
    { src: '/img/asia_final/v33.JPG', height: 16, width: 9 },
    //
    
    { src: '/img/asia_final/v34.JPG', height: 3, width: 2 },
    { src: '/img/asia_final/v31.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/v35.JPG', height: 3, width: 2, full: true },
    { src: '/img/asia_final/v36.JPG', height: 16, width: 9 },
    { src: '/img/asia_final/v37.JPG', height: 5, width: 4 },
    { src: '/img/asia_final/v38.JPG', height: 9, width: 16 },
    { src: '/img/asia_final/v39.JPG', height: 9, width: 16 },
    { src: '/img/asia_final/v40.JPG', height: 2, width: 3, full: true },
    { src: '/img/asia_final/v41.JPG', height: 8, width: 3 },
    { src: '/img/asia_final/v43.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/v44.JPG', height: 4, width: 5 },
    { src: '/img/asia_final/v45.JPG', height: 2, width: 3 },
    
    { src: '/img/asia_final/v03.jpg', height: 2, width: 3, full: true },
];
const THAILAND = [
    { src: '/img/asia_final/t54.JPG', height: 2, width: 3, full: true },
    { src: '/img/asia_final/t01.JPG', height: 3, width: 2 },
    // { src: '/img/asia_final/t02.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t03.JPG', height: 2, width: 3 },
    // start elephants
    { src: '/img/asia_final/t05.JPG', height: 2, width: 3, full: true },
    { src: '/img/asia_final/t06.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t07.JPG', height: 3, width: 2 },
    { src: '/img/asia_final/t17.JPG', height: 2, width: 3, full: true },
    { src: '/img/asia_final/t10.JPG', height: 4, width: 3 },
    { src: '/img/asia_final/t11.JPG', height: 3, width: 2 },
    // { src: '/img/asia_final/t12.JPG', height: 9, width: 16 },
    { src: '/img/asia_final/t13.JPG', height: 3, width: 2, full: true },
    { src: '/img/asia_final/t14.JPG', height: 3, width: 2 },
    { src: '/img/asia_final/t15.JPG', height: 3, width: 2 },
    { src: '/img/asia_final/t16.JPG', height: 5, width: 4, full: true },
    // { src: '/img/asia_final/t04.JPG', height: 3, width: 2 },
    // { src: '/img/asia_final/t08.JPG', height: 2, width: 3 },
    // end elephants
    { src: '/img/asia_final/t18.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t19.JPG', height: 16, width: 9 },

    { src: '/img/asia_final/t09.JPG', height: 1, width: 1 },
    { src: '/img/asia_final/t20.JPG', height: 9, width: 16 },
    
    { src: '/img/asia_final/t21.JPG', height: 2, width: 3, full: true },
    { src: '/img/asia_final/t22.JPG', height: 3, width: 2 },
    { src: '/img/asia_final/t24.JPG', height: 9, width: 16 }, // me
    { src: '/img/asia_final/t25.JPG', height: 3, width: 2, full: true },
    
    { src: '/img/asia_final/t26.JPG', height: 3, width: 2 },
    // { src: '/img/asia_final/t23.JPG', height: 3, width: 2 },
    // keep together
    { src: '/img/asia_final/t28.JPG', height: 3, width: 2 },
    // { src: '/img/asia_final/t27.JPG', height: 3, width: 2 },
    //
    
    { src: '/img/asia_final/t32.JPG', height: 4, width: 11, full: true },
    
    { src: '/img/asia_final/t34.JPG', height: 5, width: 4 },
    { src: '/img/asia_final/t33.JPG', height: 9, width: 16 },
    
    { src: '/img/asia_final/t31.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t30.JPG', height: 3, width: 2 },

    { src: '/img/asia_final/t36.JPG', height: 2, width: 3, full: true },
    
    { src: '/img/asia_final/t35.JPG', height: 3, width: 2 },
    { src: '/img/asia_final/t44.JPG', height: 2, width: 3 },

    { src: '/img/asia_final/t37.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t38.JPG', height: 1, width: 1 },
    { src: '/img/asia_final/t39.JPG', height: 16, width: 9 },
    { src: '/img/asia_final/t40.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t41.JPG', height: 2, width: 3, full: true },
    { src: '/img/asia_final/t42.JPG', height: 9, width: 16 },
    { src: '/img/asia_final/t43.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t45.JPG', height: 2, width: 3, full: true },
    
    
    { src: '/img/asia_final/t46.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t48.JPG', height: 2, width: 3 },
    
    { src: '/img/asia_final/t67.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t49.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t50.JPG', height: 9, width: 16, full: true },
    
    { src: '/img/asia_final/t51.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t52.JPG', height: 4, width: 3 },

    
    { src: '/img/asia_final/t47.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t53.JPG', height: 2, width: 3 },
    
    { src: '/img/asia_final/t55.JPG', height: 2, width: 7, full: true },
    
    { src: '/img/asia_final/t65_5.JPG', height: 3, width: 2 },
    // { src: '/img/asia_final/t56.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t57.JPG', height: 3, width: 2 },
    { src: '/img/asia_final/t58.JPG', height: 2, width: 3, full: true },
    { src: '/img/asia_final/t59.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t60.JPG', height: 1, width: 1 },
    { src: '/img/asia_final/t62.JPG', height: 1, width: 1 },
    { src: '/img/asia_final/t61.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t64.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t63.JPG', height: 1, width: 1 },
    
    // { src: '/img/asia_final/t65.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t69.JPG', height: 2, width: 3 },
    
    { src: '/img/asia_final/t73.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t71.JPG', height: 10, width: 31, full: true },
    
    
    { src: '/img/asia_final/t72.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t74.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t75.JPG', height: 1, width: 1 },
    { src: '/img/asia_final/t76.JPG', height: 2, width: 3 },
    
    { src: '/img/asia_final/t66.JPG', height: 2, width: 3, full: true },
    
    { src: '/img/asia_final/t78.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t77.JPG', height: 3, width: 2 },
    
    { src: '/img/asia_final/t79.JPG', height: 3, width: 2 },
    { src: '/img/asia_final/t70.JPG', height: 2, width: 3 },
    
    { src: '/img/asia_final/t80.JPG', height: 2, width: 3, full: true },


    
     { src: '/img/asia_final/t82.JPG', height: 2, width: 3 },
    
    { src: '/img/asia_final/t81.JPG', height: 3, width: 2 },
    
    { src: '/img/asia_final/t01_1.JPG', height: 3, width: 2 },
    
        { src: '/img/asia_final/t84.JPG', height: 2, width: 3 },
    
    // { src: '/img/asia_final/t68.JPG', height: 2, width: 3 },
    { src: '/img/asia_final/t83.JPG', height: 2, width: 3, full: true },
];
const ALL_IMAGES = [...VIETNAM, ...THAILAND];

const Page = () => {
    const [isOpen, setOpen] = useState(false);
    const [currentImageIndex, setCurrentIndex] = useState(0);

    const handleClickVietnam = useCallback(({ index }) => {
        setCurrentIndex(index);
        setOpen(true);
    }, []);

    const handleClickThailand = useCallback(({ index }) => {
        setCurrentIndex(VIETNAM.length + index);
        setOpen(true);
    }, []);

    return (
      <div className="bg-black">
        <div
          className="w-full min-h-screen relative"
          style={{
            background: `linear-gradient(135deg,
              rgb(31, 31, 31) 0%,
              rgb(57, 173, 161, .5) 50%,
              rgb(31, 31, 31) 100%)`
          }}
        >
          <Grain opacity={.95} blendMode="multiply" />
          <div className="w-full min-h-[100vh] flex justify-center p-2 lg:py-12">
            <DiagonalCornerContainer className="w-[60rem]" size={32}>
                <div className={text.className}>
                    <div className='mx-auto pt-8 md:px-20'>
                        <div className='text-white text-left sm:mx-5 mb-4 sm:mb-24'>
                            <div className='text-4xl font-bold'>
                                Mùa Mưa - Wet Season
                            </div>
                            <div className='mt-8 text-xl'>
                                Some pictures from a 2 week trip to Southeast Asia in August, 2026.
                            </div>
                            <div className='text-teal-500 text-xl space-y-5 my-8'>
                                <p>{"// Shot on Fujifilm X-T30ii, TTArtisan 27mm & Viltrox 56mm, w/ Reggie's Portra"}</p>
                            </div>

                            {/* Vietnam Section */}
                            <div className="text-2xl font-bold pb-4">
                                7 Days - Vietnam
                                <span className="text-teal-500 text-base font-normal ml-3">
                                    {"// Ho Chi Minh, Hanoi, Ha Giang"}
                                </span>
                            </div>
                            <ImageMosaic
                                images={VIETNAM}
                                max={2}
                                handleClick={handleClickVietnam}
                            />

                            <div className="text-2xl font-bold pb-4 pt-8">
                                7 Days - Thailand
                                <span className="text-teal-500 text-base font-normal ml-3">
                                    {"// Chiang Mai, Bangkok"}
                                </span>
                            </div>
                            <ImageMosaic
                                images={THAILAND}
                                max={2}
                                handleClick={handleClickThailand}
                            />

                            <OriginalCustomLightBox
                                images={ALL_IMAGES}
                                currentImageIndex={currentImageIndex}
                                setCurrentIndex={setCurrentIndex}
                                isOpen={isOpen}
                                onClose={() => setOpen(false)}
                            />
                        </div>
                    </div>
                </div>
            </DiagonalCornerContainer>
          </div>
        </div>
      </div>
    )
}

export default Page;