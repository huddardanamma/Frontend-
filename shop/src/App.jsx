import React from 'react';

import Body from './components/Body';
import Navbar from './components/Navbar';
import "./app.css"
import Footer from './components/Footer';
import Middle from './components/Middle';
const App = () => {
  return (
    <div>
        <Navbar/>
        <Middle/>
      <div className='cards'>
        <Body img="https://m.media-amazon.com/images/I/61H2vKXAX5L._AC_UL320_.jpg" name="ROYALSTYL" price="5000" />
         <Body img="https://images-eu.ssl-images-amazon.com/images/I/61ctazYxu4L._AC_UL165_SR165,165_.jpg" name="SHASMI" price="₹950" />
         <Body img="https://m.media-amazon.com/images/I/71fJKbCU4xL._AC_UL320_.jpg"name="GRECIILOOKS" price="₹800" />
         <Body img="https://m.media-amazon.com/images/I/81SS0c-yKUL._AC_UL320_.jpg" name="Janasya" price="₹950"/>
         <Body img="https://m.media-amazon.com/images/I/611kIefJuVL._SY550_.jpg" name="MYX" price="₹8920"/>
          <Body img="https://m.media-amazon.com/images/I/519NkH9MRoL._AC_UL320_.jpg" name="A.T.U.N." price="₹8200"/>
           <Body img="https://m.media-amazon.com/images/I/71JyVgz+1fL._SY550_.jpg" name="MYX" price="₹3500"/>
            <Body img="https://m.media-amazon.com/images/I/71JyVgz+1fL._SY550_.jpg" name="MYX" price="₹700"/>
             <Body img="https://m.media-amazon.com/images/I/513OXZX2O0L._AC_UF480,600_SR480,600_.jpg" name="LIBAS" price="₹1500"/>
              <Body img="https://m.media-amazon.com/images/I/71Qhqwnx4JL._AC_UL320_.jpg" name="DEELMO" price="₹1000"/>


      </div>
      <Footer/>
      
    </div>
  )
}

export default App;
