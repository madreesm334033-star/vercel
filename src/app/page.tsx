import React from 'react'

const page = () => {
  return (
    <div>
      <figure className="bg-slate-100 rounded-xl p-8 dark:bg-slate-800">
  <img className="w-24 h-24 rounded-full mx-auto" src="/bean.jfif" alt="" width="384" height="512"/>
  <div className="pt-6 text-center space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Mr. Bean is a British sitcom created by Rowan Atkinson and Richard Curtis, produced by Tiger Aspect Productions and starring Atkinson as the title character. The sitcom consists of 15 episodes that were co-written by Atkinson alongside Curtis and Robin Driscoll; the pilot episode was co-written by Ben Elton. The series originally aired on ITV, beginning with the pilot episode on 1 January 1990[1] and ending with "The Best Bits of Mr. Bean" on 15 December 1995.”
      </p>
    </blockquote>
    <figcaption className
    ="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Mr.Bean
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        A famous Comedian
      </div>
    </figcaption>
  </div>
</figure>

    </div>
  )
}

export default page
