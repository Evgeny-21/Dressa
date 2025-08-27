"use client";
import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star, Sparkles, ShoppingBag, CalendarCheck2, ChevronRight, X,
  Filter, Shirt, Gem, Users, Phone, Mail, MapPin, Heart
} from "lucide-react";

const bg = "bg-[#F7F2EA]";
const ink = "text-[#0F0F0F]";
const gold = "text-[#C9A15B]";
const goldBg = "bg-[#C9A15B]";
const soft = "text-[#6A6A6A]";

const PRODUCTS = [
  { id: "dress-classic-black", title: "Черное вечернее платье", brand: "Maison Lumière", type: "Женский образ", category: "Платья", colors: ["Черный"], sizes: ["XS","S","M"], pricePer3: 6500, pricePer7: 9900, event: "Гала-вечер", rating: 4.9, cover: "https://images.unsplash.com/photo-1520975682031-ae5b2baa05a0?q=80&w=1600&auto=format&fit=crop" },
  { id: "suit-tux-classic", title: "Смокинг классический", brand: "Noir Atelier", type: "Мужской образ", category: "Костюмы", colors: ["Черный"], sizes: ["46","48","50","52"], pricePer3: 7200, pricePer7: 11500, event: "Свадьба", rating: 4.8, cover: "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1600&auto=format&fit=crop" },
  { id: "set-golden-duo", title: "Парный золотой сет", brand: "DRESSA Curations", type: "Парный образ", category: "Парные", colors: ["Золото","Слоновая кость"], sizes: ["S/M + 48/50"], pricePer3: 13900, pricePer7: 19800, event: "Юбилей / Вечеринка", rating: 5, cover: "https://images.unsplash.com/photo-1618220179428-22790b1b2d2d?q=80&w=1600&auto=format&fit=crop" },
  { id: "dress-satin-champagne", title: "Атлас шампань", brand: "Étoile Privée", type: "Женский образ", category: "Платья", colors: ["Шампань"], sizes: ["S","M","L"], pricePer3: 5600, pricePer7: 9200, event: "Свадьба", rating: 4.7, cover: "https://images.unsplash.com/photo-1520975172048-c8b0a58a9f62?q=80&w=1600&auto=format&fit=crop" },
  { id: "suit-beige-modern", title: "Бежевый костюм", brand: "Casa Milano", type: "Мужской образ", category: "Костюмы", colors: ["Бежевый"], sizes: ["46","48","50"], pricePer3: 5800, pricePer7: 9300, event: "Бизнес-событие", rating: 4.6, cover: "https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=1600&auto=format&fit=crop" },
  { id: "dress-red-satin", title: "Красное атласное", brand: "Vert Rouge", type: "Женский образ", category: "Платья", colors: ["Красный"], sizes: ["XS","S","M"], pricePer3: 6100, pricePer7: 9800, event: "Вечеринка", rating: 4.8, cover: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop" },
];

const EVENTS = ["Свадьба","Гала-вечер","Выпускной","Деловое событие","Вечеринка","Фотосессия"];
const currency = (n) => n.toLocaleString("ru-RU") + " ₽";

function useFilters() {
  const [query, setQuery] = useState("");
  const [event, setEvent] = useState("Все");
  const [type, setType] = useState("Все");
  const [color, setColor] = useState("Все");
  return { query, setQuery, event, setEvent, type, setType, color, setColor };
}

export default function DressaApp() {
  const [route, setRoute] = useState({ name: "home" });
  const [fav, setFav] = useState(new Set());
  const [booking, setBooking] = useState(null);
  const go = (name, params = {}) => setRoute({ name, ...params });
  return (
    <div className={`${bg} min-h-screen ${ink} antialiased`}>
      <Header go={go} />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24 pt-6">
        <AnimatePresence mode="wait">
          {route.name === "home" && <Home key="home" go={go} />}
          {route.name === "catalog" && (<Catalog key="catalog" go={go} fav={fav} setFav={setFav} setBooking={setBooking} />)}
          {route.name === "product" && (<Product key={`product-${route.id}`} id={route.id} go={go} fav={fav} setFav={setFav} setBooking={setBooking} />)}
          {route.name === "how" && <HowItWorks key="how" />}
          {route.name === "lend" && <Lend key="lend" />}
          {route.name === "contacts" && <Contacts key="contacts" />}
        </AnimatePresence>
      </main>
      <Footer />
      <BookingModal booking={booking} onClose={() => setBooking(null)} />
    </div>
  );
}

function Header({ go }) {
  return (
    <div className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/80 border-b border-black/5">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center gap-2 cursor-pointer select-none" onClick={() => go("home")}>
          <span className="font-black tracking-widest text-xl">DRESSA</span>
          <span className={`${gold} hidden sm:inline font-medium`}>luxury rental</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a className="hover:opacity-70 cursor-pointer" onClick={() => go("catalog")}>Каталог</a>
          <a className="hover:opacity-70 cursor-pointer" onClick={() => go("how")}>Как это работает</a>
          <a className="hover:opacity-70 cursor-pointer" onClick={() => go("lend")}>Сдать наряд</a>
          <a className="hover:opacity-70 cursor-pointer" onClick={() => go("contacts")}>Контакты</a>
        </nav>
        <button onClick={() => go("catalog")} className={`${goldBg} text-white rounded-2xl px-4 py-2 text-sm shadow hover:shadow-lg transition`}>Выбрать образ</button>
      </div>
    </div>
  );
}

function Home({ go }) {
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }} className="space-y-16">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#EDE3D3] to-[#FAF7F2]">
        <div className="grid lg:grid-cols-2">
          <div className="p-10 lg:p-16">
            <h1 className="text-4xl lg:text-6xl font-serif leading-tight">
              Лучше тысячи образов,<br /> чем тысячи замороженные в шкафу
            </h1>
            <p className={`${soft} mt-5 max-w-xl text-lg`}>Твои моменты — твой стиль. DRESSA откроет гардероб без границ.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => go("catalog")} className="px-5 py-3 rounded-2xl bg-black text-white flex items-center gap-2">
                <Sparkles size={18} /> Выбрать наряд
              </button>
              <button onClick={() => go("lend")} className="px-5 py-3 rounded-2xl border border-black/10 bg-white">
                Сдать наряд
              </button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2"><Star className={gold} size={18}/> 4.9/5 по отзывам</div>
              <div className="flex items-center gap-2"><CalendarCheck2 className={gold} size={18}/> Удобное бронирование</div>
            </div>
          </div>
          <div className="relative min-h-[420px]">
            <img className="absolute inset-0 h-full w-full object-cover" alt="Luxury hero" src="https://images.unsplash.com/photo-1519744346366-3f87f6f8fdf8?q=80&w=1600&auto=format&fit=crop" />
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl lg:text-3xl font-serif mb-6">Моменты с DRESSA</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { t: "Свадьба", img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce372?q=80&w=1200&auto=format&fit=crop" },
            { t: "Гала-вечер", img: "https://images.unsplash.com/photo-1543951895-56f7f7f3f6b9?q=80&w=1200&auto=format&fit=crop" },
            { t: "Выпускной", img: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=1200&auto=format&fit=crop" },
            { t: "Бизнес", img: "https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=1200&auto=format&fit=crop" },
          ].map((m) => (
            <div key={m.t} className="relative overflow-hidden rounded-3xl group">
              <img src={m.img} alt={m.t} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute bottom-0 p-4 text-white font-medium flex items-center gap-2">
                <Sparkles size={18}/> {m.t}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl lg:text-3xl font-serif mb-6">Выбор недели</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.slice(0, 6).map((p) => (
            <CardProduct key={p.id} p={p} onClick={() => go("product", { id: p.id })} />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <button onClick={() => go("catalog")} className="inline-flex items-center gap-2 rounded-2xl border border-black/10 px-5 py-3">
            Смотреть весь каталог <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="rounded-3xl p-8 lg:p-12 bg-white border border-black/5 grid lg:grid-cols-3 gap-8">
        {[
          { icon: <Gem />, title: "Уникальные образы", text: "Премиальные и авторские вещи для особых моментов." },
          { icon: <Shirt />, title: "Гардероб без границ", text: "Наряды для событий, а не для шкафа." },
          { icon: <Users />, title: "Образы М/Ж и пары", text: "Женские, мужские и парные подборки — сочетай легко." },
        ].map((i) => (
          <div key={i.title} className="flex gap-4 items-start">
            <div className={`${goldBg} text-white p-3 rounded-2xl shadow`}>{i.icon}</div>
            <div>
              <div className="font-semibold mb-1">{i.title}</div>
              <div className={`${soft}`}>{i.text}</div>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

function Catalog({ go, fav, setFav, setBooking }) {
  const f = useFilters();
  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) =>
      (f.event === "Все" || p.event === f.event || (f.event === "Деловое событие" && p.event === "Бизнес-событие")) &&
      (f.type === "Все" || p.type === f.type) &&
      (f.color === "Все" || p.colors.includes(f.color)) &&
      (f.query === "" || p.title.toLowerCase().includes(f.query.toLowerCase()) || p.brand.toLowerCase().includes(f.query.toLowerCase()))
    );
  }, [f.event, f.type, f.color, f.query]);

  const toggleFav = (id) => setFav((prev) => { const next = new Set(prev); next.has(id) ? next.delete(id) : next.add(id); return next; });

  return (
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="text-3xl font-serif">Каталог</h1>
          <p className={`${soft}`}>Большой выбор достойных нарядов для каждого момента</p>
        </div>
        <div className="flex items-center gap-2 text-sm"><Filter size={16}/> Фильтры</div>
      </div>

      <div className="grid md:grid-cols-4 gap-3 mb-6">
        <input placeholder="Поиск по названию или бренду" className="px-4 py-3 rounded-2xl bg-white border border-black/10" value={f.query} onChange={(e) => f.setQuery(e.target.value)} />
        <Select label="Событие" value={f.event} onChange={f.setEvent} options={["Все", ...EVENTS]} />
        <Select label="Тип" value={f.type} onChange={f.setType} options={["Все", "Женский образ", "Мужской образ", "Парный образ"]} />
        <Select label="Цвет" value={f.color} onChange={f.setColor} options={["Все", "Черный", "Бежевый", "Красный", "Шампань", "Золото", "Слоновая кость"]} />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <div key={p.id} className="relative">
            <CardProduct p={p} onClick={() => go("product", { id: p.id })} />
            <button title="В избранное" onClick={() => toggleFav(p.id)} className={`absolute top-3 right-3 rounded-full p-2 bg-white/90 border border-black/10 shadow ${fav.has(p.id) ? "" : "hover:scale-105"}`}>
              <Heart size={18} className={fav.has(p.id) ? "fill-red-500 text-red-500" : "text-black"} />
            </button>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (<div className="text-center py-20 ${soft}">Ничего не найдено. Попробуйте изменить фильтры.</div>)}
    </motion.section>
  );
}

