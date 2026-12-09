const InputCategoryCard = ({ setData, errors, choose }) => {
  const handleInput = (e) => {

    setData(prevState => {
      return {
        ...prevState,
        choose: e.target.value
      }
    });
  }

  return (
    <>
      <label className="block mb-2 text-xl">
        Please select the section for which the article will be written.
      </label>
      <input
        className="mr-1"
        type="radio"
        id="programming"
        name="choose"
        value="programming"
        checked={choose === 'programming' ? true : false}
        onChange={(e) => handleInput(e)}
      />
      <label
        className="mr-3 text-lg"
        htmlFor="programming">
        Programming
      </label>
      <input
        className="mr-1"
        type="radio"
        id="projects"
        name="choose"
        value="projects"
        checked={choose === 'projects' ? true : false}
        onChange={(e) => handleInput(e)}
      />
      <label
        className="mr-3 text-lg"
        htmlFor="projects">
        Projects
      </label>
      <input
        className="mr-1"
        type="radio" id="modeling"
        name="choose"
        value="modeling"
        checked={choose === 'modeling' ? true : false}
        onChange={(e) => handleInput(e)}
      />
      <label
        className="mb-3 text-lg"
        htmlFor="modeling">
        Modeling
      </label>
      <br />
      {errors.choose === 'no-choose' ? <div className="text-rose-500">please select a section</div> : null}
    </>
  )
}

export default InputCategoryCard;