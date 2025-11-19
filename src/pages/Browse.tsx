import CategoryGrid from '../components/CategoryGrid';

interface BrowseProps {
    searchQuery: string;
}

export default function Browse({ searchQuery }: BrowseProps) {
    return (
        <div className="min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="space-y-4 mb-12 align-center text-center">
                    <h1 className="text-5xl font-bold text-white mb-4">
                        Browse All <span className="bg-gradient-to-r from-white to-[#4ECDC4]  bg-clip-text text-transparent">Categories</span>
                    </h1>
                    <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
                        Discover our complete collection of rental items across all categories
                    </p>
                </div>
                <CategoryGrid searchQuery={searchQuery} />
            </div>
        </div>
    );
}
