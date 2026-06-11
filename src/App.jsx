import SliderModule from "react-slick";

const Slider = SliderModule.default;
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function App() {
  const students = [
    {
      name: "John Doe",
      img: "/students/profile1.jpg",
      review:
        "The training was excellent and helped me improve my technical skills significantly.",
    },
    {
      name: "Sarah Wilson",
      img: "/students/profile2.jpg",
      review:
        "The instructors were knowledgeable and the hands-on projects were very useful.",
    },
    {
      name: "Michael Brown",
      img: "/students/profile3.jpg",
      review:
        "I gained practical experience and felt confident applying my skills in real projects.",
    },
    {
      name: "Emily Davis",
      img: "/students/profile4.jpg",
      review:
        "The course content was well-structured and easy to follow. Highly recommended.",
    },
    {
      name: "David Miller",
      img: "/students/profile5.jpg",
      review:
        "A great learning experience with excellent support from mentors throughout the program.",
    },
  ];
  console.log("Slider:", Slider);
  console.log("Slider.default:", Slider.default);
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
  };
  return (
    <div className="w-3/4 m-auto">
      <div className="mt-20">
        <Slider {...settings}>
          {students.map((student) => (
            <div
              key={student.name}
              className="bg-white h-[450px] text-black rounded-xl"
            >
              <div className="h-56 rounded-t-xl bg-indigo-500 flex justify-center items-center">
                <img
                  src={student.img}
                  alt=""
                  className="h-44 w-44 rounded-full"
                ></img>
              </div>
              <div className="flex flex-col justify-center items-center gap-4 p-4">
                <p className="text-xl font-semibold">{student.name}</p>
                <p>{student.review}</p>
                <button className="bg-indigo-500 text-white text-lg px-6 py-1 rounded-xl">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}
