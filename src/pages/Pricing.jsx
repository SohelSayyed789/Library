import "./pricing.css";

export default function Pricing() {
  const plans = [
    { name: "Monthly", price: "₹300", features: ["Access to library", "Free Wi-Fi", "Study Room"] },
    { name: "Quarterly", price: "₹800", features: ["Access to library", "Free Wi-Fi", "Study Room", "Book Reservation"] },
    { name: "Yearly", price: "₹2500", features: ["All features", "Priority Booking", "Exclusive Events"] },
  ];

  return (
    <div className="pricing-page">
      <div className="pricing-header">
        <h1>💰 Library Pricing Plans</h1>
        <p>Choose a plan that fits your learning needs.</p>
      </div>

      <div className="price-container">
        {plans.map((plan, index) => (
          <div key={index} className="price-card">
            <h2>{plan.name}</h2>
            <p className="price">{plan.price}</p>
            <ul>
              {plan.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
