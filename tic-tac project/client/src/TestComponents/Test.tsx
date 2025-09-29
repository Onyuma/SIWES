import { useState } from "react";
import "bootstrap/dist/css/bootstrap.css";
const sculptureList = [
  {
    id: 0,
    name: "Homenaje a la Neurocirugía",
    artist: "Marta Colvin Andrade",
    description:
      "Although Colvin is predominantly known for abstract themes that allude to pre-Hispanic symbols, this gigantic sculpture, an homage to neurosurgery, is one of her most recognizable public art pieces.",
    url: "https://i.imgur.com/Mx7dA2Y.jpg",
    alt: "A bronze statue of two crossed hands delicately holding a human brain in their fingertips.",
    showAritist: false,
  },
  {
    id: 1,
    name: "Floralis Genérica",
    artist: "Eduardo Catalano",
    description:
      "This enormous (75 ft. or 23m) silver flower is located in Buenos Aires. It is designed to move, closing its petals in the evening or when strong winds blow and opening them in the morning.",
    url: "https://i.imgur.com/ZF6s192m.jpg",
    alt: "A gigantic metallic flower sculpture with reflective mirror-like petals and strong stamens.",
    showAritist: true,
  },
  {
    id: 2,
    name: "Eternal Presence",
    artist: "John Woodrow Wilson",
    description:
      'Wilson was known for his preoccupation with equality, social justice, as well as the essential and spiritual qualities of humankind. This massive (7ft. or 2,13m) bronze represents what he described as "a symbolic Black presence infused with a sense of universal humanity."',
    url: "https://i.imgur.com/aTtVpES.jpg",
    alt: "The sculpture depicting a human head seems ever-present and solemn. It radiates calm and serenity.",
    showAritist: true,
  },
  {
    id: 3,
    name: "Moai",
    artist: "Unknown Artist",
    description:
      "Located on the Easter Island, there are 1,000 moai, or extant monumental statues, created by the early Rapa Nui people, which some believe represented deified ancestors.",
    url: "https://i.imgur.com/RCwLEoQm.jpg",
    alt: "Three monumental stone busts with the heads that are disproportionately large with somber faces.",
    showAritist: true,
  },
  {
    id: 4,
    name: "Blue Nana",
    artist: "Niki de Saint Phalle",
    description:
      "The Nanas are triumphant creatures, symbols of femininity and maternity. Initially, Saint Phalle used fabric and found objects for the Nanas, and later on introduced polyester to achieve a more vibrant effect.",
    url: "https://i.imgur.com/Sd1AgUOm.jpg",
    alt: "A large mosaic sculpture of a whimsical dancing female figure in a colorful costume emanating joy.",
    showAritist: true,
  },
  {
    id: 5,
    name: "Ultimate Form",
    artist: "Barbara Hepworth",
    description:
      "This abstract bronze sculpture is a part of The Family of Man series located at Yorkshire Sculpture Park. Hepworth chose not to create literal representations of the world but developed abstract forms inspired by people and landscapes.",
    url: "https://i.imgur.com/2heNQDcm.jpg",
    alt: "A tall sculpture made of three elements stacked on each other reminding of a human figure.",
    showAritist: true,
  },
  {
    id: 6,
    name: "Cavaliere",
    artist: "Lamidi Olonade Fakeye",
    description:
      "Descended from four generations of woodcarvers, Fakeye's work blended traditional and contemporary Yoruba themes.",
    url: "https://i.imgur.com/wIdGuZwm.png",
    alt: "An intricate wood sculpture of a warrior with a focused face on a horse adorned with patterns.",
    showAritist: true,
  },
  {
    id: 7,
    name: "Big Bellies",
    artist: "Alina Szapocznikow",
    description:
      "Szapocznikow is known for her sculptures of the fragmented body as a metaphor for the fragility and impermanence of youth and beauty. This sculpture depicts two very realistic large bellies stacked on top of each other, each around five feet (1,5m) tall.",
    url: "https://i.imgur.com/AlHTAdDm.jpg",
    alt: "The sculpture reminds a cascade of folds, quite different from bellies in classical sculptures.",
    showAritist: true,
  },
  {
    id: 8,
    name: "Terracotta Army",
    artist: "Unknown Artist",
    description:
      "The Terracotta Army is a collection of terracotta sculptures depicting the armies of Qin Shi Huang, the first Emperor of China. The army consisted of more than 8,000 soldiers, 130 chariots with 520 horses, and 150 cavalry horses.",
    url: "https://i.imgur.com/HMFmH6m.jpg",
    alt: "12 terracotta sculptures of solemn warriors, each with a unique facial expression and armor.",
    showAritist: true,
  },
  {
    id: 9,
    name: "Lunar Landscape",
    artist: "Louise Nevelson",
    description:
      "Nevelson was known for scavenging objects from New York City debris, which she would later assemble into monumental constructions. In this one, she used disparate parts like a bedpost, juggling pin, and seat fragment, nailing and gluing them into boxes that reflect the influence of Cubism’s geometric abstraction of space and form.",
    url: "https://i.imgur.com/rN7hY6om.jpg",
    alt: "A black matte sculpture where the individual elements are initially indistinguishable.",
    showAritist: true,
  },
  {
    id: 10,
    name: "Aureole",
    artist: "Ranjani Shettar",
    description:
      'Shettar merges the traditional and the modern, the natural and the industrial. Her art focuses on the relationship between man and nature. Her work was described as compelling both abstractly and figuratively, gravity defying, and a "fine synthesis of unlikely materials."',
    url: "https://i.imgur.com/okTpbHhm.jpg",
    alt: "A pale wire-like sculpture mounted on concrete wall and descending on the floor. It appears light.",
    showAritist: true,
  },
  {
    id: 11,
    name: "Hippos",
    artist: "Taipei Zoo",
    description:
      "The Taipei Zoo commissioned a Hippo Square featuring submerged hippos at play.",
    url: "https://i.imgur.com/6o5Vuyu.jpg",
    alt: "A group of bronze hippo sculptures emerging from the sett sidewalk as if they were swimming.",
    showAritist: true,
  },
];

