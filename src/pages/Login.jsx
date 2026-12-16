import InputText from "../components/InputText";

const Login = () => {
  return (
    <div className="flex  flex-1 justify-center items-center">
      <div className="card card-border bg-base-300 w-96">
        <div className="card-body">
          <InputText label={"Email ID"} placeholder={"Enter email id"} />
          <InputText label={"Password"} placeholder={"Enter Password"}/>
          <button className="btn btn-outline btn-primary mt-2">Primary</button>
        </div>
      </div>
    </div>
  );
};

export default Login;
