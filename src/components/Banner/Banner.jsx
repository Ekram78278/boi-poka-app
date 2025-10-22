

import heroImage from "../../assets/Hero_Book.png"

const Banner = () => {
  return (
    <div className="hero bg-gray-200 h-[554px]">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src={heroImage}
      className="w-[318px] h-[394px] rounded-lg "
    />
    <div>
      <h1 className="text-5xl font-bold">Books for</h1>
      <p className="py-6">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
      <button className="btn btn-primary">Get Started</button>
    </div>
  </div>
</div>
  );
};

export default Banner;
