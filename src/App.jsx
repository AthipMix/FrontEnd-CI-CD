
import React, { useState } from "react";
import {
  LayoutDashboard, Map, TramFront, MapPin,
  Clock, Users, Settings, Bell, Search,
  Menu, X, Navigation, CircleDot,
  ChevronRight, Activity, Route, Bus,
  CalendarDays
} from "lucide-react";
import "./App.css";

const stations = [
  { id: 1, name: "ประตูทางเข้ามหาวิทยาลัย", time: "07:00 - 20:00" },
  { id: 2, name: "อาคารเรียน", time: "07:05 - 20:05" },
  { id: 3, name: "หอสมุด", time: "07:10 - 20:10" },
  { id: 4, name: "โรงอาหาร", time: "07:15 - 20:15" },
  { id: 5, name: "สนามกีฬา", time: "07:20 - 20:20" },
  { id: 6, name: "หอพักนักศึกษา", time: "07:25 - 20:25" },
];

const initialTrams = [
  { id: "TRAM-01", route: "สาย A", location: "อาคารเรียน", passengers: 12, status: "กำลังให้บริการ" },
  { id: "TRAM-02", route: "สาย A", location: "โรงอาหาร", passengers: 18, status: "กำลังให้บริการ" },
  { id: "TRAM-03", route: "สาย B", location: "หอพักนักศึกษา", passengers: 0, status: "พักรถ" },
  { id: "TRAM-04", route: "สาย B", location: "สนามกีฬา", passengers: 8, status: "กำลังให้บริการ" },
];

const navItems = [
  { label: "ภาพรวมระบบ", icon: LayoutDashboard },
  { label: "แผนที่เส้นทาง", icon: Map },
  { label: "ข้อมูลรถราง", icon: TramFront },
  { label: "สถานีรถราง", icon: MapPin },
  { label: "ตารางเวลา", icon: Clock },
];

