const RequestCard = (props) => {
  const { name, age, imageUrl, about } = props.cardItem;
  return (
    <div className="flex  flex-1 justify-center items-center">
      <div className="card card-border bg-base-300 w-1/2">
        <div className="card-body flex-row">
          <img
            className="rounded-3xl w-36 aspect-square"
            src={imageUrl}
            alt="logo"
          />
          <div>
            <span className="font-semibold">
              {name}, <span>{age}</span>
            </span>
            <p>{about}</p>
          </div>

          {props?.hideButtons ? null : (
            <div className="flex flex-col justify-center w-[30%]">
              <button className="btn btn-outline btn-primary mt-2">
                Ignore
              </button>
              <button className="btn btn-outline btn-secondary mt-2">
                Accept
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestCard;
