import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleVisited } from "../store/placesSlice";

const PlaceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const place = useSelector((state) =>
    state.places.places.find((p) => p.id === parseInt(id))
  );
  const visitedPlaces = useSelector((state) => state.places.visitedPlaces);

  if (!place) return <div className="not-found">Place not found</div>;

  return (
    <div className="place-details">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <div className="details-container">
        <img src={place.image} alt={place.name} className="details-image" />
        <div className="details-content">
          <h1>{place.name}</h1>
          <p className="location">{place.location}</p>
          <p className="year">Built in: {place.yearBuilt}</p>
          <p className="description">{place.description}</p>
          <button
            onClick={() => dispatch(toggleVisited(place.id))}
            className={`visit-btn ${
              visitedPlaces.includes(place.id) ? "visited" : ""
            }`}
          >
            {visitedPlaces.includes(place.id) ? "Visited ✓" : "Mark as Visited"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlaceDetails;
