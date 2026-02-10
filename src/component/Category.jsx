import { useNavigate } from "react-router";

// category 
const category = [
    {
        image: 'https://cdn-icons-png.flaticon.com/128/1720/1720541.png',
          name: 'BURGER'
    },
    {
        image: 'https://cdn-icons-png.flaticon.com/128/706/706934.png',
         name: 'PIZZA'
    },
    {
        image: 'https://cdn-icons-png.flaticon.com/128/16406/16406717.png',
        name: 'BIRYANI'
    },
    {
        image: 'https://cdn-icons-png.flaticon.com/128/16306/16306158.png',
        name: 'CHICKEN ROLL'
    },
    {
        image: 'https://cdn-icons-png.flaticon.com/128/7627/7627769.png',
        name: 'SANDWICH FOOD'
    },
    {
        image: 'https://cdn-icons-png.flaticon.com/128/3157/3157358.png',
        name: 'ICE CREAM'
    },
    {
        image: 'https://cdn-icons-png.flaticon.com/128/13750/13750548.png',
        name: 'KABAB'
    },
    {
        image: 'https://cdn-icons-png.flaticon.com/128/3578/3578270.png',
        name: 'KHEER'
    }
]

const Category = () => {
    // navigate
    const navigate = useNavigate();
    return (
        <div>
            <div className="flex flex-col mt-5">
                {/* main 1 */}
                <div className="flex overflow-x-scroll lg:justify-center  hide-scroll-bar">
                    {/* main 2  */}
                    <div className="flex ">
                        {/* category  */}
                        {category.map((item, index) => {
                            return (
                                <div key={index} className="px-3 lg:px-10">
                                    {/* Image  */}
                                    <div onClick={() => navigate(`/category/${item.name}`)} className=" w-16 h-16 lg:w-24 lg:h-24 max-w-xs rounded-full  bg-amber-500 transition-all hover:bg-amber-400 cursor-pointer mb-1 " >
                                        <div className="flex justify-center mb-12">
                                            {/* Image tag  */}
                                            <img src={item.image} alt="img" />
                                        </div>
                                    </div>

                                    {/* Name Text  */}
                                    <h1 className=' text-sm lg:text-lg text-center font-medium title-font first-letter:uppercase '>{item.name}</h1>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* style  */}
            <style dangerouslySetInnerHTML={{ __html: "\n.hide-scroll-bar {\n  -ms-overflow-style: none;\n  scrollbar-width: none;\n}\n.hide-scroll-bar::-webkit-scrollbar {\n  display: none;\n}\n" }} />
        </div>
    );
}

export default Category;