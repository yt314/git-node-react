import { Outlet } from "react-router-dom";
import Header from "./Header";

const Layout = () => {


    return (
        <div>
            <Header />
            <Outlet />
            <div className="flex gap-8 h-5rem w-full bottom-0 left-0 right-0 fixed text-2xl z-0" style={{ backgroundColor: '#f7f6f2', justifyContent: 'center' }}>
                <p> Yehudit & Rivky </p>
                <p> כל הזכויות שמורות © 2025 </p>
            </div>
            <div className="h-6rem"></div>
        </div>
    );
}

export default Layout;
