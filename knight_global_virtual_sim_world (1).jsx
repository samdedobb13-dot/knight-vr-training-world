import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Factory, MapPin, Search, Trophy, Brain, ClipboardCheck, CheckCircle2, XCircle, RotateCcw, UserRound, MoveRight, MoveLeft, PlayCircle, Eye, Wrench, HelpCircle } from "lucide-react";

const rooms = [
  {
    id: "lobby",
    name: "Training Lobby",
    icon: "🏭",
    location: "Plant Entrance",
    type: "Start",
    view: "You are standing at the entrance of a virtual manufacturing plant. A training board explains that every station represents a Knight Global product family.",
    objective: "Learn the product families, then solve customer handling problems like a sales rep.",
    products: ["Training Map", "Customer Missions", "Product Quiz Board"],
    learn: "Start by walking station to station. At each stop, learn what the product does, when a customer needs it, and what questions you should ask.",
    customerProblem: "A plant manager says: 'I know we have ergonomic issues, but I do not know which equipment category fits.'",
    recommendation: "Start with discovery: what is being moved, how much it weighs, where it starts, where it ends, how often it moves, and what the operator struggles with.",
    quiz: {
      q: "What is the best first step in a customer discovery call?",
      choices: ["Ask what color they want", "Understand the part, weight, motion, and pain point", "Send every catalog page"],
      answer: 1,
      why: "The product recommendation depends on the load, movement, work envelope, and ergonomic issue."
    }
  },
  {
    id: "lift-assists",
    name: "Lift Assist Cell",
    icon: "🏗️",
    location: "Assembly Cell A",
    type: "Core Product Zone",
    view: "A heavy part sits in a bin. An operator uses a custom lift assist to pick it up, rotate it, and place it into a fixture without straining their back.",
    objective: "Understand when a custom lift assist is the right solution.",
    products: ["Custom Lift Assists", "Ergo Seat System", "Ergo Positioner", "Manipulators"],
    learn: "Lift assists help operators lift, hold, rotate, tilt, or position heavy and awkward parts. They are usually application-specific and often need custom tooling.",
    customerProblem: "Customer says: 'Our operators are manually lifting a 65 lb seat assembly into a fixture all day.'",
    recommendation: "Recommend a lift assist with a custom end effector. Ask about part weight, pickup location, set-down location, rotation, tilt, cycle time, and available space.",
    quiz: {
      q: "When is a lift assist most useful?",
      choices: ["When a part is heavy or awkward to manually move", "When a customer needs only a spreadsheet", "When no operator touches the part"],
      answer: 0,
      why: "Lift assists reduce strain and help position heavy or awkward parts more safely."
    }
  },
  {
    id: "end-effectors",
    name: "End Effector Workshop",
    icon: "🧲",
    location: "Tooling Lab",
    type: "Tooling Zone",
    view: "Several parts are on a workbench: a glass panel, a steel plate, a casting, and a part with a hook point. Different grippers are mounted on the wall.",
    objective: "Match the correct gripping method to the part.",
    products: ["Clamp", "Hook", "Magnet", "Nest", "Vacuum"],
    learn: "End effectors are the custom tools that grab, hold, support, or secure the product. The right choice depends on material, geometry, surface, and how the part moves.",
    customerProblem: "Customer says: 'We have several flat panels that get scratched when operators lift them by hand.'",
    recommendation: "A vacuum end effector may work if the surface is non-porous and can seal. Ask about surface condition, weight, orientation, and release requirements.",
    quiz: {
      q: "Which end effector usually fits a flat, non-porous panel?",
      choices: ["Vacuum", "Torque tube", "Cart"],
      answer: 0,
      why: "Vacuum cups are commonly used when the surface can hold a seal."
    }
  },
  {
    id: "rail-systems",
    name: "Overhead Rail World",
    icon: "🛤️",
    location: "Main Assembly Line",
    type: "Movement Zone",
    view: "Above you is a runway and bridge rail system. A trolley carries a suspended tool across a work area while hoses stay routed overhead.",
    objective: "Learn when rail systems are used for X/Y movement and coverage.",
    products: ["Enclosed Rail", "Curved Rail", "Electrified Rail", "Switch Track", "Floor Mounted Rail", "Star Rail"],
    learn: "Rail systems create movement coverage across a workstation or assembly area. They support balancers, tools, lift assists, hoists, and other suspended equipment.",
    customerProblem: "Customer says: 'We need to move a suspended part across a large work cell, but operators are pushing it manually.'",
    recommendation: "Use a rail system for coverage. Ask about work envelope, load, support structure, bridge travel, runway length, and whether floor-mounted rail is needed.",
    quiz: {
      q: "What is the main purpose of a rail system?",
      choices: ["Horizontal coverage across a work area", "Office filing", "Painting parts"],
      answer: 0,
      why: "Rail systems let tools or loads move through an X/Y work envelope."
    }
  },
  {
    id: "balancers",
    name: "Zero-Gravity Balancer Bay",
    icon: "⚖️",
    location: "Tool Support Area",
    type: "Ergonomics Zone",
    view: "A heavy tool hangs from a balancer. The operator moves it up and down with less effort, almost like the weight has disappeared.",
    objective: "Understand how balancers offset tool or part weight.",
    products: ["Air Balancers", "Pneumatic Balancers", "Tool Balancers"],
    learn: "Balancers reduce the felt weight of a tool or part. They are often mounted to rail, jibs, or arms and help reduce fatigue during repetitive work.",
    customerProblem: "Customer says: 'The tool is not extremely complex, but it is too heavy for operators to hold all shift.'",
    recommendation: "Recommend a balancer to offset the tool weight. Ask about tool weight, vertical travel, duty cycle, mounting, and operator movement.",
    quiz: {
      q: "A balancer mainly helps by...",
      choices: ["Offsetting weight", "Creating invoices", "Changing product color"],
      answer: 0,
      why: "The key value is reducing the load felt by the operator."
    }
  },
  {
    id: "torque-tubes",
    name: "Torque Reaction Arena",
    icon: "🔩",
    location: "Fastening Station",
    type: "Fastening Zone",
    view: "A fastening tool is mounted to a torque tube. When the tool runs, the tube absorbs the reaction instead of twisting the operator's wrist.",
    objective: "Learn how torque tubes reduce torque reaction and support fastening tools.",
    products: ["Torque Tubes", "Tool Supports", "Reaction Arms"],
    learn: "Torque tubes help absorb torque reaction from fastening tools. They improve ergonomics, tool control, and repeatability in assembly applications.",
    customerProblem: "Customer says: 'Operators complain about wrist strain when using a high-torque nutrunner.'",
    recommendation: "Recommend a torque tube or reaction support. Ask about torque level, tool weight, fastening orientation, reach, and cycle rate.",
    quiz: {
      q: "What problem does a torque tube solve?",
      choices: ["Torque reaction", "Material purchasing", "Email marketing"],
      answer: 0,
      why: "Torque tubes absorb reaction forces from fastening tools."
    }
  },
  {
    id: "jib-cranes",
    name: "Jib Crane Dock",
    icon: "🏗️",
    location: "Local Work Cell",
    type: "Lifting Zone",
    view: "A swing-arm jib crane covers one workstation. It supports a suspended tool and lets the operator move within a local radius.",
    objective: "Learn when a jib crane is better than a full rail system.",
    products: ["Floor-Mounted Jib", "Wall-Mounted Jib", "Articulating Jib"],
    learn: "Jib cranes are useful for localized lifting coverage. They are often simpler than a full rail system when the work envelope is limited to one station.",
    customerProblem: "Customer says: 'We only need lifting help at one station, not across the full line.'",
    recommendation: "A jib crane may be a good fit. Ask about swing radius, load, mounting options, floor space, and obstructions.",
    quiz: {
      q: "When is a jib crane a strong fit?",
      choices: ["Local workstation coverage", "Plant-wide email sending", "Tiny hand tools only"],
      answer: 0,
      why: "Jibs are often used for defined local coverage."
    }
  },
  {
    id: "arms",
    name: "Arm Positioning Station",
    icon: "💪",
    location: "Operator Reach Zone",
    type: "Positioning Zone",
    view: "An articulated arm holds a tool in position while the operator guides it into the work area with less fatigue and better control.",
    objective: "Understand how arms support tools and improve reach/positioning.",
    products: ["Pneumatic Arms", "Extension Arms", "Servo Arms", "Vertical Arms"],
    learn: "Arms are used to position tools, support weight, extend reach, and improve operator control. They can pair with tools, end effectors, or balancers.",
    customerProblem: "Customer says: 'The tool is heavy and the operator has to reach into the assembly every cycle.'",
    recommendation: "Recommend an arm to support the tool and help position it. Ask about reach, tool weight, vertical travel, torque, and work envelope.",
    quiz: {
      q: "Why use an arm?",
      choices: ["To support and position a tool or load", "To replace the customer's ERP", "To make parts softer"],
      answer: 0,
      why: "Arms help with reach, support, positioning, and ergonomics."
    }
  },
  {
    id: "servo-systems",
    name: "Servo Precision Tower",
    icon: "🎛️",
    location: "Advanced Motion Cell",
    type: "Advanced Zone",
    view: "A servo-controlled lift moves smoothly with the operator. The motion feels precise, responsive, and controlled.",
    objective: "Learn when servo systems are preferred over simpler lifting approaches.",
    products: ["Servo Hoists", "Servo Arms", "Servo Tractors"],
    learn: "Servo systems are useful when the customer needs smooth motion, precise control, responsiveness, or advanced operator feel.",
    customerProblem: "Customer says: 'We need the operator to guide the part very precisely without jerky movement.'",
    recommendation: "A servo system may fit. Ask about precision, load, motion profile, speed, control requirements, and repeatability.",
    quiz: {
      q: "Servo systems are strongest when the application needs...",
      choices: ["Precise responsive motion", "A cheaper catalog", "No movement at all"],
      answer: 0,
      why: "Servo systems provide more controlled and responsive movement."
    }
  },
  {
    id: "tractors",
    name: "Powered Travel Track",
    icon: "🚜",
    location: "Rail Transfer Lane",
    type: "Powered Movement Zone",
    view: "A suspended load travels along the rail using a powered tractor instead of being pushed manually by the operator.",
    objective: "Learn when tractors are used with rail systems.",
    products: ["Air Tractors", "Electric Tractors", "Servo Tractors"],
    learn: "Tractors provide powered movement along rail. They help when manual pushing is difficult, repetitive, inconsistent, or ergonomically poor.",
    customerProblem: "Customer says: 'The operator pushes a suspended part down the same rail path hundreds of times a day.'",
    recommendation: "Recommend a tractor with the rail system. Ask about travel distance, load, speed, stops, controls, and repeatability.",
    quiz: {
      q: "A tractor is used to...",
      choices: ["Power movement along a rail", "Clamp glass panels", "Print labels"],
      answer: 0,
      why: "Tractors move suspended loads along rail systems."
    }
  },
  {
    id: "tables-carts",
    name: "Tables & Carts Garage",
    icon: "🛒",
    location: "Material Flow Area",
    type: "Material Handling Zone",
    view: "Lift tables and carts stage parts at a better working height and move material between stations.",
    objective: "Understand when a table or cart is the simplest ergonomic fix.",
    products: ["Carts", "Lift Tables", "Shuttles", "Accumulators"],
    learn: "Tables and carts improve material flow, staging, and working height. They are useful when the problem is bending, reaching, staging, or transporting parts.",
    customerProblem: "Customer says: 'Parts arrive too low, so operators bend over all shift.'",
    recommendation: "Recommend a lift table or cart to position parts at a better ergonomic height. Ask about load size, travel, height range, and staging needs.",
    quiz: {
      q: "Lift tables mainly help with...",
      choices: ["Work height and staging", "Torque reporting", "Website traffic"],
      answer: 0,
      why: "Lift tables help bring parts into a safer ergonomic zone."
    }
  },
  {
    id: "controls",
    name: "Controls Command Room",
    icon: "🕹️",
    location: "Operator Interface Room",
    type: "Control Zone",
    view: "A control station lets the operator command movement safely through handles, pendants, buttons, or custom logic.",
    objective: "Learn why controls matter in a handling system.",
    products: ["Pendant Controls", "Handle Controls", "Pneumatic Controls", "Electric Controls"],
    learn: "Controls determine how the operator commands movement. Good controls make equipment easier, safer, and more repeatable to use.",
    customerProblem: "Customer says: 'The equipment needs to be simple enough for any operator to use safely.'",
    recommendation: "Focus on intuitive controls. Ask about operator input, safety requirements, movement sequence, emergency stop needs, and integration.",
    quiz: {
      q: "Why are controls important?",
      choices: ["They define how operators safely command motion", "They make the plant bigger", "They replace all tooling"],
      answer: 0,
      why: "Controls affect usability, safety, and motion behavior."
    }
  },
  {
    id: "hose-management",
    name: "Hose Management Tunnel",
    icon: "〰️",
    location: "Utility Routing Area",
    type: "Support Zone",
    view: "Air lines and cables are routed neatly overhead so they do not drag, tangle, or interfere with the operator.",
    objective: "Learn why hose management supports the whole system.",
    products: ["Festoon Kits", "Coiled Hose", "Messenger Cable", "Whip Hoses", "Tensioners"],
    learn: "Hose management keeps air and electric supply lines organized on moving systems. It prevents drag, tangles, and downtime.",
    customerProblem: "Customer says: 'Our hoses keep catching on equipment as the bridge moves.'",
    recommendation: "Recommend hose management accessories. Ask about travel distance, air/electric requirements, rail layout, and moving components.",
    quiz: {
      q: "Hose management helps prevent...",
      choices: ["Dragging and tangled supply lines", "All customer objections", "Part magnetism"],
      answer: 0,
      why: "Clean routing supports safety, reliability, and movement."
    }
  }
];

