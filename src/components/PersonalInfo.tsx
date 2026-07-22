const PersonalInfo = () => {
  return (
    <section className="flex-1 flex flex-col p-12 pt-10">
      <div className="flex-1">
        <h1 className="text-denim text-[32px] font-bold mb-2">Personal Info</h1>
        <p className="text-grey text-[16px] leading-6.25 mb-9">Please provide your name, email address, and phone number.</p>

        <form className="flex flex-col gap-5">
          <div>
            <div className="flex justify-between mb-1">
              <label htmlFor="name" className="text-denim text-sm font-medium">Name</label>
            </div>
            <input
              type="text"
              placeholder="e.g. Stephen King"
              id="name"
              className="w-full border border-light-grey rounded-lg px-4 py-3 text-denim placeholder:text-grey focus:outline-none focus:border-purple"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label htmlFor="email-address" className="text-denim text-sm font-medium">Email Address</label>
            </div>
            <input
              type="email"
              placeholder="e.g. stephenking@lorem.com"
              id="email-address"
              className="w-full border border-light-grey rounded-lg px-4 py-3 text-denim placeholder:text-grey focus:outline-none focus:border-purple"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label htmlFor="phone-number" className="text-denim text-sm font-medium">Phone Number</label>
            </div>
            <input
              type="tel"
              placeholder="e.g. +1 234 567 890"
              id="phone-number"
              className="w-full border border-light-grey rounded-lg px-4 py-3 text-denim placeholder:text-grey focus:outline-none focus:border-purple"
            />
          </div>
        </form>
      </div>

      <div className="flex justify-end">
        <button type="button" className="bg-denim text-white px-6 py-3 rounded-lg font-medium cursor-pointer">
          Next step
        </button>
      </div>
    </section>
  )
}

export default PersonalInfo