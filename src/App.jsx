import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Apple,
  ArrowRight,
  Award,
  BatteryMedium,
  Bike,
  BottleWine,
  Camera,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Coins,
  Compass,
  Droplets,
  Flame,
  Gift,
  Home,
  Leaf,
  LocateFixed,
  MapPin,
  Navigation,
  PackageCheck,
  Recycle,
  ScanLine,
  Search,
  ShieldAlert,
  Sparkles,
  Star,
  TreePine,
  Trophy,
  Wifi,
  Zap,
} from "lucide-react";

const tabs = [
  { id: "home", label: "Home", icon: Home },
  { id: "scan", label: "Scan", icon: ScanLine },
  { id: "result", label: "Result", icon: PackageCheck },
  { id: "map", label: "Map", icon: MapPin },
  { id: "rewards", label: "Rewards", icon: Trophy },
];

const categories = [
  {
    title: "Recyclables",
    subtitle: "Bottles, cans, paper",
    icon: Recycle,
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    title: "Compost",
    subtitle: "Food scraps, leaves",
    icon: Apple,
    color: "bg-lime-50 text-lime-700 border-lime-200",
  },
  {
    title: "Landfill",
    subtitle: "Wrappers, foam, dust",
    icon: Flame,
    color: "bg-stone-100 text-stone-700 border-stone-200",
  },
  {
    title: "Special Care",
    subtitle: "Batteries, e-waste",
    icon: ShieldAlert,
    color: "bg-amber-50 text-amber-700 border-amber-200",
  },
];

const journey = [
  { label: "Scan", icon: Camera, detail: "Point camera at an item" },
  { label: "Identify", icon: Sparkles, detail: "AI checks material and rules" },
  { label: "Drop", icon: MapPin, detail: "Find the closest correct bin" },
  { label: "Earn", icon: Coins, detail: "Collect green reward points" },
];

const recyclingPoints = [
  {
    name: "GreenPoint Station",
    type: "Plastic, cans, paper",
    distance: "0.2 mi",
    reward: "+12 pts",
    active: true,
  },
  {
    name: "City Library Drop Box",
    type: "Bottles and batteries",
    distance: "0.5 mi",
    reward: "+8 pts",
    active: false,
  },
  {
    name: "North Park Refill Hub",
    type: "PET #1 and HDPE #2",
    distance: "0.8 mi",
    reward: "+10 pts",
    active: false,
  },
];

const rewards = [
  { title: "Bottle verified", points: "+12", time: "Today" },
  { title: "Paper batch", points: "+7", time: "Yesterday" },
  { title: "Weekly streak", points: "+25", time: "2 days ago" },
];

