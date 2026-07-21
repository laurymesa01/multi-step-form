const AddOns = () => {
  return (
    <section>
        <h1>Pick add-ons</h1>
        <p>Add-ons help enhance your gaming experience.</p>
        <ul>
            <li>
                <div>
                    <label>
                        <input type="checkbox"/>
                        <div> 
                            <h2>Online service</h2>
                            <p>Access to multiplayer games</p>
                        </div>
                    </label>
                    <p>+$1/mo</p>
                </div>
            </li>
            <li>
            <div>
                <label>
                    <input type="checkbox"/>
                    <div> 
                        <h2>Larger storage</h2>
                        <p>Extra 1TB of cloud save</p>
                    </div>
                </label>
                <p>+$2/mo</p>
                </div>
            </li>
            <li>
                <label>
                    <input type="checkbox"/>
                    <div> 
                        <h2>Customizable profile</h2>
                        <p>Custom theme on your profile</p>
                    </div>
                </label>
                <p>+$2/mo</p>
            </li>
        </ul>
        <div>
            <button>Next Step</button>
            <button>Go back</button>
        </div>
    </section>
  )
}

export default AddOns