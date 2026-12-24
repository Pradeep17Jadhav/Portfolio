import { SparkleIcon } from './Icons';
import './Marquee.css';

export default function Marquee({ items }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((group) => (
          <div className="marquee__group" key={group}>
            {items.map((item, index) => (
              <span className="marquee__item" key={`${group}-${index}`}>
                {item}
                <SparkleIcon size="13px" className="marquee__star" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
