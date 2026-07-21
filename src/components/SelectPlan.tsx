import { useState } from "react";

const plans = [
  { name: "Arcade", monthly: 9, yearly: 90 },
  { name: "Advanced", monthly: 12, yearly: 120 },
  { name: "Pro", monthly: 15, yearly: 150 },
];

const SelectPlan = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section>
      <h1>Select your plan</h1>
      <p>You have the option of monthly or yearly billing.</p>

      <ul>
        {plans.map((plan) => (
          <li key={plan.name}>
            <p>{plan.name}</p>
            <p>
              {isYearly
                ? `$${plan.yearly}/yr`
                : `$${plan.monthly}/mo`}
            </p>
            {isYearly && <p>2 months free</p>}
          </li>
        ))}
      </ul>

      <div>
        <span>Monthly</span>
        <button
          type="button"
          role="switch"
          aria-checked={isYearly}
          onClick={() => setIsYearly((prev) => !prev)}
        >
          toggle
        </button>
        <span>Yearly</span>
      </div>

      <div>
        <button>Next Step</button>
        <button>Go back</button>
      </div>
    </section>
  );
};

export default SelectPlan;