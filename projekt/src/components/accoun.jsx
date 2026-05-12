// const slides = [
//   {
//     title: "Newsify",
//     greeting: "Welcome! Let’s dive into your account!",
//     buttonText: "Continue with Facebook, Continue with Google, Sign in with password",
//   },
// ];

// export default function Account() {
//   const [index, setIndex] = useState(0);

//     const nextSlide = () => {
//     if (index < slides.length - 1) {
//       setIndex(index + 1);
//     }


import "./accoun.css";
import hero from "../assets/logo.png";

const slides = [
  {
    title: "Newsify",
    greeting: "Welcome! Let’s dive into your account!",
    actions: [
      { label: "Continue with Facebook", type: "outline" },
      { label: "Continue with Google", type: "outline" },

      { label: "Sign in with password", type: "primary" },
    ],
  },
];

export default function LoginScreen({ onLogin }) {
  const slide = slides[0];

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="logo"><img src={hero} alt="Newsify Logo" /></div>

        <h1 className="title">{slide.title}</h1>

        <p className="greeting">{slide.greeting}</p>

        <div className="actions">
          {slide.actions.slice(0, 2).map((action, i) => (
            <button
              key={i}
              className={`btn ${
                action.type === "primary" ? "btn-primary" : "btn-outline"
              }`}
              onClick={onLogin}
            >
              {action.label}
            </button>
          ))}
        </div>

        <div className="divider">
          <span>or</span>
        </div>

        <button className="btn btn-primary" style={{ width: '100%' }} onClick={onLogin}>
          {slide.actions[2].label}
        </button>

        <p className="signup">
          Don’t have an account? <span>Sign up</span>
        </p>
      </div>
    </div>
  );
}