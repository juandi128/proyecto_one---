{/* Se imporata Header, Menu, Footer*/}

import Header from './Header';
import Menu from './Menu';

const Layout = ({ children }) => {
    return (
        <div className='container'>
            <Header />
            <Menu />
            <main>
                {children}
            </main>
        </div>
    );
};
export default Layout;

