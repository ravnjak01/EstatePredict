import { useEffect, useState } from "react";
import { getLocations } from "../services/locationService";
import { getPropertyTypes } from "../services/propertyTypeService";
import type { PropertyType } from "../models/propertyType";
import type { Location } from "../models/location";
import "./PredictionForm.css";

import type { PredictionRequest, PredictionResponse } from "../models/prediction";
import { predictPrice } from "../services/predictionService";
import { useTranslation } from "../i18n";

const PredictionForm = () => {
  const { t, formatNumber } = useTranslation();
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
      setError(t("loadError"));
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
      setError(t("predictionError"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="prediction-container">
      <div className="prediction-header">
        <span className="prediction-kicker">{t("propertyValuation")}</span>
        <h1 className="prediction-title">{t("estimateTitle")}</h1>
        <p>{t("estimateIntro")}</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="area">{t("area")}</label>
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
            placeholder={t("areaPlaceholder")}
            required
          />
            <span>m²</span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="numberOfRooms">{t("rooms")}</label>
           <input
            id="numberOfRooms"
            type="number"
            className="number-input"
            name="numberOfRooms"
            value={formData.numberOfRooms}
            onChange={handleChange}
            min="1"
            step="0.5"
            placeholder={t("roomsPlaceholder")}
            required
          />
          </div>

          <div className="form-group">
            <label htmlFor="yearBuilt">{t("yearBuilt")}</label>
              <input
                id="yearBuilt"
                type="number"
                name="yearBuilt"
                value={formData.yearBuilt}
                onChange={handleChange}
                min="1800"
                max={new Date().getFullYear()}
                placeholder={t("yearPlaceholder")}
                required
              />
          </div>

          <div className="form-group">
            <label htmlFor="condition">{t("condition")}</label>
            <select
              id="condition"
              name="condition"
              value={formData.condition}
              onChange={handleChange}
              required
            >
             <option value="">{t("selectCondition")}</option>
            <option value="New Construction">{t("newConstruction")}</option>
            <option value="Needs Renovation">{t("needsRenovation")}</option>
            <option value="Renovated">{t("renovated")}</option>
            <option value="Good Condition">{t("goodCondition")}</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="locationId">{t("location")}</label>
            <select
              id="locationId"
              name="locationId"
              value={formData.locationId}
              onChange={handleChange}
              required
            >
              <option value={0}>{t("selectLocation")}</option>
              {locations.map((location) => (
                <option key={location.id} value={location.id}>
                  {location.city} - {location.municipality}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="propertyTypeId">{t("propertyType")}</label>
            <select
              id="propertyTypeId"
              name="propertyTypeId"
              value={formData.propertyTypeId}
              onChange={handleChange}
              required
            >
              <option value={0}>{t("selectPropertyType")}</option>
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
            {t("hasParking")}
          </label>

          <label className="checkbox-label">
            <input
              type="checkbox"
              name="hasLift"
              checked={formData.hasLift}
              onChange={handleChange}
            />
            {t("hasLift")}
          </label>
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? t("predicting") : t("predictPrice")}
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {prediction && (
        <div className="result-card">
          <h2>{t("predictionResult")}</h2>
          <p>
            {t("predictedPrice")}{" "}
            <strong>
              {formatNumber(prediction.predictedPrice)} €
            </strong>
          </p>
          <p>
            {t("pricePerMeter")}{" "}
            <strong>
              {formatNumber(prediction.predictedPricePerSquareMeter)} €
            </strong>
          </p>
        </div>
      )}
    </div>
  );
};

export default PredictionForm;