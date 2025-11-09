interface EventItem {
  image: string
  title: string
  slug: string
  location: string
  date: string
  time: string
}

export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "React Summit Event 2025",
    slug: "react-summit-us-2025",
    location: "San Francisco, CA, USA",
    date: "2025-11-07",
    time: "9am"
  },
  {
    image: "/images/event2.png",
    title: "Next.js Conf Europe",
    slug: "nextjs-conf-europe-2025",
    location: "Berlin, Germany",
    date: "2025-06-14",
    time: "10am"
  },
  {
    image: "/images/event3.png",
    title: "TypeScript World Tour",
    slug: "typescript-world-tour-2025",
    location: "Tokyo, Japan",
    date: "2025-09-21",
    time: "1pm"
  },
  {
    image: "/images/event4.png",
    title: "Frontend Masters Live",
    slug: "frontend-masters-live-2025",
    location: "Austin, TX, USA",
    date: "2025-03-03",
    time: "2pm"
  },
  {
    image: "/images/event5.png",
    title: "Web Dev Future Expo",
    slug: "web-dev-future-expo-2025",
    location: "Toronto, Canada",
    date: "2025-12-11",
    time: "11am"
  }
]
