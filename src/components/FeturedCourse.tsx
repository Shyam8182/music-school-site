"use client"
import Link from "next/link";
import courseData from "@/data/music_data.json";
import { BackgroundGradient } from "./ui/background-gradient";

interface Course {
    id: number,
    title: string,
    slug: string,
    description: string,
    price: number,
    instructor: string,
    isFeatured: boolean,
   
}



export default function FeturedCourse() {
    let Feturedcorced = courseData.courses.filter((cours:Course) => cours.isFeatured)

  return (
      <div className="h-[50rem] w-full py-12 bg-gray-900">
          <div className="text-center" >
              <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase" > FEATURED COURSES</h2>
              <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">Learn Whith The Best</p>
        </div>
        <div className="mt-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                  {Feturedcorced.map((course:Course)=>(
                    <div className=" flex justify-center" key={course.id}>
                          <BackgroundGradient className="flex flex-col rounded-[22px] bg-white dark:bg-zinc-900 overflow-hidden h-full max-w-sm">
                              <div className="p-4 sm:p-6 flex flex-col items-center text-center flex-grow">  
                                  <p className="text-lg sm:text-xl text-black mt-4 mb-2 dark:text-neutral-200">
                                  {course.title}
                              </p>

                                  <p className="text-sm text-neutral-600 dark:text-neutral-400 flex-grow">
                                {course.description}
                              </p>
                              <Link href={"/courses"}>
                                  <button className=" mt-5 shadow-[0_0_0_3px_#000000_inset] px-6 py-2 bg-transparent border border-black dark:border-white dark:text-white text-black rounded-lg font-bold transform hover:-translate-y-1 transition duration-400">
                                      View All Courses
                                  </button>
                              </Link>
                              </div>  
                          </BackgroundGradient>
                        </div>
                  ))}
              </div>
        </div>
        <div className="mt-20 text-center">
            <Link href={"/courses"}>
                  <button className="shadow-[0_0_0_3px_#000000_inset] px-6 py-2 bg-transparent border border-black dark:border-white dark:text-white text-black rounded-lg font-bold transform hover:-translate-y-1 transition duration-400">
                      View All Courses
                  </button>
            </Link>
        </div>
    </div>
  )
}
