import { Location } from "@/types/location.types";

interface CurrentLocationCardProps {
  location: Location | null;
  sampleCount: number;
}

const CurrentLocationCard = ({
  location,
  sampleCount,
}: CurrentLocationCardProps) => {
  return (
    <>
      {location && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Current Location
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Latitude</p>
              <p className="font-mono text-lg">
                {location.latitude.toFixed(6)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Longitude</p>
              <p className="font-mono text-lg">
                {location.longitude.toFixed(6)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Accuracy</p>
              <p className="font-mono text-lg">
                {location.accuracy.toFixed(2)} m
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Samples Collected</p>
              <p className="font-mono text-lg">{sampleCount}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CurrentLocationCard;
