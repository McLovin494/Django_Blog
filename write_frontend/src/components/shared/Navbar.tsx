import { Link } from 'react-router-dom';
import { Button } from '../ui/button';

const Navbar = () => {
    return (
        <div className=' h-14 flex items-center justify-between'>
            <Link to={'/'} className='text-lg font-bold'>Write.</Link>
            <div className='text-sm space-x-5'>
                <Link to={'/'}>
                    Home

                </Link>
                <Link to={'/'}>
                    Features

                </Link>
                <Link to={'/'}>
                    Pricing

                </Link>

                <Link to={'/'}>
                    Blog

                </Link>
            </div>
            <Button>Get Started</Button>
        </div>
    );
}

export default Navbar;
