import React, { useState, useEffect } from "react";

const ROWS = [
  {
    row: 1,
    words: [
      { word: "Vivacious", def: "Full of energy and high spirits; radiates life and enthusiasm naturally." },
      { word: "Reflective", def: "Inclined to think deeply and carefully before speaking or acting." },
      { word: "Composed", def: "Calm and self-possessed even in situations that unsettle others." },
      { word: "Bold", def: "Willing to step forward with confidence, undeterred by difficulty or risk." }
    ]
  },
  {
    row: 2,
    words: [
      { word: "Agreeable", def: "Easy to get along with; cooperative and willing to go along with others." },
      { word: "Playful", def: "Lighthearted and fun-loving; approaches life with humor and joy." },
      { word: "Determined", def: "Firmly committed to finishing what is started, regardless of obstacles." },
      { word: "Thorough", def: "Careful and complete; leaves nothing important unexamined or undone." }
    ]
  },
  {
    row: 3,
    words: [
      { word: "Assertive", def: "States needs and opinions clearly and confidently without being aggressive." },
      { word: "Patient", def: "Able to wait without frustration; tolerant of delays and imperfection." },
      { word: "Expressive", def: "Openly communicates feelings and thoughts through words, face, and gesture." },
      { word: "Principled", def: "Guided by a strong personal code of ethics and values." }
    ]
  },
  {
    row: 4,
    words: [
      { word: "Perceptive", def: "Notices details and nuances that others frequently overlook." },
      { word: "Charming", def: "Naturally likable; draws people in through warmth and personality." },
      { word: "Reliable", def: "Consistently dependable; follows through on what has been promised." },
      { word: "Decisive", def: "Able to make clear choices quickly without unnecessary hesitation." }
    ]
  },
  {
    row: 5,
    words: [
      { word: "Productive", def: "Consistently focused on accomplishment; driven to make progress." },
      { word: "Steady", def: "Even-tempered and stable; not easily thrown off balance emotionally." },
      { word: "Idealistic", def: "Holds a vision of what could be and is motivated to reach that standard." },
      { word: "Sociable", def: "Genuinely enjoys being with people and makes others feel welcome." }
    ]
  },
  {
    row: 6,
    words: [
      { word: "Spontaneous", def: "Prefers to act in the moment without extensive planning or restriction." },
      { word: "Supportive", def: "Consistently present to help, encourage, and assist those around them." },
      { word: "Resourceful", def: "Quickly finds practical solutions when facing challenges or obstacles." },
      { word: "Artistic", def: "Possesses a natural sensitivity to beauty and creative expression." }
    ]
  },
  {
    row: 7,
    words: [
      { word: "Detailed", def: "Attentive to specifics; values accuracy and careful attention to facts.", temp: "M" },
      { word: "Flexible", def: "Adapts easily to changes in plans or expectations.", temp: "P" },
      { word: "Entertaining", def: "Naturally engages and delights others.", temp: "S" },
      { word: "Focused", def: "Able to concentrate on goals without distraction.", temp: "C" }
    ]
  },
  {
    row: 8,
    words: [
      { word: "Peaceful", def: "Creates calm and avoids unnecessary conflict.", temp: "P" },
      { word: "Optimistic", def: "Naturally expects good outcomes.", temp: "S" },
      { word: "Conscientious", def: "Takes responsibility seriously and carefully.", temp: "M" },
      { word: "Tenacious", def: "Does not give up easily.", temp: "C" }
    ]
  },
  {
    row: 9,
    words: [
      { word: "Sensitive", def: "Deeply aware of others' feelings.", temp: "M" },
      { word: "Enthusiastic", def: "Brings energy and excitement.", temp: "S" },
      { word: "Diplomatic", def: "Handles conflict with care and tact.", temp: "P" },
      { word: "Independent", def: "Able to function without relying on others.", temp: "C" }
    ]
  },
  {
    row: 10,
    words: [
      { word: "Consistent", def: "Reliable and steady in behavior.", temp: "P" },
      { word: "Loyal", def: "Faithful and committed to people and values.", temp: "M" },
      { word: "Warm", def: "Friendly and emotionally open.", temp: "S" },
      { word: "Confident", def: "Self-assured in decisions and actions.", temp: "C" }
    ]
  },
  {
    row: 11,
    words: [
      { word: "Strategic", def: "Thinks ahead and plans effectively.", temp: "C" },
      { word: "Mediating", def: "Naturally helps resolve conflict.", temp: "P" },
      { word: "Curious", def: "Interested in learning and exploring.", temp: "S" },
      { word: "Philosophical", def: "Drawn to deep thinking and meaning.", temp: "M" }
    ]
  },
  {
    row: 12,
    words: [
      { word: "Empathetic", def: "Feels and understands others deeply.", temp: "M" },
      { word: "Humble", def: "Does not seek attention or recognition.", temp: "P" },
      { word: "Capable", def: "Skilled and effective in tasks.", temp: "C" },
      { word: "Generous", def: "Freely gives to others.", temp: "S" }
    ]
  },
  {
    row: 13,
    words: [
      { word: "Easygoing", def: "Relaxed and unhurried; rarely pressures others.", temp: "P" },
      { word: "Encouraging", def: "Builds others up with support and affirmation.", temp: "S" },
      { word: "Visionary", def: "Sees possibilities beyond the present.", temp: "C" },
      { word: "Introspective", def: "Reflects deeply on inner thoughts and feelings.", temp: "M" }
    ]
  },
  {
    row: 14,
    words: [
      { word: "Driven", def: "Highly motivated to achieve goals.", temp: "C" },
      { word: "Affectionate", def: "Freely expresses care and warmth.", temp: "S" },
      { word: "Contented", def: "Satisfied with present circumstances.", temp: "P" },
      { word: "Precise", def: "Careful and exact in work and thinking.", temp: "M" }
    ]
  },
  {
    row: 15,
    words: [
      { word: "Observant", def: "Notices details others miss.", temp: "P" },
      { word: "Orderly", def: "Keeps things structured and organized.", temp: "M" },
      { word: "Authoritative", def: "Naturally commands respect.", temp: "C" },
      { word: "Comedic", def: "Naturally humorous and entertaining.", temp: "S" }
    ]
  },
  {
    row: 16,
    words: [
      { word: "Thoughtful", def: "Considers others before acting.", temp: "M" },
      { word: "Lively", def: "Full of energy and movement.", temp: "S" },
      { word: "Tolerant", def: "Accepts differences in others.", temp: "P" },
      { word: "Pioneering", def: "Willing to try new approaches first.", temp: "C" }
    ]
  },
  {
    row: 17,
    words: [
      { word: "Talkative", def: "Speaks frequently and easily.", temp: "S" },
      { word: "Musical", def: "Deep appreciation or talent for music.", temp: "M" },
      { word: "Listener", def: "Pays close attention to others.", temp: "P" },
      { word: "Decisive", def: "Makes decisions quickly and clearly.", temp: "C" }
    ]
  },
  {
    row: 18,
    words: [
      { word: "Commanding", def: "Naturally takes leadership control.", temp: "C" },
      { word: "Unassuming", def: "Humble and not attention-seeking.", temp: "P" },
      { word: "Imaginative", def: "Creative and idea-driven.", temp: "S" },
      { word: "Scheduled", def: "Prefers structure and routine.", temp: "M" }
    ]
  },
  {
    row: 19,
    words: [
      { word: "Goal-oriented", def: "Focused on achieving specific outcomes.", temp: "C" },
      { word: "Pleasant", def: "Easy and enjoyable to be around.", temp: "P" },
      { word: "Perfectionist", def: "Strives for extremely high standards.", temp: "M" },
      { word: "Cheerful", def: "Naturally upbeat and positive.", temp: "S" }
    ]
  },
  {
    row: 20,
    words: [
      { word: "Faithful", def: "Consistently loyal and dependable.", temp: "M" },
      { word: "Magnetic", def: "Naturally draws people in.", temp: "S" },
      { word: "Balanced", def: "Maintains emotional stability.", temp: "P" },
      { word: "Courageous", def: "Acts boldly despite fear or risk.", temp: "C" }
    ]
  },
  {
    row: 21,
    words: [
      { word: "Bossy", def: "Tends to direct others excessively.", temp: "C" },
      { word: "Blank", def: "Shows little emotional expression.", temp: "P" },
      { word: "Loud", def: "Excessively expressive or vocal.", temp: "S" },
      { word: "Withdrawn", def: "Tends to pull away socially.", temp: "M" }
    ]
  },
  {
    row: 22,
    words: [
      { word: "Moody", def: "Emotions shift unpredictably.", temp: "M" },
      { word: "Unmotivated", def: "Lacks drive to act.", temp: "P" },
      { word: "Impatient", def: "Struggles with waiting.", temp: "C" },
      { word: "Forgetful", def: "Often misses details or commitments.", temp: "S" }
    ]
  },
  {
    row: 23,
    words: [
      { word: "Resentful", def: "Holds onto past hurt.", temp: "M" },
      { word: "Exaggerates", def: "Amplifies stories or emotions.", temp: "S" },
      { word: "Indecisive", def: "Struggles to make decisions.", temp: "P" },
      { word: "Argumentative", def: "Tends to challenge or dispute.", temp: "C" }
    ]
  },
  {
    row: 25,
    words: [
      { word: "Hesitant", def: "Slow to act or commit.", temp: "P" },
      { word: "Domineering", def: "Attempts to control situations or people.", temp: "C" },
      { word: "Interrupts", def: "Speaks before others finish.", temp: "S" },
      { word: "Insecure", def: "Doubts self-worth or ability.", temp: "M" }
    ]
  },
  {
    row: 26,
    words: [
      { word: "Unpopular", def: "May struggle to gain social approval.", temp: "M" },
      { word: "Uninvolved", def: "Stays detached or disengaged.", temp: "P" },
      { word: "Undisciplined", def: "Struggles with self-control or follow-through.", temp: "S" },
      { word: "Unforgiving", def: "Has difficulty releasing offenses.", temp: "C" }
    ]
  },
  {
    row: 27,
    words: [
      { word: "Headstrong", def: "Refuses to be easily influenced.", temp: "C" },
      { word: "Scatterbrained", def: "Easily distracted or forgetful.", temp: "S" },
      { word: "Hard to please", def: "Has very high standards.", temp: "M" },
      { word: "Sluggish", def: "Slow to begin action.", temp: "P" }
    ]
  },
  {
    row: 28,
    words: [
      { word: "Indifferent", def: "Shows little concern or interest.", temp: "P" },
      { word: "Pessimistic", def: "Expects negative outcomes.", temp: "M" },
      { word: "Proud", def: "Has strong self-focus or ego.", temp: "C" },
      { word: "Naive", def: "Trusts too easily or lacks caution.", temp: "S" }
    ]
  },
  {
    row: 29,
    words: [
      { word: "Alienated", def: "Feels disconnected from others.", temp: "M" },
      { word: "Rash", def: "Acts without thinking.", temp: "C" },
      { word: "Aimless", def: "Lacks direction or goals.", temp: "P" },
      { word: "Restless", def: "Struggles with stillness or consistency.", temp: "S" }
    ]
  },
  {
    row: 30,
    words: [
      { word: "Nonchalant", def: "Appears unconcerned or casual.", temp: "P" },
      { word: "Negative", def: "Focuses on problems or flaws.", temp: "M" },
      { word: "Self-centered", def: "Focuses primarily on self.", temp: "S" },
      { word: "Nervy", def: "Bold in a way that can feel pushy.", temp: "C" }
    ]
  },
  {
    row: 31,
    words: [
      { word: "Workaholic", def: "Overly driven to work or achieve.", temp: "C" },
      { word: "Craves credit", def: "Needs recognition for efforts.", temp: "S" },
      { word: "Worrier", def: "Tends to overthink potential problems.", temp: "P" },
      { word: "Depressed", def: "Prone to low emotional states.", temp: "M" }
    ]
  },
  {
    row: 32,
    words: [
      { word: "Oversensitive", def: "Easily emotionally affected.", temp: "M" },
      { word: "Talkative", def: "Speaks frequently and at length.", temp: "S" },
      { word: "Timid", def: "Hesitant or easily intimidated.", temp: "P" },
      { word: "Tactless", def: "Speaks without considering impact.", temp: "C" }
    ]
  },
  {
    row: 33,
    words: [
      { word: "Doubtful", def: "Struggles with confidence or trust.", temp: "P" },
      { word: "Introvert", def: "Prefers solitude or limited social interaction.", temp: "M" },
      { word: "Intolerant", def: "Struggles with differing viewpoints.", temp: "C" },
      { word: "Repetitive", def: "Repeats ideas or behaviors frequently.", temp: "S" }
    ]
  },
  {
    row: 34,
    words: [
      { word: "Skeptical", def: "Questions motives or information.", temp: "M" },
      { word: "Slow", def: "Processes or acts at a slower pace.", temp: "P" },
      { word: "Inconsistent", def: "Varies in behavior or follow-through.", temp: "S" },
      { word: "Crafty", def: "Uses clever or indirect methods.", temp: "C" }
    ]
  },
  {
    row: 35,
    words: [
      { word: "Manipulative", def: "Influences others indirectly.", temp: "C" },
      { word: "Messy", def: "Disorganized in habits or environment.", temp: "S" },
      { word: "Mumbles", def: "Speaks unclearly or softly.", temp: "P" },
      { word: "Withdrawn", def: "Pulls away from others emotionally.", temp: "M" }
    ]
  },
  {
    row: 36,
    words: [
      { word: "Lazy", def: "Avoids effort or responsibility.", temp: "P" },
      { word: "Stubborn", def: "Resists change or influence.", temp: "C" },
      { word: "Flighty", def: "Easily distracted or inconsistent.", temp: "S" },
      { word: "Suspicious", def: "Assumes negative intent in others.", temp: "M" }
    ]
  },
  {
    row: 37,
    words: [
      { word: "Reluctant", def: "Unwilling or hesitant to engage.", temp: "P" },
      { word: "Loner", def: "Prefers being alone most of the time.", temp: "M" },
      { word: "Showoff", def: "Seeks attention through behavior or speech.", temp: "S" },
      { word: "Lord over others", def: "Exerts strong control or authority over people.", temp: "C" }
    ]
  },
  {
    row: 38,
    words: [
      { word: "Self-critical", def: "Harshly judges oneself.", temp: "M" },
      { word: "Short-tempered", def: "Quick to anger.", temp: "C" },
      { word: "Passive", def: "Avoids taking initiative.", temp: "P" },
      { word: "Impulsive", def: "Acts without thinking through consequences.", temp: "S" }
    ]
  },
  {
    row: 39,
    words: [
      { word: "Compromising", def: "Gives in too easily to avoid conflict.", temp: "P" },
      { word: "Angered easily", def: "Quick to emotional reactions.", temp: "S" },
      { word: "Revengeful", def: "Holds onto resentment or retaliation.", temp: "C" },
      { word: "Guilt-ridden", def: "Carries excessive guilt or shame.", temp: "M" }
    ]
  },
  {
    row: 40,
    words: [
      { word: "Changeable", def: "Inconsistent in mood or behavior.", temp: "S" },
      { word: "Perfectionistic", def: "Sets extremely high standards.", temp: "M" },
      { word: "Critical", def: "Frequently points out flaws.", temp: "C" },
      { word: "Indifferent", def: "Shows little emotional investment.", temp: "P" }
    ]
  }
];

