const CustomerBody = ({ search, setSearch }) => {
  return (
    <div className="hero">
      <div>
        <h1>Food Delivery App</h1>

        <input
          className="input-wrap"
          type="text"
          placeholder="Search for your desired restaurants or food or location ......"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        
      </div>
      
    </div>
  );
};

export default CustomerBody;
