import React from "react";
import { Star } from "lucide-react";

const TestimonialCard = ({ name, location, image, rating, text }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-10 w-full h-full flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
      {/* Profile */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <img
            src={image}
            alt={name}
            className="w-14 h-14 min-w-[56px] min-h-[56px] rounded-full object-cover object-center"
          />
          <div>
            <h3 className="font-semibold text-gray-900">{name}</h3>
            <p className="text-sm text-gray-500">{location}</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={18}
              className={i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}
            />
          ))}
        </div>

        {/* Review */}
        <p className="text-gray-700 text-[15px] leading-relaxed">"{text}"</p>
      </div>
    </div>
  );
};

export default TestimonialCard;