function scoreAnswers(answers) {
  const scores = { S: 0, C: 0, M: 0, P: 0 };

  Object.entries(answers).forEach(([rowIndex, words]) => {
    const row = ROWS[Number(rowIndex)];
    if (!row || !Array.isArray(words)) return;

    words.forEach((word) => {
      const item = row.words.find((w) => w.word === word);
      if (!item || !item.temp) return;

      const t = item.temp;

      if (scores[t] === undefined) {
        scores[t] = 0;
      }

      scores[t] += 1;
    });
  });

  return scores;
}

function Intro({ onStart }) {
  return (
    <div
  style={{
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    fontFamily: "Georgia, serif"
  }}
>
<div style={{ ...styles.card, position: "relative", overflow: "visible" }}>

<div style={{
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: 6,
  display: "flex"
}}>
  {Object.values(temperamentColors).map((color, i) => (
    <div key={i} style={{ flex: 1, background: color }} />
  ))}
</div>

<div style={styles.brand}>
          ♥ ONE HEARTBEAT
        </div>

        <h1
  style={{
    fontSize: 46,
    margin: 0,
    color: "#2C2C2C",
    textAlign: "center",
    letterSpacing: "0",
    lineHeight: 1.1,
    wordBreak: "normal"
  }}
>
  Wonderfully Made
</h1>

<p style={{
  fontSize: 12,
  letterSpacing: "0.25em",
  color: "#C0392B",
  marginTop: 8,
  textAlign: "center",
  fontFamily: "Arial, sans-serif"
}}>
  TEMPERAMENT SELF ASSESSMENT
</p>

<p style={styles.text}>
  Read each word carefully — then read its definition. Choose the word that most accurately
  describes who you naturally are.
</p>

<p style={styles.text}>
  If two words feel equally true, select both. If none feel right, skip the row.
</p>

<p style={styles.text}>
  There are no right or wrong answers. The goal is self-knowledge — and God is well pleased
  in how He created you.
</p>

        <button style={styles.primaryBtn} onClick={onStart}>
          Begin
        </button>
      </div>
    </div>
  );
}

