import { FaPhoneVolume } from "react-icons/fa6";

const Footer = () => {
    return (

        <>
            <footer className="bg-sky-600 text-white relative overflow-hidden mt-10">

               
                <div className="absolute top-0 right-0 w-80 h-80 border border-sky-400 rounded-full opacity-30"></div>
                <div className="absolute top-10 right-10 w-60 h-60 border border-sky-400 rounded-full opacity-20"></div>

                <div className="max-w-7xl mx-auto px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

                
                    <div>
                        <h1 className="text-5xl font-bold mb-8">MegaMart</h1>

                        <h2 className="text-xl font-semibold mb-4">Contact Us</h2>

                        <div className="space-y-5">

                            <div className="flex items-start gap-3">
                                <div className="text-2xl">
                                    <FaPhoneVolume  className="text-red-500"/>
                                </div>

                                <div>
                                    <p className="text-lg">Whats App</p>
                                    <p className="text-sm">+1 202-918-2132</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="text-2xl">☎️</div>

                                <div>
                                    <p className="text-lg">Call Us</p>
                                    <p className="text-sm">+1 202-918-2132</p>
                                </div>
                            </div>
                        </div>

                        
                        <div className="mt-8">
                            <h2 className="text-xl font-semibold mb-4">
                                Download App
                            </h2>

                            <div className="flex gap-4">
                                <img
                                    src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                                    alt="App Store"
                                    className="w-36"
                                />

                                <img
                                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                                    alt="Google Play"
                                    className="w-40"
                                />
                            </div>
                        </div>
                    </div>
                
                    <div>
                        <h2 className="text-2xl font-semibold mb-6 border-b border-white inline-block pb-2">
                            Most Popular Categories
                        </h2>

                        <ul className="space-y-4 text-lg">
                            <li>Staples</li>
                            <li>Beverages</li>
                            <li>Personal Care</li>
                            <li>Home Care</li>
                            <li>Baby Care</li>
                            <li>Vegetables & Fruits</li>
                            <li>Snacks & Foods</li>
                            <li>Dairy & Bakery</li>
                        </ul>
                    </div>

                
                    <div>
                        <h2 className="text-2xl font-semibold mb-6 border-b border-white inline-block pb-2">
                            Customer Services
                        </h2>

                        <ul className="space-y-4 text-lg">
                            <li>About Us</li>
                            <li>Terms & Conditions</li>
                            <li>FAQ</li>
                            <li>Privacy Policy</li>
                            <li>E-waste Policy</li>
                            <li>Cancellation & Return Policy</li>
                        </ul>
                    </div>
                </div>

        
                <div className="border-t border-sky-400 py-5 text-center text-lg">
                    © {new Date().getFullYear()}All rights reserved. Reliance Retail Ltd.
                </div>
            </footer>
        </>

    )
}

export default Footer