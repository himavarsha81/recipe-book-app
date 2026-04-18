import { useState } from "react";

function StarRating({ recipeId, defaultRating = 0, reviews = 0, size = 20, readonly = false }) {
  const key = `rating_${recipeId}`;
  const userSaved = localStorage.getItem(key);
  const initialRating = userSaved ? Number(userSaved) : Math.round(defaultRating);

  const [rating, setRating] = useState(initialRating);
  const [hover, setHover] = useState(0);
  const [userRated, setUserRated] = useState(!!userSaved);

  const handleClick = (val) => {
    if (readonly) return;
    setRating(val);
    setUserRated(true);
    localStorage.setItem(key, val);
  };

  const display = hover || rating;

  const formatReviews = (n) => {
    if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
    return n;
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "4px", flexWrap: "wrap" }}>
      {/* Stars */}
      <div style={{ display: "flex", gap: "1px" }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            onClick={(e) => { e.stopPropagation(); handleClick(star); }}
            onMouseEnter={() => { if (!readonly) setHover(star); }}
            onMouseLeave={() => { if (!readonly) setHover(0); }}
            style={{
              fontSize: `${size}px`,
              cursor: readonly ? "default" : "pointer",
              color: star <= display ? "#f9a825" : "#ddd",
              transition: "transform 0.1s",
              transform: !readonly && hover === star ? "scale(1.25)" : "scale(1)",
              display: "inline-block",
              lineHeight: 1
            }}
          >
            ★
          </span>
        ))}
      </div>

      {/* Rating number */}
      <span style={{
        fontSize: size * 0.7 + "px", fontWeight: "800",
        color: "#f9a825", marginLeft: "2px"
      }}>
        {defaultRating.toFixed(1)}
      </span>

      {/* Review count */}
      {reviews > 0 && (
        <span style={{
          fontSize: size * 0.6 + "px", color: "#888", fontWeight: "500"
        }}>
          ({formatReviews(reviews)} reviews)
        </span>
      )}

      {/* User rated badge */}
      {userRated && !readonly && (
        <span style={{
          fontSize: "10px", background: "#e8f5e9", color: "#2e7d32",
          borderRadius: "10px", padding: "2px 7px", fontWeight: "700", marginLeft: "2px"
        }}>
          Your rating
        </span>
      )}
    </div>
  );
}

export default StarRating;