function Question({ rowData, selected, onToggle, onNext, onBack, isLast }) {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
  
        <div style={styles.progressText}>
          Row {rowData.row}
        </div>
  
        <div style={styles.divider} />
  
        {rowData.words.map((item, i) => {
          const isSelected = selected.includes(item.word);
  
          return (
            <div
              key={i}
              style={{
                ...styles.option,
                ...(isSelected ? styles.optionSelected : {})
              }}
              onClick={() => onToggle(item.word)}
            >
              <div style={styles.word}>
                {item.word}
              </div>
  
              <div style={styles.def}>
                {item.def}
              </div>
            </div>
          );
        })}
        <div style={styles.navRow}>
  <button style={styles.secondaryBtn} onClick={onBack}>
    Back
  </button>

  <button style={styles.primaryBtn} onClick={onNext}>
    {isLast ? "See Results" : "Next"}
  </button>
</div>
  
      </div>
    </div>
  );
      }

      function Results({ scores, onRestart, isShareMode, setIsShareMode }) {
        const safeScores = {
          S: scores?.S ?? 0,
          C: scores?.C ?? 0,
          M: scores?.M ?? 0,
          P: scores?.P ?? 0
        };

  const sorted = Object.entries(safeScores)
    .map(([k, v]) => [k, Number(v) || 0])
    .sort((a, b) => b[1] - a[1]);

    const [animate, setAnimate] = useState(false);
    const [showTitle, setShowTitle] = useState(false);
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
      const t1 = setTimeout(() => {
        setAnimate(true);
      }, 200);
    
      const t2 = setTimeout(() => {
        setShowTitle(true);
      }, 1200);
    
      const t3 = setTimeout(() => {
        setShowButton(true);
      }, 1600);
    
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }, []);

    function handleShare() {
      setIsShareMode(true);
    
      setTimeout(() => {
        const card = document.getElementById("shareCard");
    
        import("html2canvas").then((html2canvas) => {
          html2canvas.default(card).then((canvas) => {
            const link = document.createElement("a");
            link.download = "my-personality-card.png";
            link.href = canvas.toDataURL();
            link.click();
    
            setIsShareMode(false);
          });
        });
      }, 300);
    }
    
  const primary = sorted[0]?.[0];
  const primaryColor = temperamentColors[primary] || "#C0392B";
  const profile = {
    S: {
      title: "Sanguine",
      note: "Warm, expressive, and people-oriented. You bring energy into spaces."
    },
    C: {
      title: "Choleric",
      note: "Driven, decisive, and action-oriented. You naturally lead and build."
    },
    M: {
      title: "Melancholy",
      note: "Thoughtful, detail-oriented, and deeply reflective. You see what others miss."
    },
    P: {
      title: "Phlegmatic",
      note: "Calm, steady, and supportive. You bring stability wherever you go."
    }
  };

  const secondary = sorted[1]?.[0];
  let maskingNote = "";

