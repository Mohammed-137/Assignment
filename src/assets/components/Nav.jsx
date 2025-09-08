 function Nav() {
  return (
    <nav className="bg-blue-600 p-4 text-white text-lg font-bold">
      Product List App
      <ul className="flex space-x-4 float-right">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">Payment</a>
          <a href="#">About Us</a>
        
      </ul>
    </nav>
  )
}
export default Nav;