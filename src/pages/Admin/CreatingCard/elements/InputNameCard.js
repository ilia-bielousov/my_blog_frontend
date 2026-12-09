const InputNameCard = ({ setData, errors }) => {
  const handleInput = (e) => {
    const { name, value } = e.target;

    setData(prevState => {
      return {
        ...prevState,
        [name]: value
      }
    });
  }

  return (
    <div>
      <div className="space-y-1">
        <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1" htmlFor="name">
          Enter an article title.
        </label>
        <input
          className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-blue-500 transition-colors"
          type="text"
          id="name"
          name="name"
          onChange={handleInput}
        />
      </div>
      {errors.name === 'zero' ? <div className="text-rose-500">the "title" field is required</div> : null}
      {errors.name === 'min' ? <div className="text-rose-500">minimum length is 4 characters</div> : null}
      {errors.name === 'max' ? <div className="text-rose-500">maximum length is 30 characters</div> : null}
      <br />
      <div className="space-y-1">
        <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">
          Short article description (maximum 180 characters).
        </label>
        <textarea
          className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-blue-500 transition-colors resize-none"
          id="description"
          rows={4}
          name="description"
          onChange={handleInput}
        />
      </div>
      {errors.description === 'zero' ? <div className="text-rose-500">the "description" field is required</div> : null}
      {errors.description === 'min' ? <div className="text-rose-500">minimum length is 10 characters</div> : null}
      {errors.description === 'max' ? <div className="text-rose-500">maximum length is 180 characters</div> : null}
    </div>
  )
};

export default InputNameCard;