function Details({ detail: { address, currentLoc } }) {
  return (
    <>
      <h4>Address : {address}</h4>
      <h4>Current Address: {currentLoc}</h4>
    </>
  );
}

export default Details;