const missions = [
  {
    title: "Customer Mission 1: Heavy Seat Install",
    problem: "Operators lift a 65 lb seat assembly into a vehicle fixture all day.",
    choices: ["Lift Assists", "End Effectors", "Rail Systems", "Tables & Carts"],
    correct: ["Lift Assists", "End Effectors", "Rail Systems"],
    answer: "Use a lift assist with a custom end effector. Add rail coverage if the seat must travel across the cell. Ask about weight, pick/set locations, rotation, and cycle time."
  },
  {
    title: "Customer Mission 2: Tool Kickback",
    problem: "A high-torque tool is causing wrist strain and inconsistent fastening posture.",
    choices: ["Torque Tubes", "Balancers", "Arms", "Hose Management"],
    correct: ["Torque Tubes", "Balancers", "Arms"],
    answer: "Use a torque tube or reaction arm to absorb torque reaction. Add a balancer or positioning arm if tool weight and reach are also issues."
  },
  {
    title: "Customer Mission 3: One-Station Lift Problem",
    problem: "The customer only needs lifting coverage at one station, not across a full line.",
    choices: ["Jib Cranes", "Lift Assists", "Rail Systems", "Tractors"],
    correct: ["Jib Cranes", "Lift Assists"],
    answer: "A jib crane can provide local swing-radius coverage. Pair it with a lift assist or balancer depending on the load and motion."
  },
  {
    title: "Customer Mission 4: Repetitive Rail Travel",
    problem: "A suspended part is manually pushed down the same rail path hundreds of times per shift.",
    choices: ["Tractors", "Rail Systems", "Controls", "End Effectors"],
    correct: ["Tractors", "Rail Systems", "Controls"],
    answer: "Use a tractor on the rail system for powered movement. Controls define speed, start/stop behavior, and operator interface."
  }
];

