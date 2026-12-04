import * as m from "motion/react-m";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import Icon from "./Icon";
import ratingImage from "../assets/images/rating.webp";
import { reviews } from "../content/reviews";
import { reviewsCopy } from "../content/copy";
import { bounceIn, fadeIn } from "../utils/reveal";

// Entrance order (ms): title, the review cards one after another, then the
// stars bounce in once the cards have appeared.
const REVEAL = {
  title: { delay: 500, duration: 800 },
  review: { duration: 1000 },
  reviewStagger: 90,
  star: { duration: 300 },
  starStart: 1300,
  starStagger: 100,
};
// one stable key per possible star; ratings are out of this many
const STAR_SLOTS = ["star-1", "star-2", "star-3", "star-4", "star-5"];

const MotionIcon = m.create(Icon);

const Stars = ({ rate }) =>
  STAR_SLOTS.slice(0, rate).map((slot, position) => (
    <MotionIcon
      key={slot}
      icon={faStar}
      {...bounceIn({
        ...REVEAL.star,
        delay: REVEAL.starStart + position * REVEAL.starStagger,
      })}
    />
  ));

const Reviews = ({ ref, isMobile }) => (
  <section className="reviews-section" ref={ref}>
    <img src={ratingImage} alt={reviewsCopy.imageAlt} />
    <div className="review-container">
      <m.h2 className="fancy" {...fadeIn(REVEAL.title)}>
        {reviewsCopy.title}
      </m.h2>
      <div className="reviews">
        {reviews.map((review, index) => (
          <m.div
            className="review"
            key={review.title}
            {...fadeIn({
              // cards stack on mobile, so they slide in from the side there
              from: isMobile ? "left" : "bottom",
              ...REVEAL.review,
              delay: (index + 1) * REVEAL.reviewStagger,
            })}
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