function Product({ id, go, fav, setFav, setBooking }) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return <div>Не найдено</div>;
  const toggleFav = () => setFav((prev) => { const next = new Set(prev); next.has(p.id) ? next.delete(p.id) : next.add(p.id); return next; });

  return (
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="grid lg:grid-cols-2 gap-8">
        <div><img src={p.cover} alt={p.title} className="w-full h-[520px] object-cover rounded-3xl" /></div>
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-serif">{p.title}</h1>
              <div className={`${soft}`}>{p.brand} • {p.type} • {p.category}</div>
            </div>
            <button onClick={toggleFav} className="rounded-full p-2 bg白色 border border-black/10">
              <Heart size={18} className={"" + (fav.has(p.id) ? " fill-red-500 text-red-500" : " text-black")} />
            </button>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <PriceCard days={3} price={p.pricePer3} />
            <PriceCard days={7} price={p.pricePer7} />
          </div>
          <div className="mt-6">
            <div className="font-medium mb-2">Размеры</div>
            <div className="flex flex-wrap gap-2">
              {p.sizes.map((s) => (<span key={s} className="px-3 py-1.5 rounded-xl border border-black/10 bg-white text-sm">{s}</span>))}
            </div>
          </div>
          <div className="mt-8 flex gap-3">
            <button onClick={() => setBooking(p)} className="px-5 py-3 rounded-2xl bg-black text-white flex items-center gap-2"><CalendarCheck2 size={18}/> Забронировать</button>
            <button onClick={() => go("catalog")} className="px-5 py-3 rounded-2xl border border-black/10 bg-white">Назад в каталог</button>
          </div>
          <div className="mt-10">
            <div className="font-medium mb-2">Идеальные дополнения</div>
            <div className="flex gap-3 flex-wrap">
              {["Клатч жемчужный","Серьги капли","Туфли лакированные"].map((a) => (<span key={a} className="px-3 py-1.5 rounded--xl bg-white border border-black/10 text-sm">{a}</span>))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function HowItWorks() {
  const items = [
    { icon: <ShoppingBag />, title: "Выберите образ", text: "Каталог М/Ж и парных образов с точными фильтрами по событию." },
    { icon: <CalendarCheck2 />, title: "Бронирование", text: "Укажите даты — мы зарезервируем вещь и подготовим к выдаче." },
    { icon: <Sparkles />, title: "Ваш момент", text: "Наслаждайтесь событием, чувствуя себя на 100%." },
    { icon: <Shirt />, title: "Возврат", text: "Легкий возврат — чистку и уход берем на себя." },
  ];
  return (
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <h1 className="text-3xl font-serif mb-8">Как это работает</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((i) => (
          <div key={i.title} className="rounded-3xl bg-white border border-black/5 p-6">
            <div className={`${goldBg} w-10 h-10 rounded-2xl flex items-center justify-center text-white`}>{i.icon}</div>
            <div className="mt-4 font-semibold">{i.title}</div>
            <div className={`${soft} mt-1`}>{i.text}</div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

function Lend() {
  return (
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-3xl">
      <h1 className="text-3xl font-serif mb-2">Сдать наряд</h1>
      <p className={`${soft} mb-8`}>Ваши вещи могут жить чаще, чем раз в год. Отправьте заявку — куратор DRESSA свяжется с вами.</p>
      <form className="grid gap-4">
        <Input label="Имя" placeholder="Например, Анна" />
        <Input label="Email" placeholder="you@example.com" type="email" />
        <Input label="Телефон" placeholder="+381…" />
        <Input label="Бренд/название вещи" placeholder="Например, Atelier Amour" />
        <Input label="Ссылка на фото или загрузка (URL)" placeholder="https://…" />
        <Textarea label="Описание" placeholder="Материал, состояние, размер и т. д." />
        <button type="button" className="justify-self-start px-5 py-3 rounded-2xl bg-black text-white">Отправить заявку</button>
      </form>
    </motion.section>
  );
}

function Contacts() {
  return (
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-3xl">
      <h1 className="text-3xl font-serif mb-2">Контакты</h1>
      <p className={`${soft} mb-6`}>Свяжитесь с нами удобным способом — мы всегда на связи.</p>
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="rounded-3xl bg-white border border-black/5 p-6 flex items-center gap-3"><Phone size={18}/> +381 00 000 000</div>
        <div className="rounded-3xl bg-white border border-black/5 p-6 flex items-center gap-3"><Mail size={18}/> hello@dressa.app</div>
        <div className="rounded-3xl bg-white border border-black/5 p-6 flex items-center gap-3"><MapPin size={18}/> Belgrade, RS</div>
      </div>
    </motion.section>
  );
}

function CardProduct({ p, onClick }) {
  return (
    <div onClick={onClick} className="cursor-pointer rounded-3xl overflow-hidden bg-white border border-black/5 group">
      <div className="relative">
        <img src={p.cover} alt={p.title} className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs bg-white/90 border border-black/10">{p.event}</div>
      </div>
      <div className="p-4">
        <div className="font-medium">{p.title}</div>
        <div className="text-sm ${soft}">{p.brand}</div>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm"><span className="font-semibold">{currency(p.pricePer3)}</span> / 3 дня</div>
          <div className="flex items-center gap-1 text-sm"><Star size={16} className={gold}/> {p.rating}</div>
        </div>
      </div>
    </div>
  );
}

function PriceCard({ days, price }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-4">
      <div className="text-sm ${soft}">{days} дня</div>
      <div className="text-xl font-semibold">{currency(price)}</div>
      <div className="text-xs ${soft}">Доставка и чистка отдельно</div>
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <label className="block">
      <div className="text-xs ${soft} mb-1">{label}</div>
      <select className="w-full px-4 py-3 rounded-2xl bg-white border border-black/10" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (<option key={o} value={o}>{o}</option>))}
      </select>
    </label>
  );
}

function Input({ label, ...props }) {
  return (
    <label className="block">
      <div className="text-xs ${soft} mb-1">{label}</div>
      <input {...props} className="w-full px-4 py-3 rounded-2xl bg-white border border-black/10" />
    </label>
  );
}

function Textarea({ label, ...props }) {
  return (
    <label className="block">
      <div className="text-xs ${soft} mb-1">{label}</div>
      <textarea {...props} rows={5} className="w-full px-4 py-3 rounded-2xl bg-white border border-black/10" />
    </label>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t border-black/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-black tracking-widest">DRESSA</span>
          <span className={`${gold} hidden sm:inline`}>лучше тысячи образов</span>
        </div>
        <div className={`${soft}`}>© {new Date().getFullYear()} DRESSA. Все права защищены.</div>
      </div>
    </footer>
  );
}

function BookingModal({ booking, onClose }) {
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  if (!booking) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="w-full max-w-lg rounded-3xl bg-white p-6 relative">
          <button onClick={onClose} className="absolute right-4 top-4 p-2 rounded-full bg-black/5"><X size={16}/></button>
          <div className="flex items-start gap-4">
            <img src={booking.cover} alt={booking.title} className="w-24 h-24 object-cover rounded-2xl" />
            <div>
              <div className="font-semibold">{booking.title}</div>
              <div className={`${soft} text-sm`}>{booking.brand}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-4">
            <label className="block text-sm">Дата начала
              <input type="date" value={dateFrom} onChange={(e)=>setDateFrom(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-xl border border-black/10" />
            </label>
            <label className="block text-sm">Дата конца
              <input type="date" value={dateTo} onChange={(e)=>setDateTo(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-xl border border-black/10" />
            </label>
            <label className="block text-sm col-span-2">Имя
              <input value={name} onChange={(e)=>setName(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-xl border border-black/10" />
            </label>
            <label className="block text-sm col-span-2">Email
              <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-xl border border-black/10" />
            </label>
          </div>
          <button onClick={onClose} className="mt-5 w-full px-5 py-3 rounded-2xl bg-black text-white">Отправить заявку</button>
        </div>
      </div>
    </div>
  );
}
