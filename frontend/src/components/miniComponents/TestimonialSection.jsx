import React from "react";
import TestimonialCard from "./TestimonialCard";

const testimonials = [
    {
        name: "John Doe",
        location: "New York, USA",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        rating: 4,
        text: "Booking an appointment has never been easier. The platform is intuitive and saved me so much time. Highly recommend!"
    },
    {
        name: "Jane Smith",
        location: "London, UK",
        image: "https://randomuser.me/api/portraits/women/45.jpg",
        rating: 5,
        text: "I can manage my whole family's health records in one place. It's secure, organized, and incredibly convenient."
    },
    {
        name: "Samuel Lee",
        location: "Singapore",
        image: "https://randomuser.me/api/portraits/men/76.jpg",
        rating: 4,
        text: "The medicine delivery service is a lifesaver. Fast, reliable, and always on time. The app is fantastic!"
    },
];

const TestimonialsSection = () => {
    return (
        <div className="py-12 md:py-16">
            <h2 className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold text-center mb-4 md:mb-8 tracking-wider">
                Trusted by Patients and Families Everywhere
            </h2>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full">
                {testimonials.map((t, index) => (
                    <div key={index} className="p-4">
                        <TestimonialCard {...t} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TestimonialsSection;
