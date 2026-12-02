


type AuthHeaderInfo ={
    title:string,
    description:string,
}
export default function AuthHeader({title,description}:AuthHeaderInfo) {
  return (
     <div className="flex flex-col gap-2 text-center mt-9 mb-5 ">
          <h1 className="text-3xl ">
            {title}
        </h1>
          <p className="text-gray-500 font-semibold">
            {description}
        
          </p>
        </div>
  )
}
