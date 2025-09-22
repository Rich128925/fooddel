import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className='explore-menu' id='explore-menu'>
      <h1>Explore Our Menu</h1>
      <p>
        Choose from a diverse menu featuring a delectable array of dishes crafted
        with the finest ingredients and culinary expertise. Our mission is to
        satisfy your dining experience, one delicious meal at a time.
      </p>

      {/* Menu Items */}
      <div className="explore-menu-list">
        {menu_list.map((item, index) => {
          const isActive = category === item.menu_name
          return (
            <div
              key={index}
              onClick={() =>
                setCategory(prev => prev === item.menu_name ? "All" : item.menu_name)
              }
              className={`explore-menu-list-item ${isActive ? "active" : ""}`}
            >
              <img className={category===item.menu_name?"active":""} src={item.menu_image} alt="" />
              <p>{item.menu_name}</p>
            </div>
          )
        })}
      </div>

      <hr />
    </div>
  )
}

export default ExploreMenu
