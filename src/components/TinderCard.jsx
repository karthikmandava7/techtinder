const TinderCard = (props) => {
  const { name, age, imageUrl, about } = props.cardItem;
  return (
    <div className="flex  flex-1 justify-center items-center">
      <div className="card card-border bg-base-300 w-96">
        <div className="card-body">
          <img
            className="rounded-3xl w-full aspect-square"
            src={imageUrl}
            alt="logo"
          />
          <span className="font-semibold">
            {name}, <span>{age}</span>
          </span>
          <p>{about}</p>
          <div className="flex justify-between">
            <button className="btn btn-outline btn-primary mt-2 w-[45%]">
              Ignore
            </button>
            <button className="btn btn-outline btn-secondary mt-2 w-[45%]">
              Send Request
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TinderCard;
