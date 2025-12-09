import Image from "next/image";
import React from "react";

const Hero = () => {
  return (
    <div>
      <section>
        <div className="bg-blue-900" bis_skin_checked="1">
          <div
            className="container flex flex-col items-center px-4 py-16 pb-24 mx-auto text-center lg:pb-56 md:py-32 md:px-10 lg:px-32 dark:text-gray-50"
            bis_skin_checked="1"
          >
            <h1 className="text-5xl font-bold leading-none sm:text-6xl xl:max-w-3xl dark:text-gray-50">
              Provident blanditiis cum exercitationem
            </h1>
            <p className="mt-6 mb-8 text-lg sm:mb-12 xl:max-w-3xl dark:text-gray-50">
              Cupiditate minima voluptate temporibus quia? Architecto beatae
              esse ab amet vero eaque explicabo!
            </p>
            <div className="flex flex-wrap justify-center" bis_skin_checked="1">
              <button
                type="button"
                className="px-8 py-3 m-2 text-lg font-semibold rounded dark:bg-gray-100 dark:text-gray-900"
                fdprocessedid="a7ng6"
              >
                Get started
              </button>
              <button
                type="button"
                className="px-8 py-3 m-2 text-lg border rounded dark:border-gray-300 dark:text-gray-50"
                fdprocessedid="la3ot"
              >
                Learn more
              </button>
            </div>
          </div>
        </div>
       
      </section>
    </div>
  );
};

export default Hero;
