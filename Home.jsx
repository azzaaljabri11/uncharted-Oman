import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { FiSearch, FiChevronDown, FiMapPin } from "react-icons/fi"
import { FaStar } from "react-icons/fa"
import heroPhoto from "../../assets/oman.avif"
import villagePhoto from "../../assets/wakan.webp"
import culturePhoto from "../../assets/fort.jpg"
import museumPhoto from "../../assets/meuseum.jpg"
import restaurantPhoto from "../../assets/restaurant.webp"
import "./Home.css"


const places = [
    { id: 1, name: "Al Sidr Village", type: "Nature", region: "Ad Dakhiliyah", rating: 4.8, photo: villagePhoto },
    { id: 2, name: "Harat Al Areeq", type: "Culture", region: "Ash Sharqiyah South", rating: 4.7, photo: culturePhoto },
    { id: 3, name: "Beit Al Dhikra", type: "Museum", region: "Al Batinah South", rating: 4.7, photo: museumPhoto },
    { id: 4, name: "Sablat Batinah", type: "Restaurant", region: "Al Batinah North", rating: 4.6, photo: restaurantPhoto },
]

const regions = [
    "Muscat", "Dhofar", "Musandam", "Al Buraimi", "Ad Dakhiliyah", "Al Batinah North",
    "Al Batinah South", "Ash Sharqiyah North", "Ash Sharqiyah South", "Ad Dhahirah", "Al Wusta"
]


const preferences = ["Nature", "Culture & Heritage", "Museums", "Restaurants"]

export default function Home() {
    const navigate = useNavigate()
    const [search, setSearch] = useState("")
    const [region, setRegion] = useState("")
    const [preference, setPreference] = useState("")
    const [rating, setRating] = useState("")


    const handleExplore = (e) => {
        e.preventDefault()
        const params = new URLSearchParams()
        if (search) params.append("search", search)
        if (region) params.append("region", region)
        if (preference) params.append("preference", preference)
        if (rating) params.append("rating", rating)
        navigate("/explore?" + params.toString())
    }

    return (
        <div className="home-page">
            {/* Hero */}
            <div className="home-hero">
                <div className="hero-left">
                    <h1>Uncharted Oman:<br />Hidden Tourism Gems</h1>
                    <p>Hidden corners. Authentic stories. Unforgettable journeys. Explore extraordinary places beyond the usual routes.</p>

                    <form onSubmit={handleExplore}>
                        <div className="hero-search">
                            <FiSearch className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search places, regions or experiences..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <button type="submit" className="btn-main">Explore</button>
                        </div>

                        <div className="hero-filters">
                            <div className="hero-filter">
                                <label>REGION</label>
                                <select value={region} onChange={(e) => setRegion(e.target.value)}>
                                    <option value="">All governorates</option>
                                    {regions.map((r) => <option key={r} value={r}>{r}</option>)}
                                </select>
                                <FiChevronDown className="filter-arrow" />
                            </div>

                            <div className="hero-filter">
                                <label>PREFERENCE</label>
                                <select value={preference} onChange={(e) => setPreference(e.target.value)}>
                                    <option value="">All places</option>
                                    {preferences.map((p) => <option key={p} value={p}>{p}</option>)}
                                </select>
                                <FiChevronDown className="filter-arrow" />
                            </div>

                            <div className="hero-filter">
                                <label>REVIEWS</label>
                                <select value={rating} onChange={(e) => setRating(e.target.value)}>
                                    <option value="">Any rating</option>
                                    <option value="4.5">4.5 and above</option>
                                    <option value="4">4 and above</option>
                                    <option value="3">3 and above</option>
                                </select>
                                <FiChevronDown className="filter-arrow" />
                            </div>
                        </div>
                    </form>
                </div>

                <div className="hero-photo" style={{ backgroundImage: `url(${heroPhoto})` }}></div>
            </div>

            {/* Hidden treasures */}
            <h2 className="section-title">Hidden treasures worth exploring</h2>
            <p className="section-subtitle">Local gems, scenic escapes and memorable adventures.</p>

            <div className="places-grid">
                {places.map((place) => (
                    <Link to={"/place/" + place.id} className="place-card" key={place.id}>
                        <div className="place-photo">
                            <img src={place.photo} alt={place.name} />
                            <span className="place-type">{place.type}</span>
                        </div>
                        <div className="place-body">
                            <div className="place-top">
                                <h5>{place.name}</h5>
                                <span className="place-rating"><FaStar /> {place.rating}</span>
                            </div>
                            <span className="place-region"><FiMapPin /> {place.region}</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}