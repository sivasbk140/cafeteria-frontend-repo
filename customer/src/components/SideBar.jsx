import { NavLink } from "react-router-dom";
import logo from "./assets/logo.png";


function SideBar() {


    return (
        <div
            className="bg-body-secondary vh-100 d-flex flex-column"
            style={{ width: "250px" }}
        >
            {/* Logo */}
            <div className="d-flex align-items-center justify-content-center ">
                <img
                    className="logo"
                    src={logo}
                    alt="logo"
                    style={{
                        width: "100%",
                        height: "auto",
                        objectFit: "contain",
                        display: "block",
                    }}
                />
            </div>




            <div className="mt-4">
                <div className="mt-2 d-flex flex-column gap-2 m-2">
                    <NavLink to="/food-items" className="p-2">
                        <i className="bi bi-cup-hot-fill me-2"></i> Food Items
                    </NavLink>

                    <NavLink to="/menus" className="p-2 gap-2">
                        <i className="bi bi-fork-knife me-2"></i> Menus
                    </NavLink>

                    <NavLink to="/orders" className="p-2 d-block">
                        <i className="bi bi-card-list me-2"></i> My Cart
                    </NavLink>

                    <NavLink to="/users" className="p-2 d-block">
                        <i className="bi bi-people me-2"></i> My Orders
                    </NavLink>
                </div>
            </div>



            <div className="mt-auto p-3 bg-secondary text-white w-100">
                <i className="bi bi-box-arrow-right me-2"></i> Logout
            </div>
        </div>
    );
}

export default SideBar;
