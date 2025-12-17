export default function Page() {
  return (
    <main
      style={{
        maxWidth: 800,
        margin: "0 auto",
        padding: 24,
        fontFamily: "system-ui",
      }}
    >
      <h1>Never Miss Another Excavation Job — Even After Hours</h1>

      <p>
        Shifting Dirt Excavations captures enquiries 24/7 with an AI receptionist
        that responds instantly and books call-backs automatically.
      </p>

      <button
        style={{
          padding: "14px 22px",
          marginTop: 16,
          background: "black",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Get a Call-Back Fast
      </button>

      <hr style={{ margin: "40px 0" }} />

      <h2>Services</h2>
      <ul>
        <li>Earthmoving & Landscaping</li>
        <li>Residential Excavation</li>
        <li>Civil & Industrial Projects</li>
        <li>Wet & Dry Hire</li>
      </ul>

      <h2>Contact</h2>
      <p>
        <strong>Phone:</strong> 0457 456 823
        <br />
        <strong>Email:</strong> shiftingdirtexcavations@outlook.com
      </p>
    </main>
  );
}
