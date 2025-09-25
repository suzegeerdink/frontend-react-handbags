import './App.css'
import ButtonComponent from './components/ButtonComponent';
import ProductComponent from "./components/ProductComponent.jsx";
import TileComponent from "./components/TileComponent.jsx";
import bag1 from "./assets/bag_1.png";
import bag2 from "./assets/bag_2.png";
import bag3 from "./assets/bag_3.png";
import bag4 from "./assets/bag_4.png";

import brand from "./assets/brand.png";
import our_story from "./assets/our_story.png";

function App() {
    return (
        <div>
            <h1>Handbags & Purses</h1>
            <nav>
                <ButtonComponent
                    buttonText="to the collection"
                    disabled="false"/>
                <ButtonComponent
                    buttonText="shop all bags"
                    disabled="false"/>
                <ButtonComponent
                    buttonText="pre-orders"
                    disabled="true"/>
            </nav>
            <main>
                <ProductComponent
                    spanText="Best Seller"
                    img={bag1}
                    titleBag="The handy bag"
                    price="€400,-"/>
                <ProductComponent
                    spanText="Best Seller"
                    img={bag2}
                    titleBag="The stylish bag"
                    price="€250,-"/>
                <ProductComponent
                    spanText="New Collection"
                    img={bag3}
                    titleBag="The simple bag"
                    price="€300,-"/>
                <ProductComponent
                    spanText="New Collection"
                    img={bag4}
                    titleBag="The trendy bag"
                    price="€150,-"/>
            </main>


            <footer>
                <TileComponent>
                    <h2>The brand</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                        labore et dolore magna aliqua.</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                        labore et dolore magna aliqua.</p>
                </TileComponent>
                <TileComponent img={brand} titleImg="Brand" />
                <TileComponent img={our_story} titleImg="our_story" />
                <TileComponent>
                    <h2>Our Story</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                        labore et dolore magna aliqua.</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                        labore et dolore magna aliqua.</p>
                </TileComponent>
            </footer>
        </div>
    )
}

export default App