function ProgressBar({ value }) {
  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
      <div className="h-full rounded-full bg-slate-900 transition-all" style={{ width: `${value}%` }} />
    </div>
  );
}

export default function KnightGlobalVRTrainingWorld() {
  const [roomIndex, setRoomIndex] = useState(0);
  const [search, setSearch] = useState("");
  const [quizAnswers, setQuizAnswers] = useState({});
  const [missionAnswers, setMissionAnswers] = useState({});
  const room = rooms[roomIndex];

  const completed = rooms.filter(r => quizAnswers[r.id] === r.quiz.answer).length;
  const progress = Math.round((completed / rooms.length) * 100);

  const filteredRooms = useMemo(() => {
    const term = search.toLowerCase();
    return rooms.filter(r => `${r.name} ${r.location} ${r.type} ${r.products.join(" ")} ${r.learn}`.toLowerCase().includes(term));
  }, [search]);

  const goNext = () => setRoomIndex(i => Math.min(i + 1, rooms.length - 1));
  const goBack = () => setRoomIndex(i => Math.max(i - 1, 0));
  const jumpTo = id => setRoomIndex(rooms.findIndex(r => r.id === id));
  const reset = () => { setQuizAnswers({}); setMissionAnswers({}); setRoomIndex(0); };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e2e8f0,transparent_32%),linear-gradient(135deg,#f8fafc,#e5e7eb)] p-5 text-slate-900">
      <div className="mx-auto max-w-7xl space-y-5">
        <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm">
          <CardContent className="grid gap-5 p-6 lg:grid-cols-[1.4fr_.6fr]">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-slate-900 p-3 text-white"><Factory /></div>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">Knight Global VR-Style Training World</h1>
                  <p className="text-slate-600">Walk through a virtual factory and learn which Knight product family fits each customer problem.</p>
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-4">
                <div className="rounded-2xl bg-slate-100 p-4"><div className="text-2xl font-bold">{rooms.length}</div><div className="text-sm text-slate-600">Stations</div></div>
                <div className="rounded-2xl bg-slate-100 p-4"><div className="text-2xl font-bold">{completed}</div><div className="text-sm text-slate-600">Completed</div></div>
                <div className="rounded-2xl bg-slate-100 p-4"><div className="text-2xl font-bold">4</div><div className="text-sm text-slate-600">Customer Missions</div></div>
                <div className="rounded-2xl bg-slate-100 p-4"><div className="text-2xl font-bold">{progress}%</div><div className="text-sm text-slate-600">Mastery</div></div>
              </div>
              <ProgressBar value={progress} />
            </div>
            <div className="rounded-2xl bg-slate-900 p-5 text-white">
              <div className="mb-3 flex items-center gap-2"><PlayCircle className="h-5 w-5" /><h2 className="font-semibold">How to use it</h2></div>
              <p className="text-sm text-slate-200">Use Next Room and Previous Room like walking through the factory. Read the customer problem, choose an answer in the quiz, then test yourself in Sales Missions.</p>
              <Button onClick={reset} variant="secondary" className="mt-4 w-full rounded-xl"><RotateCcw className="mr-2 h-4 w-4" />Reset Training</Button>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="vr" className="space-y-4">
          <TabsList className="grid w-full rounded-2xl bg-slate-200 p-1 md:w-[680px] md:grid-cols-4">
            <TabsTrigger value="vr" className="rounded-xl"><Eye className="mr-2 h-4 w-4" />VR Walkthrough</TabsTrigger>
            <TabsTrigger value="map" className="rounded-xl"><MapPin className="mr-2 h-4 w-4" />Map</TabsTrigger>
            <TabsTrigger value="missions" className="rounded-xl"><ClipboardCheck className="mr-2 h-4 w-4" />Missions</TabsTrigger>
            <TabsTrigger value="study" className="rounded-xl"><Brain className="mr-2 h-4 w-4" />Study Cards</TabsTrigger>
          </TabsList>

          <TabsContent value="vr">
            <div className="grid gap-5 lg:grid-cols-[1fr_.85fr]">
              <motion.div key={room.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm">
                  <CardContent className="p-0">
                    <div className="relative min-h-[360px] bg-slate-900 p-6 text-white">
                      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "42px 42px" }} />
                      <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="text-7xl">{room.icon}</div>
                            <Badge className="mt-4 rounded-full bg-white text-slate-900">{room.type}</Badge>
                            <h2 className="mt-3 text-4xl font-bold">{room.name}</h2>
                            <p className="mt-1 text-slate-300">{room.location}</p>
                          </div>
                          <div className="rounded-2xl bg-white/10 p-4 text-right backdrop-blur">
                            <div className="text-sm text-slate-300">Station</div>
                            <div className="text-2xl font-bold">{roomIndex + 1}/{rooms.length}</div>
                          </div>
                        </div>
                        <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
                          <div className="mb-2 flex items-center gap-2 text-slate-200"><UserRound className="h-4 w-4" /> First-person view</div>
                          <p className="text-lg leading-relaxed">{room.view}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap justify-between gap-3 p-5">
                      <Button onClick={goBack} disabled={roomIndex === 0} variant="outline" className="rounded-xl"><MoveLeft className="mr-2 h-4 w-4" />Previous Room</Button>
                      <div className="flex flex-wrap gap-2">{room.products.map(p => <Badge key={p} variant="secondary" className="rounded-full">{p}</Badge>)}</div>
                      <Button onClick={goNext} disabled={roomIndex === rooms.length - 1} className="rounded-xl">Next Room<MoveRight className="ml-2 h-4 w-4" /></Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <div className="space-y-5">
                <Card className="rounded-2xl border-slate-200 shadow-sm"><CardContent className="space-y-3 p-5">
                  <div className="flex items-center gap-2"><Wrench className="h-5 w-5" /><h3 className="font-semibold">What this station teaches</h3></div>
                  <p className="text-sm text-slate-700">{room.learn}</p>
                  <div className="rounded-2xl bg-amber-50 p-4 text-sm text-slate-700 border border-amber-200"><strong>Customer problem:</strong> {room.customerProblem}</div>
                  <div className="rounded-2xl bg-slate-100 p-4 text-sm text-slate-700"><strong>Recommended direction:</strong> {room.recommendation}</div>
                </CardContent></Card>

                <Card className="rounded-2xl border-slate-200 shadow-sm"><CardContent className="space-y-3 p-5">
                  <div className="flex items-center gap-2"><HelpCircle className="h-5 w-5" /><h3 className="font-semibold">Station Quiz</h3></div>
                  <p className="text-sm font-medium">{room.quiz.q}</p>
                  <div className="space-y-2">
                    {room.quiz.choices.map((choice, idx) => {
                      const picked = quizAnswers[room.id] === idx;
                      const answered = quizAnswers[room.id] !== undefined;
                      const correct = room.quiz.answer === idx;
                      return (
                        <Button key={choice} onClick={() => setQuizAnswers(prev => ({ ...prev, [room.id]: idx }))} variant={picked ? "default" : "outline"} className={`w-full justify-start rounded-xl ${answered && correct ? "border-green-500" : ""}`}>
                          {answered && picked ? (correct ? <CheckCircle2 className="mr-2 h-4 w-4" /> : <XCircle className="mr-2 h-4 w-4" />) : null}
                          {choice}
                        </Button>
                      );
                    })}
                  </div>
                  {quizAnswers[room.id] !== undefined && <p className="text-sm text-slate-600">{room.quiz.why}</p>}
                </CardContent></Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="map">
            <Card className="rounded-2xl border-slate-200 shadow-sm"><CardContent className="space-y-4 p-5">
              <div className="relative max-w-xl">
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search station, product, or use case..." className="rounded-xl pl-9" />
              </div>
              <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-4">
                {filteredRooms.map(r => {
                  const active = r.id === room.id;
                  const done = quizAnswers[r.id] === r.quiz.answer;
                  return (
                    <button key={r.id} onClick={() => jumpTo(r.id)} className={`rounded-2xl border p-4 text-left transition ${active ? "border-slate-900 bg-slate-900 text-white shadow-md" : "border-slate-200 bg-white hover:bg-slate-50"}`}>
                      <div className="flex items-center justify-between"><span className="text-3xl">{r.icon}</span>{done ? <CheckCircle2 className="h-5 w-5 text-green-500" /> : <Badge variant="secondary" className="rounded-full">{r.type}</Badge>}</div>
                      <div className="mt-3 font-semibold">{r.name}</div>
                      <div className={`text-sm ${active ? "text-slate-300" : "text-slate-500"}`}>{r.location}</div>
                    </button>
                  );
                })}
              </div>
            </CardContent></Card>
          </TabsContent>

          <TabsContent value="missions">
            <div className="grid gap-4 md:grid-cols-2">
              {missions.map((m, i) => {
                const selected = missionAnswers[i] || [];
                const solved = m.correct.every(c => selected.includes(c)) && selected.every(s => m.correct.includes(s));
                return (
                  <Card key={m.title} className="rounded-2xl border-slate-200 shadow-sm"><CardContent className="space-y-4 p-5">
                    <div className="flex items-start justify-between gap-3"><h3 className="text-lg font-bold">{m.title}</h3>{solved && <Badge className="rounded-full"><Trophy className="mr-1 h-3 w-3" />Solved</Badge>}</div>
                    <p className="text-sm text-slate-700">{m.problem}</p>
                    <div className="flex flex-wrap gap-2">
                      {m.choices.map(c => (
                        <Button key={c} size="sm" variant={selected.includes(c) ? "default" : "outline"} className="rounded-full" onClick={() => setMissionAnswers(prev => ({ ...prev, [i]: selected.includes(c) ? selected.filter(x => x !== c) : [...selected, c] }))}>{c}</Button>
                      ))}
                    </div>
                    {selected.length > 0 && <div className="rounded-2xl bg-slate-100 p-4 text-sm text-slate-700"><strong>Coach answer:</strong> {m.answer}<div className="mt-2 text-xs text-slate-500">Best choices: {m.correct.join(", ")}</div></div>}
                  </CardContent></Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="study">
            <div className="grid gap-4 md:grid-cols-3">
              {rooms.filter(r => r.id !== "lobby").map(r => (
                <Card key={r.id} className="rounded-2xl border-slate-200 shadow-sm"><CardContent className="space-y-3 p-5">
                  <div className="text-4xl">{r.icon}</div>
                  <div><h3 className="font-bold">{r.name}</h3><p className="text-sm text-slate-500">{r.type}</p></div>
                  <p className="text-sm text-slate-700">{r.learn}</p>
                  <div className="flex flex-wrap gap-2">{r.products.slice(0, 4).map(p => <Badge key={p} variant="secondary" className="rounded-full">{p}</Badge>)}</div>
                </CardContent></Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