function App() {
  const [activeTab, setActiveTab] = useState("home");
  const activeIndex = tabs.findIndex((tab) => tab.id === activeTab);

  const screen = useMemo(() => {
    const props = { setActiveTab };
    return {
      home: <HomeScreen {...props} />,
      scan: <ScanScreen {...props} />,
      result: <ResultScreen {...props} />,
      map: <MapScreen {...props} />,
      rewards: <RewardsScreen {...props} />,
    }[activeTab];
  }, [activeTab]);

  return (
    <main className="min-h-screen overflow-hidden bg-paper">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-5 py-6 lg:grid lg:grid-cols-[1fr_430px] lg:items-center lg:gap-10 lg:px-8">
        <section className="flex min-h-[620px] flex-col justify-center">
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-sm shadow-emerald-900/20">
              <Leaf size={24} aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
                SAT102 app mock-up
              </p>
              <h1 className="text-4xl font-semibold tracking-normal text-ink md:text-5xl">
                EcoSort
              </h1>
            </div>
          </div>

          <div className="max-w-3xl">
            <p className="text-2xl font-semibold leading-tight text-ink md:text-4xl">
              An AI garbage sorting assistant that turns a quick scan into the
              right bin, nearby drop-off guidance, and green reward points.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-7 text-stone-600 md:text-lg">
              Built for campus, apartment, and city recycling moments where
              people hesitate for a second and contamination starts.
            </p>
          </div>

          <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
            {journey.map((item, index) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setActiveTab(tabs[Math.min(index + 1, 4)].id)}
                className="group flex items-center gap-4 rounded-lg border border-stone-200 bg-white/80 p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-stone-700 group-hover:bg-emerald-100 group-hover:text-emerald-700">
                  <item.icon size={21} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">
                    {index + 1}. {item.label}
                  </span>
                  <span className="mt-1 block text-sm leading-5 text-stone-600">
                    {item.detail}
                  </span>
                </span>
                <ChevronRight
                  className="ml-auto text-stone-300 group-hover:text-emerald-500"
                  size={18}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>

          <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-4">
            {categories.map((category) => (
              <div
                key={category.title}
                className={`rounded-lg border p-4 ${category.color}`}
              >
                <category.icon size={23} aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold">{category.title}</p>
                <p className="mt-1 text-xs leading-5 opacity-80">
                  {category.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex justify-center lg:justify-end">
          <PhoneFrame activeTab={activeTab} setActiveTab={setActiveTab}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: activeIndex > 1 ? 18 : -18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: activeIndex > 1 ? -18 : 18 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="h-full"
              >
                {screen}
              </motion.div>
            </AnimatePresence>
          </PhoneFrame>
        </section>
      </div>
    </main>
  );
}

function PhoneFrame({ activeTab, setActiveTab, children }) {
  return (
    <div className="relative h-[780px] max-h-[calc(100vh-2rem)] w-[390px] max-w-[92vw] rounded-[2.2rem] bg-[#101714] p-3 shadow-2xl shadow-stone-950/25">
      <div className="absolute left-1/2 top-3 z-20 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-[#101714]" />
      <div className="flex h-full flex-col overflow-hidden rounded-[1.7rem] bg-[#f7f6f1]">
        <div className="flex h-12 shrink-0 items-center justify-between px-6 pt-3 text-[12px] font-semibold text-ink">
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            <Wifi size={15} aria-hidden="true" />
            <BatteryMedium size={17} aria-hidden="true" />
          </div>
        </div>
        <div className="phone-scroll flex-1 overflow-y-auto px-4 pb-4">
          {children}
        </div>
        <nav className="grid h-[76px] shrink-0 grid-cols-5 border-t border-stone-200 bg-white px-2 pb-2 pt-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 rounded-lg text-[11px] font-semibold transition focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-sm shadow-emerald-900/20"
                    : "text-stone-500 hover:bg-stone-100 hover:text-ink"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                <tab.icon size={19} strokeWidth={2.2} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

function ScreenHeader({ eyebrow, title, action }) {
  return (
    <header className="mb-4 flex items-start justify-between gap-3">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
          {eyebrow}
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-normal text-ink">
          {title}
        </h2>
      </div>
      {action}
    </header>
  );
}

function HomeScreen({ setActiveTab }) {
  return (
    <div className="pb-1">
      <ScreenHeader
        eyebrow="EcoSort"
        title="Sort smarter today"
        action={
          <div className="flex items-center gap-1 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-emerald-700 shadow-sm">
            <Coins size={16} aria-hidden="true" />
            1,280
          </div>
        }
      />

      <section className="rounded-lg bg-ink p-5 text-white shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/12 text-emerald-200">
            <Sparkles size={23} aria-hidden="true" />
          </div>
          <div>
            <p className="text-xl font-semibold leading-tight">
              Snap an item, get the exact bin, earn points.
            </p>
            <p className="mt-2 text-sm leading-6 text-stone-200">
              EcoSort reduces recycling mistakes with instant AI sorting and
              location-aware guidance.
            </p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("scan")}
            className="flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-white"
          >
            <Camera size={17} aria-hidden="true" />
            Start scan
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("map")}
            className="flex items-center justify-center gap-2 rounded-lg bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/16 focus:outline-none focus:ring-2 focus:ring-white"
          >
            <MapPin size={17} aria-hidden="true" />
            Nearby bins
          </button>
        </div>
      </section>

      <section className="mt-4">
        <h3 className="text-sm font-semibold text-ink">User journey</h3>
        <div className="mt-3 space-y-2">
          {journey.map((item, index) => (
            <button
              key={item.label}
              type="button"
              onClick={() =>
                setActiveTab(["scan", "result", "map", "rewards"][index])
              }
              className="flex w-full items-center gap-3 rounded-lg bg-white p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <item.icon size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-ink">
                  {item.label}
                </span>
                <span className="block truncate text-xs text-stone-500">
                  {item.detail}
                </span>
              </span>
              <ArrowRight
                className="ml-auto text-stone-300"
                size={17}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </section>

      <section className="mt-4">
        <h3 className="text-sm font-semibold text-ink">Waste categories</h3>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {categories.map((category) => (
            <div
              key={category.title}
              className={`rounded-lg border p-3 ${category.color}`}
            >
              <category.icon size={20} aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold">{category.title}</p>
              <p className="mt-1 text-xs leading-4 opacity-80">
                {category.subtitle}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ScanScreen({ setActiveTab }) {
  return (
    <div>
      <ScreenHeader
        eyebrow="Camera"
        title="Scan waste"
        action={
          <button
            type="button"
            className="rounded-lg bg-white p-2 text-stone-600 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            aria-label="Search item manually"
          >
            <Search size={20} aria-hidden="true" />
          </button>
        }
      />

      <section className="relative h-[472px] overflow-hidden rounded-lg bg-stone-950 shadow-sm">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#0f271c_0%,#153a2c_38%,#283238_72%,#111827_100%)]" />
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.11)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.11)_1px,transparent_1px)] [background-size:38px_38px]" />
        <motion.div
          className="absolute left-7 right-7 top-24 h-[2px] rounded-full bg-emerald-300 shadow-[0_0_20px_rgba(110,231,183,0.95)]"
          animate={{ y: [0, 240, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="absolute left-1/2 top-36 h-56 w-28 -translate-x-1/2 rotate-[-10deg] rounded-[28px] border border-emerald-100/80 bg-cyan-100/18 shadow-2xl shadow-cyan-200/20 backdrop-blur-[1px]">
          <div className="absolute left-4 right-4 top-5 h-8 rounded-full bg-white/25" />
          <div className="absolute bottom-7 left-1/2 h-20 w-12 -translate-x-1/2 rounded-full border border-white/30 bg-white/12" />
        </div>

        <div className="absolute left-16 right-16 top-28 h-72 rounded-lg border-2 border-emerald-300">
          <span className="absolute -left-1 -top-1 h-8 w-8 border-l-4 border-t-4 border-white" />
          <span className="absolute -right-1 -top-1 h-8 w-8 border-r-4 border-t-4 border-white" />
          <span className="absolute -bottom-1 -left-1 h-8 w-8 border-b-4 border-l-4 border-white" />
          <span className="absolute -bottom-1 -right-1 h-8 w-8 border-b-4 border-r-4 border-white" />
        </div>

        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
          <span className="flex items-center gap-2 rounded-lg bg-black/35 px-3 py-2 text-xs font-semibold text-white backdrop-blur">
            <CircleDot size={13} className="text-emerald-300" aria-hidden="true" />
            Live AI scan
          </span>
          <span className="rounded-lg bg-black/35 px-3 py-2 text-xs font-semibold text-white backdrop-blur">
            96% focus
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-white/94 p-3 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
              <BottleWine size={21} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">Plastic bottle detected</p>
              <p className="truncate text-xs text-stone-500">
                Hold steady for material confirmation
              </p>
            </div>
            <Sparkles className="ml-auto text-emerald-500" size={18} aria-hidden="true" />
          </div>
        </div>
      </section>

      <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <button
          type="button"
          className="rounded-lg bg-white px-4 py-3 text-sm font-semibold text-stone-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          Flash
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("result")}
          className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-emerald-600 text-white shadow-lg shadow-emerald-900/20 transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          aria-label="Analyze scan"
        >
          <Camera size={28} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="rounded-lg bg-white px-4 py-3 text-sm font-semibold text-stone-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          Upload
        </button>
      </div>
    </div>
  );
}

function ResultScreen({ setActiveTab }) {
  return (
    <div>
      <ScreenHeader
        eyebrow="AI result"
        title="Plastic Bottle"
        action={
          <div className="rounded-lg bg-emerald-100 px-3 py-2 text-sm font-semibold text-emerald-700">
            96%
          </div>
        }
      />

      <section className="rounded-lg bg-white p-4 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700">
            <BottleWine size={42} aria-hidden="true" />
          </div>
          <div>
            <p className="text-lg font-semibold text-ink">Recyclable plastic</p>
            <p className="mt-1 text-sm leading-6 text-stone-600">
              PET #1 bottle accepted in standard blue-bin recycling after a
              quick rinse.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            ["Material", "PET #1"],
            ["Bin", "Blue"],
            ["Reward", "+12 pts"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg bg-stone-50 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-400">
                {label}
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4 rounded-lg bg-emerald-50 p-4 text-emerald-950">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <CheckCircle2 size={18} className="text-emerald-600" aria-hidden="true" />
          Sorting instructions
        </h3>
        <div className="mt-3 space-y-2 text-sm leading-6">
          <Instruction icon={Droplets} text="Empty liquid and rinse once." />
          <Instruction icon={BottleWine} text="Keep cap attached when possible." />
          <Instruction icon={Recycle} text="Place in plastics recycling." />
        </div>
      </section>

      <section className="mt-4 rounded-lg bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-ink">Closest drop-off</p>
            <p className="mt-1 text-xs text-stone-500">
              GreenPoint Station, 0.2 mi
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
            <Navigation size={20} aria-hidden="true" />
          </div>
        </div>
      </section>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setActiveTab("map")}
          className="flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <MapPin size={17} aria-hidden="true" />
          View map
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("rewards")}
          className="flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <Coins size={17} aria-hidden="true" />
          Claim
        </button>
      </div>
    </div>
  );
}

function Instruction({ icon: Icon, text }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-700">
        <Icon size={17} aria-hidden="true" />
      </span>
      <span>{text}</span>
    </div>
  );
}

function MapScreen({ setActiveTab }) {
  return (
    <div>
      <ScreenHeader
        eyebrow="Nearby"
        title="Recycling points"
        action={
          <button
            type="button"
            className="rounded-lg bg-white p-2 text-emerald-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            aria-label="Locate me"
          >
            <LocateFixed size={20} aria-hidden="true" />
          </button>
        }
      />

      <section className="relative h-[330px] overflow-hidden rounded-lg border border-stone-200 bg-[#dfe9df] shadow-sm">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0_46%,rgba(255,255,255,.55)_46%_54%,transparent_54%),linear-gradient(0deg,transparent_0_42%,rgba(255,255,255,.5)_42%_49%,transparent_49%)]" />
        <div className="absolute left-[-18%] top-[58%] h-7 w-[140%] -rotate-12 rounded-full bg-white/80" />
        <div className="absolute left-[30%] top-[-10%] h-[120%] w-8 rotate-12 rounded-full bg-white/70" />
        <div className="absolute right-[-18%] top-[22%] h-8 w-[92%] rotate-[32deg] rounded-full bg-white/65" />

        <div className="absolute left-8 top-12 rounded-lg bg-emerald-200/70 px-4 py-3 text-xs font-semibold text-emerald-900">
          Campus Garden
        </div>
        <div className="absolute bottom-7 right-8 rounded-lg bg-sky-200/80 px-4 py-3 text-xs font-semibold text-sky-900">
          Library
        </div>

        <MapMarker className="left-[53%] top-[47%]" active label="0.2 mi" />
        <MapMarker className="left-[27%] top-[62%]" label="0.5 mi" />
        <MapMarker className="left-[70%] top-[25%]" label="0.8 mi" />

        <div className="absolute left-[47%] top-[59%] flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-ink text-white shadow-lg">
          <Compass size={17} aria-hidden="true" />
        </div>
      </section>

      <section className="mt-4 space-y-3">
        {recyclingPoints.map((point) => (
          <button
            key={point.name}
            type="button"
            onClick={() => point.active && setActiveTab("rewards")}
            className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left shadow-sm transition focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
              point.active
                ? "border-emerald-200 bg-white"
                : "border-transparent bg-white/75"
            }`}
          >
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                point.active
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-stone-100 text-stone-500"
              }`}
            >
              <MapPin size={19} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-ink">
                {point.name}
              </span>
              <span className="block truncate text-xs text-stone-500">
                {point.type}
              </span>
            </span>
            <span className="ml-auto text-right">
              <span className="block text-sm font-semibold text-ink">
                {point.distance}
              </span>
              <span className="block text-xs font-semibold text-emerald-600">
                {point.reward}
              </span>
            </span>
          </button>
        ))}
      </section>
    </div>
  );
}

function MapMarker({ className, active = false, label }) {
  return (
    <div className={`absolute ${className}`}>
      <motion.div
        className={`flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white shadow-lg ${
          active ? "bg-emerald-600 text-white" : "bg-white text-emerald-700"
        }`}
        animate={active ? { scale: [1, 1.08, 1] } : undefined}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <MapPin size={20} aria-hidden="true" />
      </motion.div>
      <span className="absolute left-5 top-6 rounded-lg bg-white px-2 py-1 text-[11px] font-semibold text-ink shadow-sm">
        {label}
      </span>
    </div>
  );
}

function RewardsScreen({ setActiveTab }) {
  return (
    <div>
      <ScreenHeader
        eyebrow="Rewards"
        title="Green points"
        action={
          <button
            type="button"
            className="rounded-lg bg-white p-2 text-amber-600 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            aria-label="View reward shop"
          >
            <Gift size={20} aria-hidden="true" />
          </button>
        }
      />

      <section className="rounded-lg bg-emerald-600 p-5 text-white shadow-sm shadow-emerald-900/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-100">Balance</p>
            <p className="mt-1 text-4xl font-semibold tracking-normal">1,280</p>
          </div>
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white/15">
            <div className="absolute inset-2 rounded-full border-[8px] border-white/20" />
            <div className="absolute inset-2 rounded-full border-[8px] border-b-amber-300 border-l-white/20 border-r-amber-300 border-t-amber-300" />
            <TreePine size={34} aria-hidden="true" />
          </div>
        </div>
        <div className="mt-5 rounded-lg bg-white/12 p-3">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span>Level 4: Green Builder</span>
            <span>72%</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/20">
            <motion.div
              className="h-full rounded-full bg-amber-300"
              initial={{ width: "28%" }}
              animate={{ width: "72%" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>
      </section>

      <section className="mt-4 grid grid-cols-3 gap-3">
        {[
          { icon: Star, label: "7 day", value: "streak" },
          { icon: Bike, label: "2.4 kg", value: "saved" },
          { icon: Award, label: "18", value: "badges" },
        ].map((stat) => (
          <div key={stat.value} className="rounded-lg bg-white p-3 text-center shadow-sm">
            <stat.icon
              className="mx-auto text-emerald-600"
              size={20}
              aria-hidden="true"
            />
            <p className="mt-2 text-sm font-semibold text-ink">{stat.label}</p>
            <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-stone-400">
              {stat.value}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-4 rounded-lg bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-ink">Recent activity</h3>
          <Zap size={17} className="text-amber-500" aria-hidden="true" />
        </div>
        <div className="space-y-3">
          {rewards.map((reward) => (
            <div key={reward.title} className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <CheckCircle2 size={17} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">
                  {reward.title}
                </p>
                <p className="text-xs text-stone-500">{reward.time}</p>
              </div>
              <p className="ml-auto text-sm font-semibold text-emerald-600">
                {reward.points}
              </p>
            </div>
          ))}
        </div>
      </section>

      <button
        type="button"
        onClick={() => setActiveTab("scan")}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
      >
        <Camera size={17} aria-hidden="true" />
        Scan another item
      </button>
    </div>
  );
}

export default App;
