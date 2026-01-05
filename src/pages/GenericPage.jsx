import React from 'react';
import { useOutletContext } from 'react-router-dom';

const GenericPage = ({ title }) => {
    const { resort } = useOutletContext();

    return (
        <div className="pt-24 pb-20 min-h-screen bg-gray-50">
            <div className="container mx-auto px-6 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">{title}</h1>
                <div className={`h-1 w-24 mx-auto ${resort.themeColor} mb-8`} />

                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-12 min-h-[400px] flex flex-col justify-center items-center">
                    <div className="w-24 h-24 bg-gray-100 rounded-full mb-6 flex items-center justify-center text-4xl">
                        ✨
                    </div>
                    <p className="text-gray-500 text-xl">
                        Welcome to the {title} page for <strong>{resort.name}</strong>.
                    </p>
                    <p className="text-gray-400 mt-2">
                        This section is currently being updated with fresh content.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default GenericPage;
