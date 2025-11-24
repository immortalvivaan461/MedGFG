export default function FeatureCard({ icon, title, description, onClick }) {
    return (
        <div
            onClick={onClick}
            className="flex flex-col items-center text-center p-6 rounded-2xl bg-white shadow-sm 
                 cursor-pointer hover:shadow-md hover:-translate-y-1 transition-all duration-200"
        >
            {/* Icon */}
            <div className="bg-blue-50 p-3 rounded-full mb-4">
                {icon}
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold mb-2">{title}</h3>

            {/* Description */}
            <p className="text-gray-600 text-sm">{description}</p>
        </div>
    );
}
