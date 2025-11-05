import mobile from './assets/images/image-hero-mobile.png';
import desktop from './assets/images/image-hero-desktop.png';
import audiophile from './assets/images/client-audiophile.svg';
import databiz from './assets/images/client-databiz.svg';
import maker from './assets/images/client-maker.svg';
import meet from './assets/images/client-meet.svg';
import logo from './assets/images/logo.svg';
import chevronDown from './assets/images/icon-arrow-down.svg';
import menuOpen from './assets/images/icon-menu.svg';
export default function App() {
  return (
    <>

      <header className='p-5 flex items-center justify-between '>

        <div>
          <img src={logo} alt="" />

          <nav className='navbar open'>
            <div>
              <button>Features <img src={chevronDown} alt="" /></button>
            </div>
            <div>
              <button>Company <img src={chevronDown} alt="" /></button>
            </div>
            <div>
              <button>Careers</button>
            </div>
            <div>
              <button>About</button>
            </div>

          
          </nav>
        </div>

        <div className=''>
            <button>
              <img src={menuOpen} alt="" />
            </button>
            
        </div>
        <div className='hidden lg:block'>
            <button>Login</button>
            <button>Register</button>
        </div>

      </header>

      <section className='flex flex-col-reverse py-20 md:grid md:gap-10 md:grid-cols-2 
        md:place-items-center max-w-4xl lg:max-w-5xl md:mx-auto '>

        <article className='text-center md:text-left px-5 xl:px-0
          mt-10 md:mt-0 '>
          <h1 className='font-bold text-4xl lg:text-6xl xl:text-7xl mb-5'>Make remote work</h1>
          <p className='mb-5'>Get your team in sync, no matter your location. Streamline processes, 
            create team rituals, and watch productivity soar.
          </p>
          <button className='bg-black rounded-lg shadow text-white
          font-bold hover:opacity-75 transition-all duration-150
          pt-3 pb-3 px-6'>
            Learn more
          </button>

          <ul className='grid grid-cols-4 gap-1 mt-10 place-items-center md:place-items-start '>
            <li><img src={databiz} alt="" className='w-16 md:w-24' /></li>
            <li><img src={audiophile} alt="" className='w-16 md:w-24' /></li>
            <li><img src={meet} alt="" className='w-16 md:w-24' /></li>
            <li><img src={maker} alt="" className='w-16 md:w-24' /></li>
          </ul>
        </article>

        <article>
          <picture>
            <source media="(min-width:768px )" srcset={desktop} />
            <img src={mobile} alt="" className='w-full' />
          </picture>
        </article>
      </section>
    </>
  )
}