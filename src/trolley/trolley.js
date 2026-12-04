function Trolley({ submitOrder }) {
  // return <button>Submit</button>;
  return (
    <button onClick={() => submitOrder()}>
      Submit Order
    </button>
  )
}
export default Trolley;
