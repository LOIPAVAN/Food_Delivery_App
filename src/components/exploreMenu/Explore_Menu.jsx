import React from "react";
import "./Explore_Menu.css";
import { menu_list } from "../../assets/assets";

const ExploreMenu = ({category,setcategory}) => {
  return (
    <div className="Explore_menu" id="explore_menu">
      <h1>Explore Our Menu</h1>
      <p className="explore_menu_text">
        choose from a diverse menu featuring a delectable array of dishes. Our mission is to satisfy your cravings and clevate your dinning experience.One delicious meal at a time
      </p>

      <div className="explore_menu_list">
        {menu_list.map((item, index) => {
          return (
            <div onClick={()=> setcategory(prev=>prev===item.menu_name?"All":item.menu_name)}key={index} className="explore_menu_list_item">
              <img className = {category===item.menu_name?"active":""}src={item.menu_image} alt={item.menu_name} />
              <p>{item.menu_name}</p>
            </div>
          );
        })}
      </div>
      <hr/>
    </div>
  );
};

export default ExploreMenu;