const pair = [primary, secondary].sort().join("");

if (pair === "CP") {
  maskingNote =
    "Your results show both strong drive and strong reserve. This can sometimes reflect situational behavior or masking — adapting differently depending on environment.";
}

if (pair === "MS") {
  maskingNote =
    "Your results show both deep reflection and high expressiveness. This combination can sometimes indicate masking — where outward behavior doesn’t always match internal wiring.";
}

// detect near-equal scores
const values = sorted.map(([, v]) => v);
const max = values[0];
const min = values[values.length - 1];

if (max - min <= 1) {
  maskingNote =
    "Your scores are very evenly distributed. This can sometimes reflect adaptive behavior (masking) — responding to expectations rather than natural wiring.";
}

  const labels = {
    S: "Sanguine",
    C: "Choleric",
    M: "Melancholy",
    P: "Phlegmatic"
  };

  return (
    <div
      id="shareCard"
      style={{
        ...styles.card,
        
      }}
    >
  
      {/* HEADER */}
      <div
        style={{
          fontSize: 11,
          letterSpacing: "0.18em",
          color: "#C0392B",
          fontFamily: "Arial, sans-serif",
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: 10
        }}
      >
        TEMPERAMENT CARD · ONE HEARTBEAT
      </div>
  
      {/* TITLE */}
      <h1
        style={{
          fontSize: 42,
          margin: 0,
          color: primaryColor,
          textAlign: "center",
          opacity: showTitle ? 1 : 0,
          transform: showTitle ? "translateY(0px)" : "translateY(18px)",
          transition: "opacity 800ms ease, transform 800ms ease"
        }}
      >
        {profile[primary]?.title}
      </h1>
  
      {/* SUBTITLE */}
      <div style={styles.subtitle}>
  <div>
    <strong>Primary:</strong> {profile[primary]?.title}
  </div>
  <div>
    <strong>Secondary:</strong> {profile[secondary]?.title}
  </div>
</div>
  
      {/* DESCRIPTION */}
      <p style={{ fontSize: 14, textAlign: "center", color: "#7A6F68" }}>
        This reflects how you see yourself — not necessarily how others see you.
      </p>
  
      {/* DIVIDER */}
      <div style={{ ...styles.divider, background: primaryColor }} />
  
      {/* MAIN NOTE */}
      <p style={styles.text}>
        {profile[primary]?.note}
      </p>
  
      {/* BLEND BOX */}
      <div style={styles.blendBox}>
        <strong>Wiring Insight:</strong><br />
        You are primarily <b>{labels[primary]}</b> with strong <b>{labels[secondary]}</b> influence.
      </div>
  
      {/* SCORE BARS */}
      <div style={{ marginTop: 20 }}>
        {sorted.map(([type, score], index) => {
          const percent = Math.min(100, score * 10);
  
          return (
            <div key={type} style={{ marginBottom: 12 }}>
              <div style={styles.barLabel}>
                {labels[type]}
              </div>
  
              <div style={styles.barTrack}>
                <div
                  style={{
                    ...styles.barFill,
                    width: animate ? `${percent}%` : "1%",
                    transition: `width 700ms ease ${index * 150}ms`,
                    backgroundColor: temperamentColors[type]
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
  
      {/* FOOTER */}
      <div style={styles.reflection}>
        This assessment reflects patterns, not limitations.
      </div>
  
      {/* BUTTONS */}
      <button style={styles.primaryBtn} onClick={onRestart}>
        Take Again
      </button>
  
      <button
        style={{
          ...styles.primaryBtn,
          background: "#2C2C2C",
          marginTop: 10
        }}
        onClick={handleShare}
      >
        Share My Results
      </button>
  
    </div>
  );
  
        }

export default function App() {
  const [screen, setScreen] = useState("intro");
  const [rowIndex, setRowIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [scores, setScores] = useState(null);
  const [isShareMode, setIsShareMode] = useState(false);

  function toggle(word) {
    const current = answers[rowIndex] || [];
 
  
    // If already selected → remove it (always allowed)
    if (current.includes(word)) {
      const updated = current.filter((w) => w !== word);
  
      setAnswers({
        ...answers,
        [rowIndex]: updated
      });
      return;
    }
  
  
    // If trying to add a 3rd → block it
    if (current.length >= 2) {
      return; // silently ignore
    }
  
    // Otherwise add normally
    const updated = [...current, word];
  
    setAnswers({
      ...answers,
      [rowIndex]: updated
    });
  }
  function handleShare() {
    setIsShareMode(true);
  }

  function next() {
    if (rowIndex < ROWS.length - 1) {
      setRowIndex(rowIndex + 1);
    } else {
      const result = scoreAnswers(answers);
      setScores(result);
      setScreen("results");
    }
  }

  function back() {
    if (rowIndex > 0) {
      setRowIndex(rowIndex - 1);
    }
  }

  function restart() {
    setScreen("intro");
    setRowIndex(0);
    setAnswers({});
    setScores(null);
  }

  if (screen === "intro") {
    return <Intro onStart={() => setScreen("question")} />;
  }

  if (screen === "results") {
    return (
      <Results
        scores={scores}
        onRestart={restart}
        isShareMode={isShareMode}
        setIsShareMode={setIsShareMode}
        
      />
    );
  }
  
  return (
    <Question
      rowData={ROWS[rowIndex]}
      selected={answers[rowIndex] || []}
      onToggle={toggle}
      onNext={next}
      onBack={back}
      isLast={rowIndex === ROWS.length - 1}
    />
  );
}
const temperamentColors = {
  S: "#D95F43", // Sanguine (Coral)
  C: "#8B2252", // Choleric (Berry)
  M: "#3D6B9E", // Melancholy (Slate Blue)
  P: "#4A7A52"  // Phlegmatic (Sage)
};
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #1c0f0a, #2c1b14)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    fontFamily: "Georgia, serif"
  },

  card: {
    width: "100%",
    maxWidth: 520,
    padding: 24,
    borderRadius: 16,
    background: "linear-gradient(180deg, #FDF8F3 0%, #FBF3EC 100%)",
    boxShadow: "0 25px 70px rgba(0,0,0,0.35)",
    border: "1px solid rgba(0,0,0,0.05)"
  },

  brand: {
    fontSize: 11,
    letterSpacing: "0.15em",
    color: "#C0392B",
    fontFamily: "Arial, sans-serif",
    fontWeight: "bold",
    marginBottom: 20
  },

  title: {
    fontSize: 44,
    margin: 0,
    color: "#2C2C2C"
  },

  subtitle: {
    fontSize: 14,
    letterSpacing: "0.2em",
    color: "#7A6F68",
    marginTop: 8,
    marginBottom: 20,
    textAlign: "center",
    fontFamily: "Arial, sans-serif"
  },

  divider: {
    width: 60,
    height: 3,
    background: "#C0392B",
    marginBottom: 20
  },

  text: {
    fontSize: 15,
    lineHeight: 1.7,
    color: "#2C2C2C",
    marginBottom: 14
  },

  primaryBtn: {
    marginTop: 20,
    width: "100%",
    padding: 14,
    background: "linear-gradient(90deg, #D95F43, #8B2252)",
    boxShadow: "0 6px 16px rgba(217,95,67,0.25)",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    fontSize: 16,
    fontWeight: "bold",
    cursor: "pointer"
  },
  progressText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C2C2C",
    marginBottom: 10
  },

  option: {
    padding: 16,
    borderRadius: 12,
    border: "1px solid #E6DED6",
    background: "#fff",
    marginBottom: 12,
    cursor: "pointer",
    transition: "all 0.15s ease",
    boxShadow: "0 2px 6px rgba(0,0,0,0.04)"
  },

  optionSelected: {
    border: "2px solid #C0392B",
    background: "#FEF0ED",
    boxShadow: "0 6px 16px rgba(192,57,43,0.18)",
    transform: "scale(1.02)"
  },

  word: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2C2C2C",
    marginBottom: 4
  },

  def: {
    fontSize: 13,
    color: "#7A6F68",
    lineHeight: 1.5
  },

  navRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 20
  },

  secondaryBtn: {
    padding: 12,
    width: "48%",
    background: "#F5EFE8",
    border: "none",
    borderRadius: 10,
    fontWeight: "bold",
    cursor: "pointer"
  },
  progressText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C2C2C",
    marginBottom: 10
  },

  option: {
    padding: 16,
    borderRadius: 12,
    border: "1px solid #E6DED6",
    background: "#fff",
    marginBottom: 12,
    cursor: "pointer",
    transition: "all 0.15s ease",
    boxShadow: "0 2px 6px rgba(0,0,0,0.04)"
  },

  optionSelected: {
    border: "2px solid #C0392B",
    background: "#FEF0ED",
    boxShadow: "0 6px 16px rgba(192,57,43,0.18)",
    transform: "scale(1.02)"
  },

  word: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2C2C2C",
    marginBottom: 4
  },

  def: {
    fontSize: 13,
    color: "#7A6F68",
    lineHeight: 1.5
  },

  navRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 20
  },

  secondaryBtn: {
    padding: 12,
    width: "48%",
    background: "#F5EFE8",
    border: "none",
    borderRadius: 10,
    fontWeight: "bold",
    cursor: "pointer"
  },
  barLabel: {
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#2C2C2C"
  },
  
  barTrack: {
    height: 8,
    width: "100%",
    background: "#EDE3DD",
    borderRadius: 10,
    overflow: "hidden"
  },
  
  barFill: {
    height: "100%",
    borderRadius: 10
  },
}