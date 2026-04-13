function Filter({ setTitleFilter, setRatingFilter }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Filtrer par titre"
        onChange={(e) => setTitleFilter(e.target.value)}
      />

      <input
        type="number"
        placeholder="Note minimale"
        onChange={(e) => setRatingFilter(e.target.value)}
      />
    </div>
  );
}

export default Filter;