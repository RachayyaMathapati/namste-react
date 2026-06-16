import useCustomeHook from "../../utils/useCutomeHook";

const Contact = () => {
  return (
    <div className="text-center">
      <h2 className="p-4 m-4 text-center font-bold">Contact Us</h2> 
      <input type="text" placeholder="name" className=" border border-black border-solid m-2 p-2 text-gray-900" />
      <input type="text" placeholder="message" className=" text-cente border border-black border-solid m-2 p-2 text-gray-900"/>
     <button className="p-2 m-2 bg-gray-500 px-4 mx-4 font-bold text-cente rounded-full">Submit</button>
    </div>
  );
};
export default Contact;
