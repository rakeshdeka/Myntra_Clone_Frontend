import { demoContact } from "../../demoContact";

const Profile = () => {
  return (
     <div className="p-3 sm:p-6 bg-white border border-slate-100">
      {/* Header */}
      <div className=' sm:p-4 lg:px-8'>

      
      <h2 className="text-lg font-semibold mb-4">Profile Details</h2>
      <hr className="mb-4" />

      {/* Profile Details */}
      <div className="grid grid-cols-2 gap-x-3 gap-y-5 break-words text-gray-700 text-sm ">
        <span className="font-normal">Full Name</span>
        <span>{demoContact.name}</span>

        <span className="font-normal">Mobile Number</span>
        <span>{demoContact.phone}</span>

        <span className="font-normal">Email ID</span>
        <span>{demoContact.email}</span>

        <span className="font-normal">Gender</span>
        <span>MALE</span>

        <span className="font-normal">Date of Birth</span>
        <span className="text-gray-400">- not added -</span>

        <span className="font-normal">Location</span>
        <span className="text-gray-400">- not added -</span>

        <span className="font-normal">Alternate Mobile</span>
        <span className="text-gray-400">- not added -</span>

        <span className="font-normal">Hint Name</span>
        <span className="text-gray-400">- not added -</span>
      </div>

      {/* Edit Button */}
      <div className="mt-6">
        <button className="w-full py-2 bg-[#FF3F6C] text-white font-semibold hover:bg-pink-600 transition">
          EDIT
        </button>
      </div>
      </div>
    </div>
  )
}

export default Profile