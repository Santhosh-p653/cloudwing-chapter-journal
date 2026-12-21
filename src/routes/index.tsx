import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Cloud,
  Headphones,
  MoonStar,
  Printer,
  Sparkles,
  Sun,
} from "lucide-react";
import b2Photo from "@/assets/b2-spirit.jpg";
import abdPinkPhoto from "@/assets/abd-pink-2015.jpg";

const bumblebeePassage = `The math says the wings are too small. Physics says the weight is too great. Every calculation insists it will never leave the launchpad. Yet, blind to the impossible, the bumblebee ignites—and claims the heavens anyway.

I am born with wings. So, I am not meant for crawling, I have wings, I will fly.`;

const motherVerse = `தன் வேர்களில் நீரைச் சேமித்து,
கிளைகளுக்கு நிழலும் கனியும் தரும் மரத்தைப் போல—
தனக்கென எதுவும் சேர்க்காமல் எனக்காகவே வாழும் வரம் நீ அம்மா!`;

const helicopterPoem = `His bare feet grip the dry, unyielding earth,
A rugged land where nothing comes with ease.
He shields his eyes against the blinding glare,
And reads the shifting patterns of the breeze.

Above the ridge, a sudden thunder wakes,
The rotor blades beat back the heavy air.
It does not glide on luck or gentle winds;
It fights the gravity that holds it there.

He watches how it tilts to meet the gust,
How every angle serves a calculated plan.
It hovers steady in the roaring storm,
The quiet triumph of a thinking man.

The dust kicks up and stings against his face,
He stands his ground and does not turn away.
For now he knows the secret of the sky:
With grit and tactics, weight can find a way.`;

const passingGlance = `A stranger, once—
or so I thought.
Until your storm-dark eyes
paused on mine for a second too long,
and something I never offered
was quietly taken.

No words,
just a fleeting glance—
soft as a breeze through your hair,
yet sharp enough
to set my heart racing, burning.

I couldn't tell—
did you cast the spell,
or did I lose myself
willingly in you?

By the time I understood,
you were already gone—
not vanished,
just never really mine.

Maybe you were only an illusion.
And yet...
the love you left behind—
it still feels stolen.

ZEN`;

