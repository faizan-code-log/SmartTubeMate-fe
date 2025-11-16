import { forwardRef } from "react";

const CircularLoader = forwardRef((props, ref) => (
    <div role="status" className="flex flex-col items-center justify-center p-8">
        <div className="relative">
            {/* Outer ring */}
            <div className="w-12 h-12 border-4 border-gray-200 rounded-full animate-pulse"></div>
            {/* Spinning ring */}
            <div className="absolute top-0 left-0 w-12 h-12 border-4 border-transparent border-t-blue-500 rounded-full animate-spin"></div>
            {/* Inner dot */}
            <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
        </div>
        <div className="mt-4 text-sm text-gray-500 font-medium">Loading...</div>
        <span className="sr-only">Loading...</span>
    </div>
));

CircularLoader.displayName = 'CircularLoader';

export default CircularLoader;
