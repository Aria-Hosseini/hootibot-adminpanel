import Sidebar from "../components/Sidebar";

export default function Customers (){

  type Customers ={
    id: number;
    name:string;
    subscribtion: string;
  }
  const customers: Customers[] = [
  { id: 1, name: "Aria", subscribtion: "gold" },
  { id: 2, name: "Nima", subscribtion: "silver" },
  { id: 3, name: "Sara", subscribtion: "bronze" },
  { id: 4, name: "Mona", subscribtion: "platinum" },
  { id: 5, name: "Amir", subscribtion: "gold" },
  ];

    return(
        <>
        <div className="flex flex-row-reverse">
          <Sidebar />
            <main dir="rtl" className="flex-1 p-6 bg-gray-50">
             <h2 className="text-2xl font-bold mb-6 text-gray-800">مشتریان</h2>
              <div className="bg-white rounded-2xl shadow-md p-4 w-300">
                {
                  customers.map((item) => (
                  <div key={item.id} 
                    className="flex items-center justify-between p-4 mb-3 bg-gradient-to-r from-indigo-50 to-purple-50 
                    border border-indigo-100 rounded-xl shadow-sm hover:shadow-lg transition duration-300">
  
                  <div className="flex items-center gap-3">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-500 text-white font-bold">
                    {item.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">👤 نام: {item.name}</p>
                    <p className="text-sm text-gray-600">👑 اشتراک: {item.subscribtion}</p>
                  </div>
                  </div>

                  <button className="px-3 py-1 bg-indigo-500 text-white text-sm rounded-lg hover:bg-indigo-600 transition">
                    جزئیات
                  </button>
                </div>
              ))
             }
           </div>
   
        </main>
        </div>
      
        </>
    )
}