interface CardProps {
  item: {
    id: number;
    name: string;
    artist: string;
    description: string;
    url: string;
    alt: string;
    showAritist: boolean;
  };
}
function Card({ item }: CardProps) {
  return (
    <div className="card mb-3" style={{ maxWidth: "540px" }}>
      <div className="row g-0">
        <div className="col-md-4">
          <img
            src={item.url}
            className="img-fluid rounded-start"
            alt={item.alt}
          />
        </div>
        <div className="col-md-8">
          <div className="card-body">
            <h5 className="card-title">{item.name}</h5>
            <p className="card-text">{item.description}</p>
            <p className="card-text">
              <small className="text-body-secondary">
                {item.showAritist && item.artist}{" "}
              </small>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface BtnProps {
  index: number;
  onBwdClick(): void;
  onFwdClick(): void;
  bwdDisabled: boolean;
  fwdDisabled: boolean;
  showAuthor(id: number): void;
  totalArticle: number;
  onGoto(value: number): void;
}
function Buttons({
  index,
  bwdDisabled,
  fwdDisabled,
  onBwdClick,
  onFwdClick,
  showAuthor,
  totalArticle,
  onGoto,
}: BtnProps) {
  return (
    <div
      className="btn-group"
      role="group"
      aria-label="Basic checkbox toggle button group"
    >
      <input
        type="button"
        className="btn-check"
        id="btncheck1"
        disabled={bwdDisabled}
        onClick={onBwdClick}
      />
      <label className="btn btn-outline-primary" htmlFor="btncheck1">
        Previous
      </label>

      <input
        type="button"
        className="btn-check"
        id="btncheck2"
        onClick={() => showAuthor(index)}
      />
      {bwdDisabled ? (
        <form
          action={(formData) => {
            const value = formData.get("goTo");
            onGoto(Number(value));
          }}
        >
          <input
            type="number"
            style={{ maxWidth: "60px" }}
            name="goTo"
            min={0}
            max={totalArticle}
          />
        </form>
      ) : (
        <label className="btn btn-outline-primary" htmlFor="btncheck2">
          {`${index + 1} of ${totalArticle}`}
        </label>
      )}
      <input
        type="button"
        className="btn-check"
        id="btncheck3"
        disabled={fwdDisabled}
        onClick={onFwdClick}
      />
      <label className="btn btn-outline-primary" htmlFor="btncheck3">
        Next
      </label>
    </div>
  );
}
export default function Test() {
  const [articles, setArticles] = useState(sculptureList);
  const [index, setIndex] = useState(4);
  const hasNext = index < articles.length - 1;
  const checkPrevious = index > 0;
  const [val, setVal] = useState({ first: "", second: false, third: "" });

  function handleBwdClick() {
    if (checkPrevious) {
      setIndex(index - 1);
    }
  }
  function handleShowAuthor(index: number) {
    const updatedArticles = articles.map((article) => {
      if (article.id == index) {
        return {
          ...article,
          showAritist: !article.showAritist,
        };
      }
      return article;
    });

    setArticles(updatedArticles);
  }

  function handleFwdClick() {
    if (hasNext) {
      setIndex(index + 1);
    }
  }

  function handleGoto(value: number) {
    setIndex(value);
  }
  return (
    <>
      <form>
        <input value={val.first} type="text" disabled={val.second} />
        <input
          value={val.third}
          type="text"
          disabled={!val.second}
          onChange={(e) => setVal({ ...val, third: e.currentTarget.value })}
        />
        <input
          type="checkbox"
          checked={val.second}
          onChange={() => setVal({ ...val, second: !val.second })}
        />
      </form>
      <div>
        {articles.map((item) => {
          return <Card item={item} />;
        })}
        <Buttons
          index={index}
          onBwdClick={handleBwdClick}
          onFwdClick={handleFwdClick}
          bwdDisabled={!checkPrevious}
          fwdDisabled={!hasNext}
          showAuthor={handleShowAuthor}
          totalArticle={articles.length}
          onGoto={handleGoto}
        />
      </div>
    </>
  );
}
