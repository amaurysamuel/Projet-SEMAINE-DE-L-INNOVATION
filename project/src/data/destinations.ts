import { Destination } from '../types';

export const destinations: Destination[] = [
  {
    id: "dest-1",
    name: "Costa Rica Rainforest Retreat",
    location: "Costa Rica",
    image: "https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg",
    ecoRating: 4.8,
    price: 1299,
    description: "Immerse yourself in the lush rainforests of Costa Rica with this eco-friendly retreat. Stay in sustainable lodges powered by renewable energy and explore the incredible biodiversity of this Central American paradise.",
    attractions: ["Manuel Antonio National Park", "Arenal Volcano", "Monteverde Cloud Forest", "Wildlife Sanctuaries"],
    ecoFeatures: ["Solar-powered accommodations", "Rainwater harvesting", "Farm-to-table dining", "Conservation programs"]
  },
  {
    id: "dest-2",
    name: "Norwegian Fjord Exploration",
    location: "Norway",
    image: "https://images.pexels.com/photos/290386/pexels-photo-290386.jpeg",
    ecoRating: 4.5,
    price: 1499,
    description: "Discover the breathtaking fjords of Norway on this low-carbon adventure. Travel by electric train and boat while staying in certified eco-friendly hotels that showcase Scandinavian sustainability.",
    attractions: ["Geirangerfjord", "Bergen Historic District", "Jostedalsbreen Glacier", "Trolltunga"],
    ecoFeatures: ["Electric transportation", "Zero-waste accommodations", "Local organic food", "Renewable energy use"]
  },
  {
    id: "dest-3",
    name: "New Zealand Wilderness Tour",
    location: "New Zealand",
    image: "https://images.pexels.com/photos/724949/pexels-photo-724949.jpeg",
    ecoRating: 4.6,
    price: 2299,
    description: "Experience the stunning wilderness of New Zealand with minimal environmental impact. This carefully planned tour showcases the country's natural beauty while supporting local conservation efforts.",
    attractions: ["Milford Sound", "Tongariro National Park", "Rotorua Geothermal Area", "Abel Tasman Coast"],
    ecoFeatures: ["Carbon offset program", "Native reforestation support", "Eco-certified lodging", "Responsible wildlife viewing"]
  },
  {
    id: "dest-4",
    name: "Thailand Eco Island Hopping",
    location: "Thailand",
    image: "https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg",
    ecoRating: 4.3,
    price: 1099,
    description: "Explore Thailand's beautiful islands with environmental consciousness. Stay in sustainable beachfront bungalows and participate in marine conservation activities during your island-hopping adventure.",
    attractions: ["Phi Phi Islands", "Similan Islands", "Krabi Coastline", "Marine Parks"],
    ecoFeatures: ["Plastic-free initiatives", "Marine conservation", "Community-based tourism", "Sustainable fishing practices"]
  },
  {
    id: "dest-5",
    name: "Japan Rural Experience",
    location: "Japan",
    image: "https://images.pexels.com/photos/402028/pexels-photo-402028.jpeg",
    ecoRating: 4.7,
    price: 1899,
    description: "Discover traditional Japanese countryside living with this immersive eco-tour. Stay in traditional farmhouses, learn ancient sustainable farming practices, and enjoy farm-to-table Japanese cuisine.",
    attractions: ["Rural Kyoto", "Japanese Alps", "Traditional Villages", "Ancient Temples"],
    ecoFeatures: ["Traditional architecture", "Organic farming experiences", "Cultural preservation", "Low-impact transportation"]
  },
  {
    id: "dest-6",
    name: "Galapagos Conservation Tour",
    location: "Ecuador",
    image: "https://images.pexels.com/photos/2973085/pexels-photo-2973085.jpeg",
    ecoRating: 4.9,
    price: 2599,
    description: "Visit the legendary Galapagos Islands with conservation as the focus. This carefully managed tour follows strict environmental guidelines while allowing you to witness incredible wildlife up close.",
    attractions: ["Giant Tortoises", "Marine Iguanas", "Blue-footed Boobies", "Pristine Beaches"],
    ecoFeatures: ["Scientific research support", "Limited group sizes", "Conservation entry fees", "Certified eco guides"]
  }
];