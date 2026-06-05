export function Home() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Home Page 🏠</h1>
      <p>კეთილი იყოს თქვენი მობრძანება ჩვენს მთავარ გვერდზე!</p>
    </div>
  );
}


export function About() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>About Us ℹ️</h1>
      <p>ჩვენ ვართ React დეველოპერების გუნდი.</p>
    </div>
  );
}

export function Services() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Our Services 🛠️</h1>
      <p>აქ იხილავთ ჩვენი სერვისების ვრცელ სიას.</p>
    </div>
  );
}

export function Contact() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Contact 📞</h1>
      <p>დაგვიკავშირდით ნებისმიერ დროს!</p>
    </div>
  );
}

export function NotFound() {
  return (
    <div style={{ textAlign: "center", color: "red", marginTop: "50px" }}>
      <h1>⚠️ გვერდი ვერ მოიძებნა 404</h1>
      <p>თქვენ მიერ ჩაწერილი მისამართი არ არსებობს.</p>
    </div>
  );
}