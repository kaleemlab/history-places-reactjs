import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setPlaces, toggleVisited } from "../store/placesSlice";

const PlacesList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { places, visitedPlaces, loading } = useSelector(
    (state) => state.places
  );

  useEffect(() => {
    const historicalPlaces = [
      {
        id: 1,
        name: "Taj Mahal",
        description:
          "An ivory-white marble mausoleum on the right bank of the river Yamuna in Agra, India.",
        image:
          "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=80",
        location: "Agra, India",
      },
      {
        id: 2,
        name: "Great Pyramids of Giza",
        description:
          "Ancient Egyptian pyramids built as tombs for the pharaohs and their consorts.",
        image:
          "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1000&q=80",
        location: "Giza, Egypt",
      },
      {
        id: 3,
        name: "Machu Picchu",
        description:
          "15th-century Inca citadel located in southern Peru at 7,970 feet elevation.",
        image:
          "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1000&q=80",
        location: "Cusco Region, Peru",
      },
      {
        id: 4,
        name: "Colosseum",
        description:
          "Ancient amphitheater built in the first century AD, iconic symbol of Imperial Rome.",
        image:
          "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1000&q=80",
        location: "Rome, Italy",
      },
      {
        id: 5,
        name: "Petra",
        description:
          "Ancient city carved into rose-colored rock face, famous for its rock-cut architecture.",
        image:
          "https://images.unsplash.com/photo-1579606032821-4e6161c81bd3?auto=format&fit=crop&w=1000&q=80",
        location: "Ma'an Governorate, Jordan",
      },
      {
        id: 6,
        name: "Angkor Wat",
        description:
          "Massive temple complex and largest religious monument in the world.",
        image:
          "https://images.unsplash.com/photo-1508159423427-2f3485e5df72?auto=format&fit=crop&w=1000&q=80",
        location: "Siem Reap, Cambodia",
      },
      {
        id: 7,
        name: "Great Wall of China",
        description:
          "Series of fortification systems built across the historical northern borders of ancient Chinese states.",
        image:
          "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1000&q=80",
        location: "China",
      },
      {
        id: 8,
        name: "Stonehenge",
        description:
          "Prehistoric monument consisting of a ring of standing stones, each around 13 feet high.",
        image:
          "https://images.unsplash.com/photo-1559562351-61e5b314bfbd?auto=format&fit=crop&w=1000&q=80",
        location: "Wiltshire, England",
      },
      {
        id: 9,
        name: "Acropolis of Athens",
        description:
          "Ancient citadel located on a limestone hilltop, containing several ancient Greek buildings.",
        image:
          "https://images.unsplash.com/photo-1555993539-1732b0258235?auto=format&fit=crop&w=1000&q=80",
        location: "Athens, Greece",
      },
      {
        id: 10,
        name: "Christ the Redeemer",
        description:
          "Art Deco statue of Jesus Christ, one of the New Seven Wonders of the World.",
        image:
          "https://images.unsplash.com/photo-1593995863951-57c27e518295?auto=format&fit=crop&w=1000&q=80",
        location: "Rio de Janeiro, Brazil",
      },
    ];

    dispatch(setPlaces(historicalPlaces));
  }, [dispatch]);

  const handleImageError = (e) => {
    e.target.src =
      "https://images.unsplash.com/photo-1593995863951-57c27e518295?auto=format&fit=crop&w=1000&q=80";
    e.target.alt = "Placeholder image for historical place";
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="places-list">
      <button
        onClick={() => {
          const randomPlace = places[Math.floor(Math.random() * places.length)];
          if (randomPlace) navigate(`/place/${randomPlace.id}`);
        }}
      >
        Suggest Random Place
      </button>
      {places.map((place) => (
        <div key={place.id} className="place-card">
          <img
            src={place.image}
            alt={place.name}
            onError={handleImageError}
            className="place-image"
          />
          <div className="place-info">
            <h3>{place.name}</h3>
            <p>{place.description}</p>
            <button
              onClick={() => dispatch(toggleVisited(place.id))}
              className={visitedPlaces.includes(place.id) ? "visited" : ""}
            >
              {visitedPlaces.includes(place.id) ? "Visited" : "Mark as Visited"}
            </button>
            <button onClick={() => navigate(`/place/${place.id}`)}>
              View Details
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PlacesList;