const bharathiyarVerse = `தேடிச் சோறு நிதந்தின்று — பல
சின்னஞ் சிறுகதைகள் பேசி — மனம்
வாடித் துன்பமிக உழன்று — பிறர்
வாடப் பலசெயல்கள் செய்து — நரை
கூடிக் கிழப்பருவ மெய்தி — கொடுங்
கூற்றுக் கிரையெனப்பின் மாயும் — பல
வேடிக்கை மனிதரைப் போலே — நான்
வீழ்வே னென்று நினைத்தாயோ?`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BEYOND THE HORIZON — A personal journal" },
      {
        name: "description",
        content:
          "A three-chapter personal journal about the sky, the beauty of the unpredictable, and the memories kept between the lines.",
      },
      { property: "og:title", content: "BEYOND THE HORIZON — A personal journal" },
      {
        property: "og:description",
        content:
          "A three-chapter personal journal about the sky, the beauty of the unpredictable, and the memories kept between the lines.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="journal-shell" id="top">
      <header className="site-header screen-only">
        <a className="site-wordmark" href="#top">
          <span>BEYOND</span>
          <span>THE HORIZON</span>
        </a>
        <nav className="chapter-nav" aria-label="Journal chapters">
          <a href="#page-01"><span>01</span> Sky</a>
          <a href="#page-02"><span>02</span> Play</a>
          <a href="#page-03"><span>03</span> Between</a>
        </nav>
        <button
          className="print-button"
          type="button"
          onClick={() => window.print()}
        >
          <Printer aria-hidden="true" size={15} strokeWidth={1.7} />
          <span>Print / save PDF</span>
        </button>
      </header>

      <main className="journal-stack" aria-label="Beyond the Horizon journal">
        <article className="journal-page page-flight" id="page-01" aria-labelledby="flight-title">
          <div className="page-running-head">
            <span>BEYOND THE HORIZON</span>
            <span>PERSONAL JOURNAL · THREE CHAPTERS</span>
            <span>01 / 03</span>
          </div>

          <div className="flight-heading">
            <div>
              <p className="eyebrow eyebrow-light">CHAPTER ONE · AVIATION LOG</p>
              <h1 id="flight-title">Born with <em>wings.</em></h1>
              <p className="flight-deck">
                An admiration for the sky. A philosophy of never accepting limitations.
              </p>
            </div>
            <div className="flight-stamp" aria-label="Aircraft watch">
              <span>LOOK UP</span>
              <span className="stamp-rule" />
              <span>ALTITUDE OF IMAGINATION</span>
            </div>
          </div>

          <figure className="flight-visual">
            <img
              src={b2Photo}
              alt="A B-2 Spirit flying above bright white clouds under a deep blue sky"
              fetchPriority="high"
            />
            <div className="flight-image-shade" aria-hidden="true" />
            <div className="photo-overline">THE VIEW HE KEEPS LOOKING FOR</div>
            <figcaption>
              <span>Northrop Grumman B-2 Spirit · over the Pacific Ocean</span>
              <a
                href="https://commons.wikimedia.org/wiki/File:B2_spirit.jpg"
                target="_blank"
                rel="noreferrer"
              >
                U.S. Air Force photo · Tech. Sgt. Cecilio Ricardo · public domain
              </a>
            </figcaption>
          </figure>

          <div className="flight-lower">
            <section className="aviation-notes" aria-label="A fascination with flight">
              <p className="eyebrow eyebrow-light">A SMALL RITUAL</p>
              <p className="aviation-intro">
                Whenever an aircraft crosses the sky, his eyes follow. Fighter or
                transport, cargo plane or helicopter—each one invites a closer look.
              </p>
              <p className="aviation-detail">
                The fascination is bigger than the machine: sunlight, altitude, open
                air, and the quiet freedom of being above the clouds. He has not flown
                yet. The wondering has already begun.
              </p>
              <div className="aircraft-index">
                <span>IN THE SKY LOG</span>
                <p>B-2 Spirit <i>·</i> MiG-21 <i>·</i> F-16 Fighting Falcon <i>·</i> F-47</p>
              </div>
            </section>

            <blockquote className="bee-quote">
              <div className="bee-quote-head">
                <div className="bee-sketch" aria-hidden="true">
                  <span className="bee-wing bee-wing-one" />
                  <span className="bee-wing bee-wing-two" />
                  <span className="bee-body" />
                  <span className="bee-trail" />
                </div>
                <p className="eyebrow">THE BUMBLEBEE PHILOSOPHY</p>
              </div>
              <p className="bee-passage">{bumblebeePassage}</p>
            </blockquote>
          </div>

          <footer className="page-closing flight-closing">
            <span className="closing-mark" aria-hidden="true">↗</span>
            <p>I haven't touched the sky yet. But I have never stopped looking towards it.</p>
            <a href="#page-02" aria-label="Continue to chapter two"><ArrowDown aria-hidden="true" size={17} /></a>
          </footer>
        </article>

        <article className="journal-page page-games" id="page-02" aria-labelledby="games-title">
          <div className="page-running-head page-running-head-dark">
            <span>BEYOND THE HORIZON</span>
            <span>THE BEAUTY OF THE UNPREDICTABLE</span>
            <span>02 / 03</span>
          </div>

          <header className="games-heading">
            <p className="eyebrow eyebrow-dark">CHAPTER TWO · TWO KINDS OF COURAGE</p>
            <h2 id="games-title">The beauty of the <em>unpredictable.</em></h2>
            <p>
              The quiet intensity of a chessboard. The held breath before the next ball.
              Two worlds, one restless mind.
            </p>
          </header>

          <div className="games-worlds">
            <section className="game-card chess-card" aria-labelledby="chess-title">
              <div className="chess-art" aria-hidden="true">
                <div className="chess-board" />
                <span className="chess-piece">♞</span>
                <span className="chess-coordinate">E / 5</span>
                <span className="chess-line" />
              </div>
              <div className="game-copy">
                <p className="eyebrow eyebrow-olive">01 · THE BOARD</p>
                <h3 id="chess-title">Thinking in chaos.</h3>
                <p className="game-description">
                  Mikhail Tal’s daring spirit, with admiration for Magnus Carlsen,
                  Bobby Fischer, and Gukesh. Not a tutorial—an instinct for the
                  surprising move.
                </p>
                <blockquote className="game-quote">“I play with chaos, but I know what I'm doing.”</blockquote>
                <p className="game-principle">“If you can't win, then don't lose.”</p>
              </div>
            </section>

            <section className="game-card cricket-card" aria-labelledby="cricket-title">
              <figure className="stadium-art">
                <img
                  src={abdPinkPhoto}
                  alt="AB de Villiers celebrating in his 2015 South Africa Pink ODI jersey on a packed cricket ground"
                />
                <div className="stadium-image-shade" aria-hidden="true" />
                <figcaption className="stadium-caption">ONE MOMENT CAN CHANGE EVERYTHING</figcaption>
              </figure>
              <div className="game-copy">
                <p className="eyebrow eyebrow-amber">02 · UNDER LIGHTS</p>
                <h3 id="cricket-title">One percent is enough.</h3>
                <p className="game-description">
                  Virat Kohli’s belief in the chance that remains. AB de Villiers,
                  admired for the fearless possibility he brings to the game.
                </p>
                <blockquote className="game-quote">“One percent chance is enough.”</blockquote>
                <p className="game-principle">Resilience is a way of staying in the moment.</p>
              </div>
            </section>
          </div>

          <section className="mindset-strip" aria-label="The mindset behind the games">
            <div className="mindset-heading">
              <Sparkles aria-hidden="true" size={18} strokeWidth={1.4} />
              <span>THE MINDSET</span>
            </div>
            <p className="mindset-quote">“Accept what you have. Keep your eyes on what you want.”</p>
            <p className="mindset-note">
              Accept what happened. Make the best of what is available. Not everything
              follows expectation; keep focusing on what you actually want.
            </p>
          </section>

          <footer className="page-closing games-closing">
            <span>KNOW WHEN TO ATTACK. WHEN TO DEFEND. KEEP MOVING.</span>
            <a href="#page-03" aria-label="Continue to chapter three"><ArrowDown aria-hidden="true" size={17} /></a>
          </footer>
        </article>

        <article className="journal-page page-between" id="page-03" aria-labelledby="between-title">
          <div className="page-running-head page-running-head-paper">
            <span>BEYOND THE HORIZON</span>
            <span>A NOTEBOOK OF SMALL THINGS</span>
            <span>03 / 03</span>
          </div>

          <header className="between-heading">
            <div>
              <p className="eyebrow eyebrow-paper">CHAPTER THREE · POETRY, PEOPLE, MEMORY</p>
              <h2 id="between-title">Between the <em>lines.</em></h2>
            </div>
            <p className="between-deck">A life is also made of what we quietly keep.</p>
          </header>

          <div className="between-grid">
            <div className="poem-column">
              <section className="poem-sheet" aria-labelledby="poem-title">
                <div className="poem-meta">
                  <span>FROM THE NOTEBOOK</span>
                  <span>01 · A POEM</span>
                </div>
                <h3 id="poem-title">A Passing Glance</h3>
                <p className="poem-text">{passingGlance}</p>
              </section>

              <section className="poem-sheet" aria-label="Second poem from the notebook">
                <div className="poem-meta">
                  <span>FROM THE NOTEBOOK</span>
                  <span>02 · A POEM</span>
                </div>
                <p className="poem-text">{helicopterPoem}</p>
                <div className="poem-signoff" aria-hidden="true">a page kept close</div>
              </section>
            </div>

            <div className="memory-column">
              <section className="bharathiyar-card" aria-labelledby="bharathiyar-title">
                <div className="section-label">
                  <BookOpen aria-hidden="true" size={15} strokeWidth={1.5} />
                  <span>KEPT SINCE SCHOOL</span>
                </div>
                <h3 id="bharathiyar-title">A first-page inscription.</h3>
                <p className="bharathiyar-context">
                  Bharathiyar’s verse, carried from school days and written on the first
                  page of his books.
                </p>
                <p className="tamil-verse" lang="ta">{bharathiyarVerse}</p>
                <p className="tamil-last-line" lang="ta">வீழ்வே னென்று நினைத்தாயோ?</p>
              </section>

              <section className="mother-card" aria-label="Third poem from the notebook">
                <div className="poem-meta">
                  <span>FROM THE NOTEBOOK</span>
                  <span>03 · A POEM</span>
                </div>
                <blockquote className="mother-verse" lang="ta">{motherVerse}</blockquote>
              </section>

              <section className="everyday-card" aria-label="The everyday world">
                <div className="section-label"><span>THE EVERYDAY WORLD</span><span>SMALL CONSTELLATIONS</span></div>
                <div className="weather-row">
                  <span><Sun aria-hidden="true" size={13} /> FIRST LIGHT</span>
                  <span><Cloud aria-hidden="true" size={13} /> RAIN</span>
                  <span><MoonStar aria-hidden="true" size={13} /> STARS</span>
                </div>
                <p className="everyday-copy">
                  Quiet before everyone wakes. Sunsets, rainy afternoons, and looking up
                  at night. On the road: peppy, emotional, love-oriented, or beat-led
                  songs—chosen by mood, not a fixed artist.
                </p>
                <p className="everyday-copy">
                  <strong>On the shelf:</strong> <i>Atomic Habits</i>, <i>Rich Dad Poor Dad</i>,
                  <i> The Boy in the Striped Pyjamas</i>, <i>Wings of Fire</i>, and
                  <i> The Psychology of Money</i>. No fixed favourite author.
                </p>
                <p className="everyday-copy">
                  <strong>After hours:</strong> Saturday-night movies, often solo; Harry
                  Potter, not usually Marvel or DC. Childhood favourites: Ben 10 and
                  Shin Chan. Naruto holds a place for Rin and Obito; their image is on
                  his laptop wallpaper. He notices a voice connection between Ben 10,
                  Shin Chan, and Obito.
                </p>
                <div className="small-truths">
                  <Headphones aria-hidden="true" size={14} />
                  <span>Well-dressed · easy with strangers · quiet at first, animated when comfortable · at home in solitude and company · sleep schedule changes · Indian-style food</span>
                </div>
              </section>
            </div>
          </div>

          <footer className="page-closing between-closing">
            <span>AN EYE ON THE HORIZON. A MIND THAT LIKES THE UNPREDICTABLE.</span>
            <span>A HEART THAT KEEPS MEMORIES BETWEEN THE LINES.</span>
            <a href="#top" aria-label="Return to the first chapter"><ArrowRight aria-hidden="true" size={16} /></a>
          </footer>
        </article>
      </main>

      <footer className="site-footer screen-only">
        <span>BEYOND THE HORIZON</span>
        <span>A PERSONAL JOURNAL · THREE CHAPTERS</span>
        <a href="#top">Back to the beginning <ArrowRight aria-hidden="true" size={13} /></a>
      </footer>
    </div>
  );
}
