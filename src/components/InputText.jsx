const InputText = ({label, placeholder, error }) => {
  return (
    <fieldset className="fieldset">
      <legend className="fieldset-legend">{label}</legend>
      <input type="text" className="input outline-none" placeholder={placeholder} />
      {error ? <p className="label text-red-500">{error}</p> : null}
    </fieldset>
  );
};

export default InputText;
