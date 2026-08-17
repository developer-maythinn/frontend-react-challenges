function Profile() {
  return (
    <>
      <div className="bg-Purple-600 p-6 rounded-b-2xl">
        <img src="/images/image-jeremy.png" alt="profile-image" className="w-12 object-cover outline-3 outline-white rounded-full" />
        <p className="mt-8 text-Navy-200 text-xs">Report for</p>
        <h1 className="text-3xl text-white font-light mb-15">Jeremy Robson</h1>
      </div>
      <div className=" p-6">
        <ul className="grid gap-2">
          <li className="text-Navy-200 text-sm">Daily</li>
          <li className="text-Navy-200 text-sm">Weekly</li>
          <li className="text-Navy-200 text-sm">Monthly</li>
        </ul>
      </div>
    </>
  );
}

export default Profile;
