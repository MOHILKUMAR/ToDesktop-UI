import React, { useState } from 'react'
import { FaChevronDown  , FaChevronUp } from "react-icons/fa";

const FAQs = () => {
const[showFaq, setShowFaq] = useState(false);

const handler = () =>{
    setShowFaq(!showFaq);
}
  return (
    <div class="grid grid-cols-1 lg:grid-cols-2 mt-6 gap-6 items-start">
                <div class="group rounded-xl border border-gray-200 bg-gray-50 p-6">
                    <dt class="cursor-pointer flex justify-between items-center" aria-controls="faq-1">
                        <p class="font-semibold text-lg">Is ToDesktop For Me?</p>
                         <div onClick={handler}>
                            {
                                showFaq ? <FaChevronDown />: <FaChevronUp />
                            }
                            
                        </div>
                    </dt>
                   {
                    showFaq && (
                         <dd id="faq-1" class=" text-lg font-light mt-6">
                        <p>That depends! If you would like to distribute your web app to your users as a downloadable desktop app then ToDesktop is for you.</p>
                    </dd>
                    )

                   }
                </div>
                <div class="group rounded-xl border border-gray-200 bg-gray-50 p-6">
                    <dt class="cursor-pointer flex justify-between items-center" aria-controls="faq-1">
                        <p class="font-semibold text-lg">Is ToDesktop For Me?</p>
                         <div onClick={handler}>
                            {
                                showFaq ? <FaChevronDown />: <FaChevronUp />
                            }
                            
                        </div>
                    </dt>
                   {
                    showFaq && (
                         <dd id="faq-1" class=" text-lg font-light mt-6">
                        <p>That depends! If you would like to distribute your web app to your users as a downloadable desktop app then ToDesktop is for you.</p>
                    </dd>
                    )

                   }
                </div>
                <div class="group rounded-xl border border-gray-200 bg-gray-50 p-6">
                    <dt class="cursor-pointer flex justify-between items-center" aria-controls="faq-1">
                        <p class="font-semibold text-lg">Is ToDesktop For Me?</p>
                         <div onClick={handler}>
                            {
                                showFaq ? <FaChevronDown />: <FaChevronUp />
                            }
                            
                        </div>
                    </dt>
                   {
                    showFaq && (
                         <dd id="faq-1" class=" text-lg font-light mt-6">
                        <p>That depends! If you would like to distribute your web app to your users as a downloadable desktop app then ToDesktop is for you.</p>
                    </dd>
                    )

                   }
                </div>
                <div class="group rounded-xl border border-gray-200 bg-gray-50 p-6">
                    <dt class="cursor-pointer flex justify-between items-center" aria-controls="faq-1">
                        <p class="font-semibold text-lg">Is ToDesktop For Me?</p>
                         <div onClick={handler}>
                            {
                                showFaq ? <FaChevronDown />: <FaChevronUp />
                            }
                            
                        </div>
                    </dt>
                   {
                    showFaq && (
                         <dd id="faq-1" class=" text-lg font-light mt-6">
                        <p>That depends! If you would like to distribute your web app to your users as a downloadable desktop app then ToDesktop is for you.</p>
                    </dd>
                    )

                   }
                </div>
                <div class="group rounded-xl border border-gray-200 bg-gray-50 p-6">
                    <dt class="cursor-pointer flex justify-between items-center" aria-controls="faq-1">
                        <p class="font-semibold text-lg">Is ToDesktop For Me?</p>
                         <div onClick={handler}>
                            {
                                showFaq ? <FaChevronDown />: <FaChevronUp />
                            }
                            
                        </div>
                    </dt>
                   {
                    showFaq && (
                         <dd id="faq-1" class=" text-lg font-light mt-6">
                        <p>That depends! If you would like to distribute your web app to your users as a downloadable desktop app then ToDesktop is for you.</p>
                    </dd>
                    )

                   }
                </div>
                <div class="group rounded-xl border border-gray-200 bg-gray-50 p-6">
                    <dt class="cursor-pointer flex justify-between items-center" aria-controls="faq-1">
                        <p class="font-semibold text-lg">Is ToDesktop For Me?</p>
                         <div onClick={handler}>
                            {
                                showFaq ? <FaChevronDown />: <FaChevronUp />
                            }
                            
                        </div>
                    </dt>
                   {
                    showFaq && (
                         <dd id="faq-1" class=" text-lg font-light mt-6">
                        <p>That depends! If you would like to distribute your web app to your users as a downloadable desktop app then ToDesktop is for you.</p>
                    </dd>
                    )

                   }
                </div>
    </div>

  )
}

export default FAQs