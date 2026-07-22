import { useState } from "react";
import arcadeIcon from "../assets/images/icon-arcade.svg";
import advancedIcon from "../assets/images/icon-advanced.svg";
import proIcon from "../assets/images/icon-pro.svg";

const plans = [
  { name: "Arcade", monthly: 9, yearly: 90, icon: arcadeIcon },
  { name: "Advanced", monthly: 12, yearly: 120, icon: advancedIcon },
  { name: "Pro", monthly: 15, yearly: 150, icon: proIcon },
];

const SelectPlan = () => {
  const [isYearly, setIsYearly] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Arcade");

  return (
    <section className="flex-1 flex flex-col p-12 pt-10">
      <div className="flex-1">
        <h1 className="text-denim text-[32px] font-bold mb-2">Select your plan</h1>
        <p className="text-grey mb-8">You have the option of monthly or yearly billing.</p>

        <ul className="flex gap-4">
          {plans.map((plan) => (
            <li
              key={plan.name}
              onClick={() => setSelectedPlan(plan.name)}
              className={`flex flex-col justify-between border rounded-xl p-4 min-h-40 cursor-pointer flex-1 transition-colors ${
                selectedPlan === plan.name
                  ? "border-purple bg-very-light-grey"
                  : "border-light-grey hover:border-purple hover:bg-very-light-grey"
              }`}
            >
              <img src={plan.icon} alt={plan.name} className="w-10 h-10" />
              <div>
                <p className="text-denim font-bold">{plan.name}</p>
                <p className="text-grey text-sm">
                  {isYearly ? `$${plan.yearly}/yr` : `$${plan.monthly}/mo`}
                </p>
                {isYearly && <p className="text-denim text-sm mt-1">2 months free</p>}
              </div>
            </li>
          ))}
        </ul>

        <div className="bg-very-light-grey rounded-xl p-4 flex justify-center items-center gap-6 mt-6">
          <span className={`text-sm font-bold ${!isYearly ? "text-denim" : "text-grey"}`}>Monthly</span>
          <button
            type="button"
            role="switch"
            aria-checked={isYearly}
            onClick={() => setIsYearly((prev) => !prev)}
            className="relative w-10 h-5 bg-denim rounded-full cursor-pointer"
          >
            <span
              className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all duration-200 ${
                isYearly ? "left-5" : "left-0.5"
              }`}
            />
          </button>
          <span className={`text-sm font-bold ${isYearly ? "text-denim" : "text-grey"}`}>Yearly</span>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button type="button" className="text-grey font-medium cursor-pointer hover:text-denim">
          Go Back
        </button>
        <button type="button" className="bg-denim text-white px-6 py-3 rounded-lg font-medium cursor-pointer">
          Next Step
        </button>
      </div>
    </section>
  );
};

export default SelectPlan;