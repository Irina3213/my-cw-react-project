import type { Cat } from "../../types/cat";
import css from "../../components/Catinfo/CatInfo.module.css";

interface CatInfoProps {
  //   title: string;
  //   image: string;
  //   age: number;
  //   available: boolean;
  cat: Cat;
}
function CatInfo({ cat: { name, image, age, available } }: CatInfoProps) {
  return (
    <div className={css.card}>
      <img src={image} alt="cat.name" width={320} />
      <h3>{name}</h3>
      <p>
        Age: <strong>{age}</strong>
      </p>
      <p>
        Available: <strong>{available ? "Yes" : "No"}</strong>
      </p>
    </div>
  );
}

export default CatInfo;
