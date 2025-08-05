import { search } from '@/api/search.api';
import { ROUTES } from '@/constant/routesPath';
import type { QuestionWithTags } from '@/types';
import moment from 'moment';
import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

const SearchPage = () => {
    const navigate = useNavigate();
     const [params] = useSearchParams();
     const query = params.get("q") || "";
     const [result, setResult] =  useState<QuestionWithTags[]>([]); 

      function handleQuestion(id: string) {
         navigate(ROUTES.QUESTIONINFO.navigatePath(id));
       }
     useEffect(() => {
        if(query){
            search(query)
            .then((res) => {
                setResult(res)
            } )
            .catch((err) => {
        console.error("Error loading questions:", err);
      });

            
        }
     },[query])
  return (
   

    <div>
       <ul className="space-y-6">
             {result.map((q) => (
               <li
                 key={q.id}
                 className="p-5 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition bg-green-50 hover:bg-green-100/30"
               >
                 <h3
                   className="text-xl font-medium text-green-800 hover:underline cursor-pointer"
                   onClick={() => handleQuestion(q.id)}
                 >
                   {q.title}
                 </h3>
                 <div
                   className="text-sm text-gray-700 mt-2 leading-relaxed line-clamp-3"
                   dangerouslySetInnerHTML={{ __html: q.description }}
                 />
                 <div className="flex items-center gap-2 mt-3 flex-wrap">
                   {Array.isArray(q.tags) &&
                     q.tags.map((tag, index) => {
                       if (!tag || typeof tag.name !== "string") return null;
                       return (
                         <span
                           key={tag.id || index}
                           className="bg-emerald-100 text-emerald-700 text-xs px-3 py-1 rounded-full font-medium"
                         >
                           #{tag.name}
                         </span>
                       );
                     })}
                 </div>
                 <div className="text-xs text-gray-500 mt-2">
                   Asked {moment(q.createdAt).fromNow()}
                 </div>
               </li>
             ))}
           </ul>
    </div>
  )
}

export default SearchPage
