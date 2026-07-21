const PersonalInfo = () => {
  return (
    <section>
        <h1>Personal Info</h1>
        <p>Please provide your name, email address, and phone number.</p>
        <form action="">
            <label htmlFor="name">Name</label>
            <input type="text" placeholder="e.g. Stephen King" id="name"/>
            <label htmlFor="email-address">Email Address</label>
            <input type="text" placeholder="e.g. stephenking@lorem.com" id="email-address"/>
            <label htmlFor="phone-number">Phone Number</label>
            <input type="text" placeholder="e.g. +1 234 567 890" id="phone-number"/>
            <button type="button">Next step</button>
        </form>
    </section>
  )
}

export default PersonalInfo