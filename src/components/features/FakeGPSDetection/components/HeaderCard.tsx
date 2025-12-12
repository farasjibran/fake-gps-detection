import { LoaderCircle, MapPin } from "lucide-react";

interface HeaderCardProps {
  startDetection: () => void;
  isChecking: boolean;
  error: string | null;
  reset: () => void;
}

const HeaderCard = ({
  startDetection,
  isChecking,
  error,
  reset,
}: HeaderCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <MapPin className="w-8 h-8 text-indigo-600" />
        <h1 className="text-2xl font-bold text-gray-800">
          Fake GPS Detection System
        </h1>
      </div>

      <p className="text-gray-600 mb-6">
        This tool analyzes GPS data using multiple detection methods to identify
        potential location spoofing.
      </p>

      <div className="flex items-center gap-3">
        <button
          onClick={startDetection}
          disabled={isChecking}
          className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400 transition-colors hover:cursor-pointer"
        >
          {isChecking ? (
            <div className="flex items-center justify-center gap-2">
              <LoaderCircle className="animate-spin" size={16} />
              Analyzing Location...
            </div>
          ) : (
            "Start Detection"
          )}
        </button>
        <button
          className="w-fit bg-orange-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-orange-700 disabled:bg-gray-400 transition-colors hover:cursor-pointer"
          onClick={reset}
        >
          Reset
        </button>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  );
};

export default HeaderCard;