function App() {
  const [page, setPage] = useState("ภาพรวมระบบ");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedStation, setSelectedStation] = useState(stations[0]);

  const filteredStations = stations.filter(station =>
    station.name.toLowerCase().includes(search.toLowerCase())
  );

  const activeTrams = initialTrams.filter(
    tram => tram.status === "กำลังให้บริการ"
  ).length;

  return (
    <div className="app">
      <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-logo"><TramFront size={27}/></div>
          <div>
            <h2>NPRU SMART TRAM</h2>
            <span>SMART TRANSPORT</span>
          </div>
          <button className="close-menu" onClick={() => setMobileOpen(false)}>
            <X size={20}/>
          </button>
        </div>

        <div className="menu-label">MAIN MENU</div>
        <nav>
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`nav-item ${page === item.label ? "active" : ""}`}
                onClick={() => {
                  setPage(item.label);
                  setMobileOpen(false);
                }}
              >
                <Icon size={19}/>
                <span>{item.label}</span>
                {page === item.label && <ChevronRight size={17}/>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="online-box">
            <span className="online-dot"/>
            <div>
              <b>ระบบออนไลน์</b>
              <small>พร้อมให้บริการ</small>
            </div>
          </div>
          <button className="nav-item">
            <Settings size={19}/>
            <span>ตั้งค่าระบบ</span>
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <div className="overlay" onClick={() => setMobileOpen(false)}/>
      )}

      <main className="main">
        <header className="topbar">
          <div className="top-left">
            <button className="menu-toggle" onClick={() => setMobileOpen(true)}>
              <Menu/>
            </button>
            <div>
              <h3>{page}</h3>
              <p>มหาวิทยาลัยราชภัฏนครปฐม</p>
            </div>
          </div>
          <div className="top-actions">
            <span className="date"><CalendarDays size={16}/> ระบบรถราง NPRU</span>
            <button className="notification"><Bell size={20}/><i/></button>
            <div className="avatar">N</div>
          </div>
        </header>

        <div className="content">
          <div className="welcome">
            <div>
              <h1>ยินดีต้อนรับสู่ NPRU Smart Tram</h1>
              <p>ระบบบริหารจัดการและติดตามรถรางภายในมหาวิทยาลัย</p>
            </div>
            <div className="live-label"><span/> LIVE SYSTEM</div>
          </div>

          {page === "ภาพรวมระบบ" && (
            <>
              <section className="stats">
                <Stat icon={<TramFront/>} title="รถรางทั้งหมด" value="04" color="blue" detail="รถรางในระบบ"/>
                <Stat icon={<Activity/>} title="กำลังให้บริการ" value={String(activeTrams).padStart(2, "0")} color="green" detail="พร้อมให้บริการ"/>
                <Stat icon={<MapPin/>} title="สถานีทั้งหมด" value="06" color="orange" detail="สถานีภายในมหาวิทยาลัย"/>
                <Stat icon={<Users/>} title="ผู้โดยสาร" value="38" color="purple" detail="จำนวนผู้โดยสารจำลอง"/>
              </section>

              <section className="dashboard-grid">
                <div className="panel map-panel">
                  <div className="panel-heading">
                    <div>
                      <h3><Map size={19}/> แผนที่เส้นทางรถราง</h3>
                      <p>เส้นทางการเดินรถภายในมหาวิทยาลัย</p>
                    </div>
                    <span className="tag">2 เส้นทาง</span>
                  </div>
                  <TramMap selectedStation={selectedStation}/>
                  <div className="map-legend">
                    <span><i className="blue-dot"/> เส้นทาง A</span>
                    <span><i className="orange-dot"/> เส้นทาง B</span>
                    <span><i className="green-dot"/> รถราง</span>
                  </div>
                </div>

                <div className="panel station-panel">
                  <div className="panel-heading">
                    <div>
                      <h3><MapPin size={19}/> สถานีรถราง</h3>
                      <p>เลือกสถานีเพื่อดูรายละเอียด</p>
                    </div>
                  </div>
                  <div className="search-box">
                    <Search size={17}/>
                    <input
                      placeholder="ค้นหาสถานี..."
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                    />
                  </div>
                  <div className="station-list">
                    {filteredStations.map(station => (
                      <button
                        key={station.id}
                        className={`station-item ${selectedStation.id === station.id ? "selected" : ""}`}
                        onClick={() => setSelectedStation(station)}
                      >
                        <span className="station-number">{station.id}</span>
                        <span className="station-info">
                          <b>{station.name}</b>
                          <small>{station.time}</small>
                        </span>
                        <ChevronRight size={17}/>
                      </button>
                    ))}
                    {filteredStations.length === 0 && <p>ไม่พบสถานีที่ค้นหา</p>}
                  </div>
                </div>
              </section>

              <section className="panel tram-panel">
                <div className="panel-heading">
                  <div>
                    <h3><Bus size={19}/> สถานะรถราง</h3>
                    <p>ข้อมูลรถรางภายในมหาวิทยาลัย</p>
                  </div>
                  <button className="view-all" onClick={() => setPage("ข้อมูลรถราง")}>
                    ดูทั้งหมด <ChevronRight size={16}/>
                  </button>
                </div>
                <TramTable trams={initialTrams}/>
              </section>
            </>
          )}

          {page === "แผนที่เส้นทาง" && (
            <div className="panel">
              <div className="panel-heading">
                <h3><Map/> แผนที่เส้นทางรถราง</h3>
              </div>
              <TramMap selectedStation={selectedStation}/>
              <p className="map-description">สถานีที่เลือก: {selectedStation.name}</p>
            </div>
          )}

          {page === "ข้อมูลรถราง" && (
            <div className="panel">
              <div className="panel-heading">
                <h3><TramFront/> ข้อมูลรถรางทั้งหมด</h3>
              </div>
              <TramTable trams={initialTrams}/>
            </div>
          )}

          {page === "สถานีรถราง" && (
            <div className="panel">
              <div className="panel-heading">
                <h3><MapPin/> รายชื่อสถานีรถราง</h3>
              </div>
              <div className="search-box">
                <Search size={17}/>
                <input placeholder="ค้นหาสถานี..." value={search}
                  onChange={e => setSearch(e.target.value)}/>
              </div>
              {filteredStations.map(station => (
                <button className="station-item full" key={station.id}
                  onClick={() => setSelectedStation(station)}>
                  <span className="station-number">{station.id}</span>
                  <span className="station-info">
                    <b>{station.name}</b><small>{station.time}</small>
                  </span>
                  <ChevronRight/>
                </button>
              ))}
            </div>
          )}

          {page === "ตารางเวลา" && (
            <div className="panel">
              <div className="panel-heading">
                <h3><Clock/> ตารางเวลาเดินรถ</h3>
              </div>
              <div className="schedule">
                {stations.map((station, i) => (
                  <div className="schedule-row" key={station.id}>
                    <span className="schedule-time">
                      {`07:${String(i * 5).padStart(2, "0")}`}
                    </span>
                    <span className="schedule-line"/>
                    <b>{station.name}</b>
                    <span className="tag">สาย A</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <footer>
            <span>NPRU SMART TRAM © 2026</span>
            <span>มหาวิทยาลัยราชภัฏนครปฐม</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

function Stat({ icon, title, value, color, detail }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div className="stat-detail">
        <p>{title}</p>
        <h2>{value}</h2>
        <small>{detail}</small>
      </div>
    </div>
  );
}

function TramMap({ selectedStation }) {
  const points = [
    {x: 60, y: 70, name: "ประตูทางเข้า"},
    {x: 190, y: 70, name: "อาคารเรียน"},
    {x: 320, y: 70, name: "หอสมุด"},
    {x: 320, y: 190, name: "โรงอาหาร"},
    {x: 450, y: 190, name: "สนามกีฬา"},
    {x: 570, y: 190, name: "หอพัก"},
  ];

  return (
    <div className="map-area">
      <div className="map-grid"/>
      <svg viewBox="0 0 630 270" className="route-svg">
        <path d="M60 70 H320 V190 H570" className="route-a"/>
        <path d="M60 70 V190 H320" className="route-b"/>
        {points.map((p, i) => (
          <g key={p.name}>
            <circle cx={p.x} cy={p.y} r="10"
              fill={selectedStation.name === p.name ? "#F59E0B" : "#fff"}
              stroke="#2469B2" strokeWidth="3"/>
            <text x={p.x} y={p.y - 20} textAnchor="middle"
              className="map-text">{p.name}</text>
          </g>
        ))}
        <g transform="translate(255 70)">
          <circle r="15" fill="#16A36A"/>
          <text textAnchor="middle" y="5" fill="white" fontSize="15">T</text>
        </g>
        <g transform="translate(450 190)">
          <circle r="15" fill="#16A36A"/>
          <text textAnchor="middle" y="5" fill="white" fontSize="15">T</text>
        </g>
      </svg>
    </div>
  );
}

function TramTable({ trams }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>รหัสรถราง</th>
            <th>เส้นทาง</th>
            <th>ตำแหน่งปัจจุบัน</th>
            <th>ผู้โดยสาร</th>
            <th>สถานะ</th>
          </tr>
        </thead>
        <tbody>
          {trams.map(tram => (
            <tr key={tram.id}>
              <td><b className="tram-code">{tram.id}</b></td>
              <td>{tram.route}</td>
              <td><MapPin size={14}/> {tram.location}</td>
              <td>{tram.passengers} คน</td>
              <td>
                <span className={`status ${tram.status === "พักรถ" ? "idle" : ""}`}>
                  {tram.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
