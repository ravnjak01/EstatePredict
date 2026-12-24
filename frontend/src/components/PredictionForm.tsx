import { useEffect, useState } from "react";
import { getLocations } from "../services/locationService";
import { getPropertyTypes } from "../services/propertyTypeService";
import type { PropertyType } from "../models/propertyType";
import type { Location } from "../models/location";
import "./PredictionForm.css";

import type { PredictionRequest, PredictionResponse } from "../models/prediction";
import { predictPrice } from "../services/predictionService";

const PredictionForm = () => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [propertyTypes, setPropertyTypes] = useState<PropertyType[]>([]);

  const [formData, setFormData] = useState({
    area: "",
    numberOfRooms: "",
    yearBuilt: "2000",
    hasParking: false,
    hasLift: false,
    condition: "",
    locationId: 0,
    propertyTypeId: 0,
  });

  const [prediction, setPrediction] =
    useState<PredictionResponse | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [locationsData, propertyTypesData] = await Promise.all([
        getLocations(),
        getPropertyTypes(),
      ]);

      setLocations(locationsData);
      setPropertyTypes(propertyTypesData);
    } catch {
      setError("Failed to load locations and property types.");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : name === "locationId" || name === "propertyTypeId"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formData);
    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      const request: PredictionRequest = {
        ...formData,
        area: Number(formData.area),
        numberOfRooms: Number(formData.numberOfRooms),
        yearBuilt: Number(formData.yearBuilt),
      };
      const result = await predictPrice(request);

      setPrediction(result);
    } catch {
      setError("Prediction failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="prediction-container">
      <div className="prediction-header">
        <span className="prediction-kicker">Property valuation</span>
        <h1 className="prediction-title">Estimate property price</h1>
        <p>Enter the property details below for an instant market estimate.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="area">Area</label>
            <div className="input-with-unit">
           <input
            id="area"
            type="number"
            className="number-input"
            name="area"
            value={formData.area}
            onChange={handleChange}
            min="1"
            step="any"
            placeholder="e.g. 85"
            required
          />
            <span>m²</span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="numberOfRooms">Number of rooms</label>
           <input
            id="numberOfRooms"
            type="number"
            className="number-input"
            name="numberOfRooms"
            value={formData.numberOfRooms}
            onChange={handleChange}
            min="1"
            step="0.5"
            placeholder="e.g. 3"
            required
          />
          </div>

          <div className="form-group">
            <label htmlFor="yearBuilt">Year built</label>
              <input
                id="yearBuilt"
                type="number"
                name="yearBuilt"
                value={formData.yearBuilt}
                onChange={handleChange}
                min="1800"
                max={new Date().getFullYear()}
                placeholder="e.g. 2005"
                required
              />
          </div>

          <div className="form-group">
            <label htmlFor="condition">Condition</label>
            <select
              id="condition"
              name="condition"
              value={formData.condition}
              onChange={handleChange}
              required
            >
             <option value="">Select condition</option>
            <option value="New Construction">New Construction</option>
            <option value="Needs Renovation">Needs Renovation</option>
            <option value="Renovated">Renovated</option>
            <option value="Good Condition">Good Condition</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="locationId">Location</label>
            <select
              id="locationId"
              name="locationId"
              value={formData.locationId}
              onChange={handleChange}
              required
            >
              <option value={0}>Select location </option>
              {locations.map((location) => (
                <option key={location.id} value={location.id}>
                  {location.city} - {location.municipality}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="propertyTypeId">Property type</label>
            <select
              id="propertyTypeId"
              name="propertyTypeId"
              value={formData.propertyTypeId}
              onChange={handleChange}
              required
            >
              <option value={0}>Select property type</option>
              {propertyTypes.map((propertyType) => (
                <option key={propertyType.id} value={propertyType.id}>
                  {propertyType.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="hasParking"
              checked={formData.hasParking}
              onChange={handleChange}
            />
            Has parking
          </label>

          <label className="checkbox-label">
            <input
              type="checkbox"
              name="hasLift"
              checked={formData.hasLift}
              onChange={handleChange}
            />
            Has lift
          </label>
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? "Predicting..." : "Predict price"}
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {prediction && (
        <div className="result-card">
          <h2>Prediction result</h2>
          <p>
            Predicted price:{" "}
            <strong>
              {prediction.predictedPrice.toLocaleString()} €
            </strong>
          </p>
          <p>
            Price per m²:{" "}
            <strong>
              {prediction.predictedPricePerSquareMeter.toLocaleString()} €
            </strong>
          </p>
        </div>
      )}
    </div>
  );
};

export default PredictionForm;