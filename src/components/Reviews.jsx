import * as m from "motion/react-m";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import Icon from "./Icon";
import { reviews } from "../content/reviews";
import { reviewsCopy } from "../content/copy";
import { reveal, STAGGER_MS } from "../utils/reveal";

// Entrance delays (ms): title, then the cards one after another; each card's
// stars fade in left to right as the card settles.
const REVEAL = { title: 0, firstReview: 80, starStart: 200, starStagger: 50 };
// one stable key per possible star; ratings are out of this many
const STAR_SLOTS = ["star-1", "star-2", "star-3", "star-4", "star-5"];

const MotionIcon = m.create(Icon);

const Stars = ({ rate }) =>
  STAR_SLOTS.slice(0, rate).map((slot, position) => (
    <MotionIcon
      key={slot}
      icon={faStar}
      {...reveal({
        rise: false,
        delay: REVEAL.starStart + position * REVEAL.starStagger,
      })}
    />
  ));

const Reviews = ({ ref }) => (
  <section className="reviews-section" ref={ref}>
    <div className="review-container">
      <m.h2 className="fancy" {...reveal({ delay: REVEAL.title })}>
        {reviewsCopy.titleStart}{" "}
        <span className="accent">{reviewsCopy.titleHighlight}</span>
      </m.h2>
      <div className="reviews">
        {reviews.map((review, index) => (
          <m.div
            className="review"
            key={review.title}
            {...reveal({ delay: REVEAL.firstReview + index * STAGGER_MS })}
          >
            <div
              className="stars"
              aria-label={reviewsCopy.ratingLabel(
                review.rate,
                STAR_SLOTS.length,
              )}
            >
              <Stars rate={review.rate} />
            </div>
            <h3>{review.title}</h3>
            <p>"{review.review}"</p>
          </m.div>
        ))}
      </div>
    </div>
  </section>
);

export default Reviews;
