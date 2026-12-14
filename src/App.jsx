import { useState, useEffect, useRef, useCallback } from "react";
import * as Tone from "tone";
import {
  Play,
  Pause,
  Radio,
  Camera,
  MapPin,
  Volume2,
  X,
  ArrowDown,
  ArrowUp,
  Check,
  Sparkles,
  Disc,
} from "lucide-react";

// =========================================================================
// 1. MOMENTS DATA (Exact User Copy + Expanded Field Log & Rich Transcripts)
// =========================================================================
const MOMENTS = [
  {
    id: "moment-1",
    number: "01",
    odometer: "01,420 MI",
    title: "The Keys to a New Life",
    date: "January 2026",
    exactCopy:
      "After clocking out of her final night shift at a Minneapolis hospital, Elise bought a beat-up 2014 Sprinter van and drove south before dawn to chase her very first horizon.",
    expandedFieldLog:
      "In the back cargo bay sat a thrifted cedar desk bolted straight to the wheel well, two milk crates stacked with 120 film, a secondhand shortwave transceiver, and a heavy wool blanket stuffed along the sliding door seal to block out the subzero Minnesota wind. She had spent months sketching wiring diagrams on the backs of hospital intake sheets, learning how to solder auxiliary battery cables by flashlight in an alley behind her apartment. By the time she crossed the Iowa border with a dented steel thermos wedged beside the shifter, the sterile hum of fluorescent hospital hallways had finally faded behind the steady diesel rhythm of I-35.",
    statBadge: "1,420 miles driven in week one",
    bgClass: "bg-[#F8ECDD]",
    tapeId: "TAPE #01 • I-35 SOUTHBOUND",
    timestamp: "04:52 AM",
    audioFile: "/audio/moment-1-january.wav",
    soundscapeType: "van",
    soundscapeLabel: "Soundbed: Diesel Sprinter Cabin Hum & Distant Dawn Chord",
    ttsPrompt:
      "Read warmly, reflectively, and slightly breathlessly in a quiet van cabin early in the morning: Hospital badge is officially in the glovebox. I still smell like antiseptic soap and stale breakroom coffee, and the heater in this 2014 Sprinter rattles like a snare drum above sixty miles an hour. My thermos is already lukewarm, but I-35 is completely empty ahead of me. For the first time in six years, I am driving toward the morning instead of sleeping through it.",
    ttsVoice: "Aoede",
    transcriptLines: [
      "“Hospital badge is officially in the glovebox. I still smell like antiseptic soap and stale breakroom coffee, and the heater in this 2014 Sprinter rattles like a snare drum above 60 miles an hour.”",
      "“My thermos is already lukewarm, but I-35 is completely empty ahead of me. For the first time in six years, I’m driving toward the morning instead of sleeping through it.”",
    ],
    cameraNote:
      "Mamiya 7II • 65mm f/4 • Kodak Portra 400 • 1/15s at f/5.6 (braced on the driver-side mirror). Cold-weather battery wrap kept the shutter firing at -4°F.",
  },
  {
    id: "moment-2",
    number: "02",
    odometer: "06,890 MI",
    title: "First Light at Big Sur",
    date: "March 2026",
    exactCopy:
      "Braving 40-mph coastal winds at 5:30 AM, she captured her first medium-format sunrise shot through breaking sea fog—the frame that became the signature cover art for 400 Miles to Dawn.",
    expandedFieldLog:
      "Parked on a narrow gravel turnout high above Bixby Creek, Elise spent forty shivering minutes wiping salt spray off her Hasselblad’s front element with the hem of her flannel shirt while weighting her tripod legs with cast-iron skillets from the galley drawer. Below the cliffside, Pacific swells boomed against the sea stacks in the dark, vibrating right through the floorboards of the van. When the marine layer suddenly parted into glowing gold and vermilion ribbons above the surf, the mechanical leaf shutter clicked twice—preserving the exact moment her cross-country experiment turned into a lasting visual archive.",
    statBadge: "120 rolls of medium-format film packed for the coast",
    bgClass: "bg-[#EFE0CD]",
    tapeId: "TAPE #09 • BIXBY CREEK OVERLOOK",
    timestamp: "05:31 AM",
    audioFile: "/audio/moment-2-big-sur.wav",
    soundscapeType: "coast",
    soundscapeLabel: "Soundbed: Pacific Cliffside Surf Swells & Coastal Gusts",
    ttsPrompt:
      "Read with awe and excitement against brisk coastal wind: Wind is tearing right off the Pacific—I have my tripod weighted down with two cast-iron skillets and my mic stand bungeed to the bumper. Wait—look at the ridge! The marine layer just split open over the cliffs for maybe eight seconds. I got two frames off on the Hasselblad before the fog swallowed the lens whole.",
    ttsVoice: "Aoede",
    transcriptLines: [
      "“Wind’s tearing right off the Pacific—I have my tripod weighted down with two cast-iron skillets and my mic stand bungeed to the bumper.”",
      "“Wait—look at the ridge! The marine layer just split open over the cliffs for maybe eight seconds. I got two frames off on the Hasselblad before the fog swallowed the lens whole.”",
    ],
    cameraNote:
      "Hasselblad 500C/M • Carl Zeiss Planar 80mm f/2.8 • Cinestill 50D • 1/4s at f/11 with 3-stop graduated ND filter. Signature cover negative #04.",
  },
  {
    id: "moment-3",
    number: "03",
    odometer: "14,210 MI",
    title: "Midnight on Channel 19",
    date: "May 2026",
    exactCopy:
      "During a torrential thunderstorm in eastern Montana, a 32-year veteran long-haul trucker called into Elise’s makeshift van studio and shared a story about lonely highways that went viral overnight.",
    expandedFieldLog:
      "Rain hammered the Sprinter’s sheet-metal roof so loudly Elise had to drape a down sleeping bag over her boom arm just to isolate the condenser mic from the downpour. Lightning forked across the prairie horizon every few seconds, briefly illuminating the grain elevators outside Miles City while her battery inverter hummed at full load. When Earl’s gravelly voice crackled through the phone patch from a rain-slicked rest stop on I-94, listeners across forty states flooded the station’s voicemail inbox with stories of their own late-night drives.",
    statBadge: "48,000 listeners tuned in within 48 hours",
    bgClass: "bg-[#F8ECDD]",
    tapeId: "TAPE #21 • MONTANA MILEPOST 312",
    timestamp: "12:18 AM",
    audioFile: "/audio/moment-3-montana.wav",
    soundscapeType: "storm",
    soundscapeLabel:
      "Soundbed: Heavy Van-Roof Rain, Distant Thunder & CB Static",
    ttsPrompt:
      "Read this late-night radio dialogue where Elise sounds warm and curious, and Earl sounds like a weathered, heartfelt veteran trucker: Elise: You are live on 400 Miles to Dawn, Earl—how is the storm looking east of Miles City? Earl: Sheets of rain, Elise, wipers on high. You asked why we keep the CB on Channel 19 at two in the morning. It is not for weather reports. It is just so somebody out there in the dark knows your taillights are still moving, and somebody is glad you made it over the pass.",
    ttsVoice: "Algenib",
    isMultiSpeaker: true,
    transcriptLines: [
      "ELISE: “You’re live on 400 Miles to Dawn, Earl—how’s the storm looking east of Miles City?”",
      "EARL (32 YRS ON I-94): “Sheets of rain, Elise, wipers on high. You asked why we keep the CB on Channel 19 at two in the morning. It ain’t for weather reports. It’s just so somebody out there in the dark knows your taillights are still moving, and somebody’s glad you made it over the pass.”",
    ],
    cameraNote:
      "Rolleiflex 2.8F • Kodak Tri-X 400 pushed to 1600 • 2-second exposure lit solely by dashboard gauges, a red darkroom bulb, and distant sheet lightning.",
  },
  {
    id: "moment-4",
    number: "04",
    odometer: "20,540 MI",
    title: "Stranded in the Badlands",
    date: "July 2026",
    exactCopy:
      "When her alternator died 60 miles from the nearest town in South Dakota, a passing family of ranchers towed her to their barn and turned a three-day repair into a beloved two-part episode.",
    expandedFieldLog:
      "While waiting for a replacement voltage regulator to arrive on the regional mail truck, Elise set up her portable tape deck on an overturned feed bucket inside the Lindqvist family’s red cedar barn. Each evening after the chores were done, they gathered around a weathered picnic table with bowls of chokecherry cobbler as the sky turned deep indigo above the striped buttes. Between baling hay and watching heat lightning flicker over the prairie, three generations recorded unhurried oral histories of the 1988 drought, neighborly grit, and clear-sky astronomy.",
    statBadge: "72 hours off-grid without cell service",
    bgClass: "bg-[#EFE0CD]",
    tapeId: "TAPE #30 • WALL / BADLANDS RIM",
    timestamp: "06:04 AM",
    audioFile: "/audio/moment-4-badlands.wav",
    soundscapeType: "prairie",
    soundscapeLabel:
      "Soundbed: Prairie Wind, Porch Wind Chimes & Acoustic Harmonics",
    ttsPrompt:
      "Read with warmth, humor, and gratitude: Zero bars of cell service, one dead alternator, and three generations of the Lindqvist family gathered around a picnic table eating homemade chokecherry pie while their tractor battery charged my field recorder. We spent three evenings talking about the 1988 drought and watching the Perseids rise over the buttes. Turns out the best interviews happen when you have nowhere else to be.",
    ttsVoice: "Aoede",
    transcriptLines: [
      "“Zero bars of cell service, one dead alternator, and three generations of the Lindqvist family gathered around a picnic table eating homemade chokecherry pie while their tractor battery charged my field recorder.”",
      "“We spent three evenings talking about the 1988 drought and watching the Perseids rise over the buttes. Turns out the best interviews happen when you have nowhere else to be.”",
    ],
    cameraNote:
      "Pentax 67 • 105mm f/2.4 • Kodak Gold 200 (120) • 1/250s at f/8. Shot outside the red cedar barn as prairie heat shimmered over the layered buttes.",
  },
  {
    id: "moment-5",
    number: "05",
    odometer: "29,120 MI",
    title: "The First Gallery & Listening Night",
    date: "October 2026",
    exactCopy:
      "In a converted warehouse in Portland, Elise hung her favorite sunrise prints alongside listening stations where visitors could hear the voices of the strangers she met on the road.",
    expandedFieldLog:
      "Beneath warm string lights and exposed Douglas fir beams, visitors queued out onto the rainy industrial sidewalk with coffee thermoses in hand before the doors even opened. Beneath each hand-framed 20x24 darkroom print hung a pair of coiled studio headphones wired to a thrift-store cassette deck—letting strangers stand eye-level with a Montana dawn while hearing the exact voice recorded beside it. Strangers lingered for hours trading highway routes on paper maps, turning a one-night pop-up into a living community bulletin board.",
    statBadge: "190 attendees and 24 framed sunrise prints",
    bgClass: "bg-[#F8ECDD]",
    tapeId: "TAPE #43 • PORTLAND INDUSTRIAL DISTRICT",
    timestamp: "08:45 PM",
    audioFile: "/audio/moment-5-portland.wav",
    soundscapeType: "gallery",
    soundscapeLabel: "Soundbed: Warm Electric Piano Chords & Room Ambience",
    ttsPrompt:
      "Read with emotion, pride, and gentle wonder: I spent all afternoon leveling birch frames with a borrowed carpenters square, worried nobody would show up in the October drizzle. Watching a crowd in Portland put on studio headphones in front of a twenty-by-twenty-four print from South Dakota—and hearing Earls voice from Montana echo softly from the corner booth—made every cold night in the van make total sense.",
    ttsVoice: "Aoede",
    transcriptLines: [
      "“I spent all afternoon leveling birch frames with a borrowed carpenter’s square, worried nobody would show up in the October drizzle.”",
      "“Watching a crowd in Portland put on studio headphones in front of a 20x24 print from South Dakota—and hearing Earl’s voice from Montana echo softly from the corner booth—made every cold night in the van make total sense.”",
    ],
    cameraNote:
      "Hand-printed RA-4 darkroom prints from 6x7 Portra & Ektar negatives, mounted on birch panels with wired Sony Walkman & cassette listening decks.",
  },
  {
    id: "moment-6",
    number: "06",
    odometer: "34,800 MI",
    title: "Full Circle at Lake Superior",
    date: "December 2026",
    exactCopy:
      "Returning to Minnesota for the winter solstice, Elise recorded her season finale overlooking a frozen Lake Superior sunrise, closing out a year spent trading hospital fluorescents for open skies.",
    expandedFieldLog:
      "At eleven below zero on a snow-dusted basalt ledge north of Duluth, pancake ice groaned and shifted along the shoreline as the solstice sun cleared the horizon. Steam rose from her enamel mug in the crisp North Shore air while the van’s roof antenna caught the faint morning skip across the water. With Roll #120 wound tight in her coat pocket and thirty-four thousand miles on the Sprinter’s mechanical odometer, Elise broadcast one final open-line dedication to every night-shift worker and long-haul driver still out on the road.",
    statBadge: "34,800 miles logged and 52 episodes published",
    bgClass: "bg-[#EFE0CD]",
    tapeId: "TAPE #52 • WINTER SOLSTICE FINALE",
    timestamp: "07:48 AM",
    audioFile: "/audio/moment-6-superior.wav",
    soundscapeType: "solstice",
    soundscapeLabel:
      "Soundbed: Crisp North Shore Winter Wind & Solstice Synth Pad",
    ttsPrompt:
      "Read with calm, triumphant serenity in crisp winter air: Twelve months ago I did not own a tripod or a soldering iron, and I had never watched a sunrise without fluorescent ceiling tubes humming behind me. Lake Superior is frozen half a mile out, the sky is pure tangerine and cobalt, and thirty-four thousand eight hundred miles later—we are home. Keep your headlights bright, everyone.",
    ttsVoice: "Aoede",
    transcriptLines: [
      "“Twelve months ago I didn’t own a tripod or a soldering iron, and I’d never watched a sunrise without fluorescent ceiling tubes humming behind me.”",
      "“Lake Superior is frozen half a mile out, the sky is pure tangerine and cobalt, and 34,800 miles later—we’re home. Keep your headlights bright, everyone.”",
    ],
    cameraNote:
      "Mamiya 7II • 80mm f/4 • Kodak Ektar 100 • 1/30s at f/8. Final frame of Roll #120, exposed at -11°F on the North Shore.",
  },
];

const DEFAULT_POSTCARDS = [
  {
    name: "Earl_I94",
    location: "Bighorn Mountains, WY",
    note: "Pull off at Shell Falls right before 5 AM. Clear AM skip all the way to Boise and coffee hot enough to wake a bear.",
    date: "DEC 2026",
  },
  {
    name: "Clara & Sam",
    location: "Cape Kiwanda, OR",
    note: "Watched your Portland gallery show! Park by the dory boats at low tide—the sandstone glows pure tangerine at dawn.",
    date: "DEC 2026",
  },
  {
    name: "Dr. Chen (Mpls ER)",
    location: "Marfa, TX",
    note: "Proud of you, Elise! Take the 6x7 out to Pinto Canyon Road and record the desert quiet for us night-shifters.",
    date: "DEC 2026",
  },
];

const STORAGE_KEY = "elise_400_miles_2027_postcards_react_v1";

// =========================================================================
// 2. CUSTOM RETRO SVG ARTWORK COMPONENT FOR EACH CHAPTER
// =========================================================================
function MomentIllustration({ momentId }) {
  switch (momentId) {
    case "moment-1":
      return (
        <svg
          viewBox="0 0 600 360"
          className="w-full h-auto rounded-xl border-2 border-[#183B57]"
          role="img"
          aria-label="2014 Sprinter van heading south before dawn"
        >
          <rect width="600" height="360" fill="#183B57" />
          <rect y="140" width="600" height="45" fill="#087F8C" />
          <rect y="180" width="600" height="35" fill="#F25C54" />
          <circle cx="440" cy="212" r="42" fill="#F6CF57" />
          <rect y="210" width="600" height="150" fill="#F8ECDD" />
          <polygon points="0,255 600,225 600,325 0,340" fill="#183B57" />
          <line
            x1="20"
            y1="295"
            x2="580"
            y2="275"
            stroke="#F6CF57"
            strokeWidth="4"
            strokeDasharray="24 18"
          />
          <g transform="translate(130, 175)">
            <line
              x1="190"
              y1="15"
              x2="205"
              y2="-28"
              stroke="#F6CF57"
              strokeWidth="3"
            />
            <circle cx="205" cy="-28" r="4" fill="#F25C54" />
            <rect x="40" y="10" width="145" height="6" rx="2" fill="#087F8C" />
            <path
              d="M 20 85 L 20 28 Q 20 16 34 16 L 175 16 Q 192 16 205 42 L 235 55 Q 245 60 245 72 L 245 85 Z"
              fill="#F8ECDD"
              stroke="#183B57"
              strokeWidth="4"
            />
            <rect x="22" y="56" width="221" height="10" fill="#F25C54" />
            <rect x="22" y="66" width="221" height="6" fill="#087F8C" />
            <rect x="38" y="26" width="48" height="24" rx="4" fill="#183B57" />
            <rect x="96" y="26" width="48" height="24" rx="4" fill="#183B57" />
            <polygon points="156,26 184,26 198,50 156,50" fill="#183B57" />
            <polygon
              points="245,68 370,45 370,98 245,78"
              fill="#F6CF57"
              opacity="0.45"
            />
            <circle
              cx="68"
              cy="86"
              r="18"
              fill="#183B57"
              stroke="#F8ECDD"
              strokeWidth="3"
            />
            <circle cx="68" cy="86" r="7" fill="#F6CF57" />
            <circle
              cx="195"
              cy="86"
              r="18"
              fill="#183B57"
              stroke="#F8ECDD"
              strokeWidth="3"
            />
            <circle cx="195" cy="86" r="7" fill="#F6CF57" />
          </g>
        </svg>
      );
    case "moment-2":
      return (
        <svg
          viewBox="0 0 600 360"
          className="w-full h-auto rounded-xl border-2 border-[#183B57]"
          role="img"
          aria-label="Big Sur coastal sunrise through sea fog"
        >
          <rect width="600" height="360" fill="#087F8C" />
          <rect y="0" width="600" height="190" fill="#F8ECDD" />
          <rect y="95" width="600" height="95" fill="#F6CF57" />
          <circle cx="330" cy="175" r="72" fill="#F25C54" />
          <circle cx="330" cy="175" r="46" fill="#F6CF57" />
          <rect y="190" width="600" height="170" fill="#087F8C" />
          {/* Sun reflection shimmer lines on Pacific water */}
          <rect x="285" y="204" width="90" height="4" rx="2" fill="#F6CF57" />
          <rect x="265" y="218" width="130" height="4" rx="2" fill="#F6CF57" />
          <rect x="295" y="232" width="70" height="4" rx="2" fill="#F8ECDD" />
          {/* Big Sur coastal headlands & sea stacks */}
          <polygon points="0,120 120,175 185,360 0,360" fill="#183B57" />
          <polygon
            points="185,245 245,195 305,275 235,360 165,360"
            fill="#183B57"
          />
          {/* Breaking sea fog ribbons */}
          <rect
            x="95"
            y="158"
            width="215"
            height="13"
            rx="6.5"
            fill="#F8ECDD"
            opacity="0.88"
          />
          <rect
            x="255"
            y="182"
            width="265"
            height="12"
            rx="6"
            fill="#F8ECDD"
            opacity="0.78"
          />
        </svg>
      );
    case "moment-3":
      return (
        <svg
          viewBox="0 0 600 360"
          className="w-full h-auto rounded-xl border-2 border-[#183B57]"
          role="img"
          aria-label="Midnight radio broadcast during Montana thunderstorm"
        >
          <rect width="600" height="360" fill="#183B57" />
          <polygon
            points="465,20 435,95 462,95 425,175 495,82 465,82"
            fill="#F6CF57"
          />
          <g stroke="#087F8C" strokeWidth="2" opacity="0.6">
            <line x1="80" y1="30" x2="60" y2="90" />
            <line x1="160" y1="50" x2="140" y2="110" />
            <line x1="530" y1="40" x2="510" y2="100" />
            <line x1="560" y1="120" x2="540" y2="180" />
          </g>
          <rect
            x="75"
            y="75"
            width="330"
            height="215"
            rx="16"
            fill="#F8ECDD"
            stroke="#087F8C"
            strokeWidth="4"
          />
          <rect x="100" y="100" width="280" height="54" rx="8" fill="#183B57" />
          <line
            x1="120"
            y1="127"
            x2="360"
            y2="127"
            stroke="#F8ECDD"
            strokeWidth="2"
            strokeDasharray="4 6"
          />
          <line
            x1="215"
            y1="106"
            x2="215"
            y2="148"
            stroke="#F25C54"
            strokeWidth="4"
          />
          <text
            x="240"
            y="132"
            fill="#F6CF57"
            fontFamily="monospace"
            fontSize="14"
            fontWeight="bold"
          >
            CH 19 • ON AIR
          </text>
          <rect
            x="100"
            y="172"
            width="130"
            height="90"
            rx="8"
            fill="#F6CF57"
            stroke="#183B57"
            strokeWidth="3"
          />
          <path
            d="M 120 242 A 48 48 0 0 1 210 242"
            fill="none"
            stroke="#183B57"
            strokeWidth="3"
          />
          <line
            x1="165"
            y1="245"
            x2="195"
            y2="195"
            stroke="#F25C54"
            strokeWidth="3"
          />
          <rect
            x="265"
            y="175"
            width="90"
            height="85"
            rx="8"
            fill="#087F8C"
            stroke="#183B57"
            strokeWidth="3"
          />
          <rect x="296" y="188" width="28" height="42" rx="14" fill="#F8ECDD" />
          <path
            d="M 288 214 A 22 22 0 0 0 332 214"
            fill="none"
            stroke="#F6CF57"
            strokeWidth="3"
          />
          <line
            x1="310"
            y1="236"
            x2="310"
            y2="250"
            stroke="#F6CF57"
            strokeWidth="3"
          />
        </svg>
      );
    case "moment-4":
      return (
        <svg
          viewBox="0 0 600 360"
          className="w-full h-auto rounded-xl border-2 border-[#183B57]"
          role="img"
          aria-label="Badlands buttes and rancher barn sunrise"
        >
          <rect width="600" height="360" fill="#F6CF57" />
          <rect width="600" height="145" fill="#F8ECDD" />
          <circle cx="145" cy="145" r="55" fill="#F25C54" />
          <polygon points="0,210 65,135 130,135 185,210" fill="#F25C54" />
          <polygon points="150,210 235,120 315,120 390,210" fill="#087F8C" />
          <polygon points="340,210 430,140 520,140 600,210" fill="#F25C54" />
          <line
            x1="55"
            y1="160"
            x2="145"
            y2="160"
            stroke="#F6CF57"
            strokeWidth="4"
          />
          <line
            x1="210"
            y1="150"
            x2="340"
            y2="150"
            stroke="#F8ECDD"
            strokeWidth="4"
          />
          <line
            x1="410"
            y1="165"
            x2="545"
            y2="165"
            stroke="#F6CF57"
            strokeWidth="4"
          />
          <rect y="210" width="600" height="150" fill="#183B57" />
          <g transform="translate(350, 165)">
            <polygon
              points="0,45 55,5 110,45 110,115 0,115"
              fill="#F25C54"
              stroke="#F8ECDD"
              strokeWidth="3"
            />
            <rect
              x="35"
              y="65"
              width="40"
              height="50"
              fill="#183B57"
              stroke="#F8ECDD"
              strokeWidth="2"
            />
            <line
              x1="35"
              y1="65"
              x2="75"
              y2="115"
              stroke="#F8ECDD"
              strokeWidth="2"
            />
            <line
              x1="75"
              y1="65"
              x2="35"
              y2="115"
              stroke="#F8ECDD"
              strokeWidth="2"
            />
            <rect x="44" y="28" width="22" height="22" fill="#F6CF57" />
          </g>
          <line
            x1="275"
            y1="155"
            x2="262"
            y2="275"
            stroke="#F8ECDD"
            strokeWidth="3"
          />
          <line
            x1="275"
            y1="155"
            x2="288"
            y2="275"
            stroke="#F8ECDD"
            strokeWidth="3"
          />
          <circle
            cx="275"
            cy="155"
            r="22"
            fill="none"
            stroke="#F6CF57"
            strokeWidth="3"
            strokeDasharray="5 5"
          />
        </svg>
      );
    case "moment-5":
      return (
        <svg
          viewBox="0 0 600 360"
          className="w-full h-auto rounded-xl border-2 border-[#183B57]"
          role="img"
          aria-label="Portland gallery wall with framed sunrise prints and headphones"
        >
          <rect width="600" height="360" fill="#F8ECDD" />
          <rect width="600" height="34" fill="#183B57" />
          <line
            x1="40"
            y1="34"
            x2="560"
            y2="34"
            stroke="#087F8C"
            strokeWidth="4"
          />
          <polygon
            points="150,34 115,95 185,95"
            fill="#F6CF57"
            opacity="0.45"
          />
          <polygon
            points="300,34 265,95 335,95"
            fill="#F6CF57"
            opacity="0.45"
          />
          <polygon
            points="450,34 415,95 485,95"
            fill="#F6CF57"
            opacity="0.45"
          />
          <rect
            x="85"
            y="85"
            width="130"
            height="145"
            fill="#FFFFFF"
            stroke="#183B57"
            strokeWidth="4"
          />
          <rect x="103" y="103" width="94" height="94" fill="#087F8C" />
          <circle cx="150" cy="155" r="24" fill="#F6CF57" />
          <rect x="103" y="160" width="94" height="37" fill="#183B57" />
          <rect
            x="235"
            y="75"
            width="130"
            height="155"
            fill="#FFFFFF"
            stroke="#183B57"
            strokeWidth="4"
          />
          <rect x="253" y="93" width="94" height="104" fill="#F25C54" />
          <circle cx="300" cy="145" r="26" fill="#F6CF57" />
          <polygon points="253,197 295,150 347,197" fill="#183B57" />
          <rect
            x="385"
            y="85"
            width="130"
            height="145"
            fill="#FFFFFF"
            stroke="#183B57"
            strokeWidth="4"
          />
          <rect x="403" y="103" width="94" height="94" fill="#183B57" />
          <circle cx="450" cy="145" r="22" fill="#F25C54" />
          <rect x="403" y="155" width="94" height="42" fill="#087F8C" />
          <rect x="60" y="280" width="480" height="16" rx="4" fill="#183B57" />
          <rect x="95" y="296" width="16" height="64" fill="#183B57" />
          <rect x="489" y="296" width="16" height="64" fill="#183B57" />
          <path
            d="M 275 278 A 25 25 0 0 1 325 278"
            fill="none"
            stroke="#F25C54"
            strokeWidth="6"
          />
          <rect x="266" y="264" width="12" height="16" rx="4" fill="#087F8C" />
          <rect x="322" y="264" width="12" height="16" rx="4" fill="#087F8C" />
        </svg>
      );
    case "moment-6":
    default:
      return (
        <svg
          viewBox="0 0 600 360"
          className="w-full h-auto rounded-xl border-2 border-[#183B57]"
          role="img"
          aria-label="Frozen Lake Superior winter solstice sunrise"
        >
          <rect width="600" height="360" fill="#183B57" />
          <rect y="65" width="600" height="65" fill="#087F8C" />
          <rect y="125" width="600" height="55" fill="#F25C54" />
          <circle cx="300" cy="175" r="56" fill="#F6CF57" />
          <rect y="180" width="600" height="180" fill="#F8ECDD" />
          <polygon
            points="0,215 170,195 250,235 0,255"
            fill="#087F8C"
            opacity="0.35"
          />
          <polygon
            points="340,225 600,200 600,260 390,250"
            fill="#087F8C"
            opacity="0.4"
          />
          <polygon
            points="265,180 335,180 375,360 225,360"
            fill="#F6CF57"
            opacity="0.55"
          />
          <polygon points="45,270 75,140 105,270" fill="#183B57" />
          <polygon points="95,280 120,175 145,280" fill="#183B57" />
          <polygon points="495,275 525,150 555,275" fill="#183B57" />
          <polygon points="0,265 185,295 230,360 0,360" fill="#183B57" />
          <polygon points="430,300 600,260 600,360 395,360" fill="#183B57" />
        </svg>
      );
  }
}

// =========================================================================
// 3. AUDIO HELPERS (PCM TO WAV FALLBACK)
// =========================================================================
function base64ToArrayBuffer(base64) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

function pcmToWav(pcm16, sampleRate) {
  const numChannels = 1;
  const byteRate = sampleRate * numChannels * 2;
  const blockAlign = numChannels * 2;
  const dataSize = pcm16.byteLength;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeString = (offset, str) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeString(36, "data");
  view.setUint32(40, dataSize, true);

  const pcmView = new Int16Array(buffer, 44);
  pcmView.set(pcm16);
  return new Blob([buffer], { type: "audio/wav" });
}

// =========================================================================
// 4. MAIN APP COMPONENT
// =========================================================================
export default function App() {
  const [activeSectionId, setActiveSectionId] = useState("top");
  const [odometer, setOdometer] = useState("00,000 MI");
  const [selectedMomentIndex, setSelectedMomentIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioStatus, setAudioStatus] = useState(
    "Ready: Original Field Tape & Scene Ambience",
  );
  const [ambienceEnabled, setAmbienceEnabled] = useState(true);

  // Guestbook state
  const [postcards, setPostcards] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to defaults
    }
    return DEFAULT_POSTCARDS;
  });
  const [visitorName, setVisitorName] = useState("");
  const [stopLocation, setStopLocation] = useState("");
  const [stopNote, setStopNote] = useState("");
  const [showPinConfirmation, setShowPinConfirmation] = useState(false);

  // Refs for audio cleanup & caching
  const ttsCacheRef = useRef({});
  const voiceAudioRef = useRef(null);
  const toneNodesRef = useRef([]);
  const toneLoopsRef = useRef([]);
  const progressTimerRef = useRef(null);
  const activePlaySessionRef = useRef(0);

  // =========================================================================
  // INTERSECTION OBSERVER FOR ODOMETER & NAV PILLS
  // =========================================================================
  useEffect(() => {
    const sections = document.querySelectorAll("section[id], footer[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSectionId(id);
            const foundMoment = MOMENTS.find((m) => m.id === id);
            if (foundMoment) {
              setOdometer(foundMoment.odometer);
            } else if (id === "top") {
              setOdometer("00,000 MI");
            } else if (id === "guestbook" || id === "closing") {
              setOdometer("34,800 MI");
            }
          }
        });
      },
      { threshold: 0.45 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // =========================================================================
  // TONE.JS AMBIENT SOUNDSCAPE ENGINE
  // =========================================================================
  const stopSceneSoundscape = useCallback(() => {
    toneLoopsRef.current.forEach((loop) => {
      try {
        loop.stop();
        loop.dispose();
      } catch {
        // Ignore already disposed Tone loop
      }
    });
    toneLoopsRef.current = [];

    toneNodesRef.current.forEach((node) => {
      try {
        if (typeof node.stop === "function") node.stop();
        if (typeof node.releaseAll === "function") node.releaseAll();
        node.dispose();
      } catch {
        // Ignore already disposed Tone node
      }
    });
    toneNodesRef.current = [];
    try {
      Tone.Transport.stop();
    } catch {
      // Ignore transport stop state errors
    }
  }, []);

  const startSceneSoundscape = useCallback(
    async (type) => {
      stopSceneSoundscape();
      if (!ambienceEnabled) return;

      try {
        await Tone.start();

        // Mechanical cassette deck click
        const click = new Tone.MembraneSynth({ volume: -16 }).toDestination();
        click.triggerAttackRelease("C2", "32n");
        toneNodesRef.current.push(click);

        if (type === "van") {
          const engineFilter = new Tone.Filter(110, "lowpass").toDestination();
          const engineOsc = new Tone.Oscillator(54, "sawtooth").connect(
            engineFilter,
          );
          engineOsc.volume.value = -24;
          engineOsc.start();

          const pad = new Tone.PolySynth(Tone.Synth, {
            oscillator: { type: "sine" },
            envelope: { attack: 1.5, release: 2 },
            volume: -24,
          }).toDestination();
          pad.triggerAttack(["D3", "A3", "F#4"]);
          toneNodesRef.current.push(engineFilter, engineOsc, pad);
        } else if (type === "coast") {
          const surfFilter = new Tone.Filter(380, "lowpass").toDestination();
          const surfNoise = new Tone.Noise("pink").connect(surfFilter);
          surfNoise.volume.value = -19;
          surfNoise.start();

          const swellLfo = new Tone.LFO("0.14hz", 160, 620).start();
          swellLfo.connect(surfFilter.frequency);
          toneNodesRef.current.push(surfFilter, surfNoise, swellLfo);
        } else if (type === "storm") {
          const rainFilter = new Tone.Filter(1400, "bandpass").toDestination();
          const rainNoise = new Tone.Noise("pink").connect(rainFilter);
          rainNoise.volume.value = -21;
          rainNoise.start();

          const thunderSynth = new Tone.NoiseSynth({
            noise: { type: "brown" },
            envelope: { attack: 0.4, decay: 2.2, sustain: 0.1, release: 1.8 },
            volume: -18,
          }).toDestination();
          const thunderFilter = new Tone.Filter(150, "lowpass").toDestination();
          thunderSynth.connect(thunderFilter);
          thunderSynth.triggerAttackRelease("2n");

          const thunderLoop = new Tone.Loop((time) => {
            thunderSynth.triggerAttackRelease("2n", time);
          }, "7s").start("+4s");
          Tone.Transport.start();

          toneNodesRef.current.push(
            rainFilter,
            rainNoise,
            thunderSynth,
            thunderFilter,
          );
          toneLoopsRef.current.push(thunderLoop);
        } else if (type === "prairie") {
          const breezeFilter = new Tone.Filter(420, "bandpass").toDestination();
          const breeze = new Tone.Noise("pink").connect(breezeFilter);
          breeze.volume.value = -25;
          breeze.start();

          const chime = new Tone.PluckSynth({ volume: -20 }).toDestination();
          const notes = ["E4", "G#4", "B4", "D#5", "F#5"];
          const chimeLoop = new Tone.Loop((time) => {
            const note = notes[Math.floor(Math.random() * notes.length)];
            chime.triggerAttack(note, time);
          }, "2.2s").start(0);
          Tone.Transport.start();

          toneNodesRef.current.push(breezeFilter, breeze, chime);
          toneLoopsRef.current.push(chimeLoop);
        } else if (type === "gallery") {
          const warmFilter = new Tone.Filter(900, "lowpass").toDestination();
          const keys = new Tone.PolySynth(Tone.Synth, {
            oscillator: { type: "triangle" },
            envelope: { attack: 0.8, decay: 0.5, sustain: 0.6, release: 2.5 },
            volume: -22,
          }).connect(warmFilter);

          const chords = [
            ["F3", "A3", "C4", "E4"],
            ["D3", "F3", "A3", "C4"],
            ["G3", "B3", "D4", "F4"],
            ["C3", "E3", "G3", "B3"],
          ];
          let step = 0;
          const chordLoop = new Tone.Loop((time) => {
            keys.triggerAttackRelease(
              chords[step % chords.length],
              "3.5s",
              time,
            );
            step++;
          }, "4s").start(0);
          Tone.Transport.start();

          toneNodesRef.current.push(warmFilter, keys);
          toneLoopsRef.current.push(chordLoop);
        } else if (type === "solstice") {
          const windFilter = new Tone.Filter(520, "bandpass").toDestination();
          const wind = new Tone.Noise("white").connect(windFilter);
          wind.volume.value = -27;
          wind.start();

          const windLfo = new Tone.LFO("0.18hz", 320, 780).start();
          windLfo.connect(windFilter.frequency);

          const pad = new Tone.PolySynth(Tone.Synth, {
            oscillator: { type: "sine" },
            envelope: { attack: 2, release: 3 },
            volume: -21,
          }).toDestination();
          pad.triggerAttack(["C3", "G3", "D4", "E4"]);

          toneNodesRef.current.push(windFilter, wind, windLfo, pad);
        }
      } catch {
        // Ignore audio context autoplay errors
      }
    },
    [ambienceEnabled, stopSceneSoundscape],
  );

  // =========================================================================
  // FIELD TAPE & FALLBACK VOICE PLAYBACK
  // =========================================================================
  const stopAllAudio = useCallback(() => {
    activePlaySessionRef.current += 1;
    stopSceneSoundscape();
    if (voiceAudioRef.current) {
      try {
        voiceAudioRef.current.pause();
        voiceAudioRef.current.currentTime = 0;
      } catch {
        // Ignore audio pause errors
      }
      voiceAudioRef.current = null;
    }
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore speechSynthesis cancel errors
      }
    }
    if (progressTimerRef.current) {
      clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
    setIsPlaying(false);
    setAudioStatus("Ready: Original Field Tape & Scene Ambience");
  }, [stopSceneSoundscape]);

  const fetchCloudVoiceUrl = async (index) => {
    if (ttsCacheRef.current[index]) {
      return ttsCacheRef.current[index];
    }

    const m = MOMENTS[index];
    const apiKey = import.meta.env?.VITE_GEMINI_API_KEY || "";
    if (!apiKey) return null;

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`;

    const speechConfig = m.isMultiSpeaker
      ? {
          multiSpeakerVoiceConfig: {
            speakerVoiceConfigs: [
              {
                speaker: "Elise",
                voiceConfig: { prebuiltVoiceConfig: { voiceName: "Aoede" } },
              },
              {
                speaker: "Earl",
                voiceConfig: { prebuiltVoiceConfig: { voiceName: "Algenib" } },
              },
            ],
          },
        }
      : {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: m.ttsVoice || "Aoede" },
          },
        };

    const payload = {
      contents: [{ parts: [{ text: m.ttsPrompt }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig,
      },
      model: "gemini-2.5-flash-preview-tts",
    };

    const delays = [1000, 2000, 4000];
    for (let attempt = 0; attempt <= delays.length; attempt++) {
      try {
        const res = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const part = data?.candidates?.[0]?.content?.parts?.[0];
        const audioData = part?.inlineData?.data;
        const mimeType = part?.inlineData?.mimeType;

        if (audioData && mimeType && mimeType.startsWith("audio/")) {
          const rateMatch = mimeType.match(/rate=(\d+)/);
          const sampleRate = rateMatch ? parseInt(rateMatch[1], 10) : 24000;
          const pcmBuffer = base64ToArrayBuffer(audioData);
          const pcm16 = new Int16Array(pcmBuffer);
          const wavBlob = pcmToWav(pcm16, sampleRate);
          const url = URL.createObjectURL(wavBlob);
          ttsCacheRef.current[index] = url;
          return url;
        }
        throw new Error("Missing audio payload");
      } catch {
        if (attempt === delays.length) return null;
        await new Promise((r) => setTimeout(r, delays[attempt]));
      }
    }
    return null;
  };

  const handlePlayTape = async (index) => {
    const m = MOMENTS[index];
    if (!m) return;

    const sessionId = ++activePlaySessionRef.current;
    setIsPlaying(true);
    setAudioProgress(12);
    setAudioStatus("Cueing cassette deck & rolling ambient tape...");

    await startSceneSoundscape(m.soundscapeType);

    if (activePlaySessionRef.current !== sessionId) return;

    const tryFallbackSpeech = () => {
      if (activePlaySessionRef.current !== sessionId) return;
      setAudioStatus("Field Tape Reading + Scene Soundbed");
      if ("speechSynthesis" in window) {
        const utterance = new SpeechSynthesisUtterance(
          m.transcriptLines.join(" "),
        );
        utterance.rate = 0.95;
        let fakePct = 15;
        progressTimerRef.current = setInterval(() => {
          fakePct = Math.min(95, fakePct + 4);
          setAudioProgress(fakePct);
        }, 500);
        utterance.onend = () => {
          setAudioProgress(100);
          stopAllAudio();
        };
        window.speechSynthesis.speak(utterance);
      }
    };

    const audioUrl = m.audioFile || (await fetchCloudVoiceUrl(index));

    if (audioUrl) {
      setAudioStatus("On Air: Original Field Recording + Scene Soundbed");
      const audio = new Audio(audioUrl);
      voiceAudioRef.current = audio;

      audio.addEventListener("timeupdate", () => {
        if (audio.duration) {
          setAudioProgress(
            Math.min(100, (audio.currentTime / audio.duration) * 100),
          );
        }
      });

      audio.addEventListener("ended", () => {
        setAudioProgress(100);
        setTimeout(() => stopAllAudio(), 800);
      });

      audio.addEventListener("error", () => {
        tryFallbackSpeech();
      });

      try {
        await audio.play();
      } catch {
        tryFallbackSpeech();
      }
    } else {
      tryFallbackSpeech();
    }
  };

  const openModal = (index) => {
    stopAllAudio();
    setAudioProgress(0);
    setSelectedMomentIndex(index);
  };

  const closeModal = useCallback(() => {
    stopAllAudio();
    setSelectedMomentIndex(null);
  }, [stopAllAudio]);

  // Toggle ambience live while playing
  useEffect(() => {
    if (!isPlaying || selectedMomentIndex === null) return;
    if (ambienceEnabled) {
      startSceneSoundscape(MOMENTS[selectedMomentIndex].soundscapeType);
    } else {
      stopSceneSoundscape();
    }
  }, [
    ambienceEnabled,
    isPlaying,
    selectedMomentIndex,
    startSceneSoundscape,
    stopSceneSoundscape,
  ]);

  // Escape key & cleanup on unmount
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && selectedMomentIndex !== null) {
        closeModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedMomentIndex, closeModal]);

  useEffect(() => {
    return () => stopAllAudio();
  }, [stopAllAudio]);

  // =========================================================================
  // GUESTBOOK FORM HANDLER
  // =========================================================================
  const handleAddPostcard = (e) => {
    e.preventDefault();
    if (!visitorName.trim() || !stopLocation.trim() || !stopNote.trim()) return;

    const updated = [
      {
        name: visitorName.trim(),
        location: stopLocation.trim(),
        note: stopNote.trim(),
        date: "JUST PINNED",
      },
      ...postcards,
    ];
    setPostcards(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    setVisitorName("");
    setStopLocation("");
    setStopNote("");
    setShowPinConfirmation(true);
    setTimeout(() => setShowPinConfirmation(false), 3500);
  };

  const currentMoment =
    selectedMomentIndex !== null ? MOMENTS[selectedMomentIndex] : null;

  return (
    <div
      className="min-h-screen bg-[#F8ECDD] text-[#183B57] font-sans selection:bg-[#F6CF57] selection:text-[#183B57]"
      style={{
        backgroundImage:
          "radial-gradient(rgba(24, 59, 87, 0.08) 1px, transparent 0)",
        backgroundSize: "20px 20px",
      }}
    >
      {/* Inline Keyframes & Retro Card Shadows */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,700;1,9..144,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');
        .font-serif-display { font-family: 'Fraunces', Georgia, serif; }
        .font-mono-retro { font-family: 'Space Mono', monospace; }
        .font-sans-body { font-family: 'Plus Jakarta Sans', sans-serif; }
        .mf-shadow {
          box-shadow: 6px 6px 0px #183B57;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .mf-shadow:hover {
          transform: translate(-2px, -2px);
          box-shadow: 9px 9px 0px #183B57;
        }
        .retro-btn-shadow {
          box-shadow: 3px 3px 0px #183B57;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .retro-btn-shadow:hover {
          transform: translate(-1px, -1px);
          box-shadow: 4px 4px 0px #183B57;
        }
        @keyframes spinReel {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-reel {
          animation: spinReel 3.5s linear infinite;
        }
      `}</style>

      {/* ===================================================================== */}
      {/* FLOATING VINTAGE RADIO FREQUENCY HEADER                               */}
      {/* ===================================================================== */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#F8ECDD]/95 backdrop-blur-sm border-b-2 border-[#183B57] px-4 py-2.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          <a href="#top" className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-[#F25C54] border border-[#183B57] animate-pulse" />
            <span className="font-mono-retro text-xs sm:text-sm font-bold tracking-wider uppercase text-[#183B57]">
              FM 88.9 • 400 MILES TO DAWN
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1.5 font-mono-retro text-xs">
            {[
              { id: "moment-1", label: "01 JAN" },
              { id: "moment-2", label: "02 MAR" },
              { id: "moment-3", label: "03 MAY" },
              { id: "moment-4", label: "04 JUL" },
              { id: "moment-5", label: "05 OCT" },
              { id: "moment-6", label: "06 DEC" },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-2.5 py-1 rounded border border-[#183B57] transition ${
                  activeSectionId === item.id
                    ? "bg-[#F6CF57] font-bold"
                    : "bg-[#F8ECDD] hover:bg-[#F6CF57]/60"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#guestbook"
              className={`px-2.5 py-1 rounded border border-[#183B57] transition ${
                activeSectionId === "guestbook"
                  ? "bg-[#F6CF57] text-[#183B57] font-bold"
                  : "bg-[#087F8C] text-[#F8ECDD] hover:bg-[#183B57]"
              }`}
            >
              2027 ROUTE
            </a>
          </nav>

          <span className="font-mono-retro text-xs font-bold bg-[#183B57] text-[#F6CF57] px-2.5 py-1 rounded">
            {odometer}
          </span>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* OPENING FULL-SCREEN TITLE SECTION                                     */}
      {/* ===================================================================== */}
      <section
        id="top"
        className="min-h-screen w-full flex flex-col justify-center items-center px-4 pt-20 pb-12 border-b-2 border-[#183B57] bg-[#F8ECDD]"
      >
        <div
          className="max-w-4xl w-full mx-auto text-center space-y-6"
          style={{ marginLeft: "auto", marginRight: "auto" }}
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-2 bg-[#183B57] text-[#F8ECDD] px-4 py-1.5 rounded-full font-mono-retro text-xs tracking-widest uppercase">
            <span>2026 ANNUAL FIELD LOG</span>
            <span className="text-[#F6CF57]">•</span>
            <span>ELISE O’CONNELL</span>
            <span className="text-[#F6CF57]">•</span>
            <span>120 MEDIUM FORMAT & AM/FM</span>
          </div>

          <h1 className="font-serif-display text-5xl sm:text-7xl md:text-8xl font-bold text-[#183B57] tracking-tight leading-[0.95] text-center">
            400 Miles <br className="sm:hidden" />
            to <span className="text-[#F25C54] italic">Dawn</span>
          </h1>

          <p
            className="font-mono-retro text-sm sm:text-base text-[#087F8C] font-bold uppercase tracking-widest max-w-xl mx-auto text-center"
            style={{ marginLeft: "auto", marginRight: "auto" }}
          >
            2026 Year in Review • Cross-Country Van-Life, Medium-Format Sunrise
            Photography & Midnight Indie Radio
          </p>

          {/* Hero Medium-Format Horizon Contact Card */}
          <div
            className="max-w-xl mx-auto my-6 bg-[#EFE0CD] border-2 border-[#183B57] rounded-2xl p-4 sm:p-6 mf-shadow"
            style={{ marginLeft: "auto", marginRight: "auto" }}
          >
            <div className="flex justify-between items-center font-mono-retro text-[11px] text-[#183B57]/75 mb-2 border-b border-[#183B57]/20 pb-1.5">
              <span>KODAK PORTRA 400 • 6x7 NEGATIVE</span>
              <span>EXP. 00 / 2026 ARCHIVE</span>
            </div>
            <svg
              viewBox="0 0 600 240"
              className="w-full h-auto rounded-lg border-2 border-[#183B57] bg-[#183B57]"
              role="img"
              aria-label="Retro sunrise horizon over open highway"
            >
              <rect width="600" height="240" fill="#183B57" />
              <rect y="75" width="600" height="55" fill="#087F8C" />
              <rect y="120" width="600" height="45" fill="#F25C54" />
              <circle cx="300" cy="155" r="58" fill="#F6CF57" />
              <rect x="230" y="136" width="140" height="3" fill="#F25C54" />
              <rect x="230" y="146" width="140" height="4" fill="#F25C54" />
              <rect x="230" y="157" width="140" height="5" fill="#183B57" />
              <polygon points="0,165 95,115 195,165" fill="#183B57" />
              <polygon points="140,165 235,128 330,165" fill="#183B57" />
              <polygon points="365,165 475,110 600,165" fill="#183B57" />
              <rect y="165" width="600" height="75" fill="#183B57" />
              <polygon
                points="278,165 322,165 440,240 160,240"
                fill="#087F8C"
                stroke="#F8ECDD"
                strokeWidth="2"
              />
              <line
                x1="300"
                y1="170"
                x2="300"
                y2="180"
                stroke="#F6CF57"
                strokeWidth="3"
              />
              <line
                x1="300"
                y1="188"
                x2="300"
                y2="203"
                stroke="#F6CF57"
                strokeWidth="4"
              />
              <line
                x1="300"
                y1="213"
                x2="300"
                y2="235"
                stroke="#F6CF57"
                strokeWidth="5"
              />
              <path
                d="M 210 95 A 105 105 0 0 1 390 95"
                fill="none"
                stroke="#F8ECDD"
                strokeWidth="2"
                strokeDasharray="6 6"
                opacity="0.75"
              />
              <path
                d="M 180 75 A 145 145 0 0 1 420 75"
                fill="none"
                stroke="#F6CF57"
                strokeWidth="2"
                strokeDasharray="4 8"
                opacity="0.65"
              />
            </svg>
            <div className="flex justify-between items-center font-mono-retro text-[11px] text-[#183B57] mt-2 pt-1">
              <span>34,800 MILES LOGGED</span>
              <span>52 BROADCAST EPISODES</span>
              <span>120 FILM ROLLS</span>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#moment-1"
              className="retro-btn-shadow bg-[#F25C54] text-[#F8ECDD] font-mono-retro font-bold text-sm uppercase tracking-wider px-6 py-3.5 rounded-xl border-2 border-[#183B57] inline-flex items-center gap-2"
            >
              <span>Start the 2026 Route</span>
              <ArrowDown className="w-4 h-4" />
            </a>
            <span className="font-mono-retro text-xs text-[#183B57]/80">
              Tap any photo card or Listen In button to hear the midnight
              broadcast & camera log
            </span>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6 FULL-SCREEN MOMENTS IN EXACT ORDER                                  */}
      {/* ===================================================================== */}
      <main>
        {MOMENTS.map((m, index) => {
          const isEven = index % 2 === 1;
          return (
            <section
              key={m.id}
              id={m.id}
              className={`min-h-screen w-full flex flex-col justify-center py-20 px-4 border-b-2 border-[#183B57] ${m.bgClass}`}
            >
              <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Interactive Medium-Format Photo Card */}
                <div
                  className={`lg:col-span-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => openModal(index)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openModal(index);
                      }
                    }}
                    aria-label={`Open field tape transcript and camera note for ${m.title}`}
                    className="mf-shadow bg-white border-2 border-[#183B57] rounded-2xl p-4 sm:p-5 cursor-pointer group focus:outline-none focus:ring-4 focus:ring-[#F6CF57]"
                  >
                    <div className="flex items-center justify-between font-mono-retro text-[11px] text-[#183B57]/75 pb-2.5 mb-2.5 border-b border-[#183B57]/15">
                      <span className="font-bold text-[#183B57]">
                        FRAME {m.number} / 06
                      </span>
                      <span>{m.date.toUpperCase()}</span>
                      <span className="text-[#F25C54] font-bold group-hover:underline">
                        LISTEN & LOG ↗
                      </span>
                    </div>

                    <div className="relative overflow-hidden rounded-xl">
                      <MomentIllustration momentId={m.id} />
                      <div className="absolute bottom-3 right-3 bg-[#183B57]/95 text-[#F8ECDD] font-mono-retro text-[11px] px-3 py-1.5 rounded-lg border border-[#F8ECDD]/40 flex items-center gap-1.5 shadow">
                        <span className="w-2 h-2 rounded-full bg-[#F25C54] animate-ping" />
                        <span>{m.tapeId}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between font-mono-retro text-[11px] text-[#183B57]/75 pt-3 mt-2.5">
                      <span>120 MEDIUM FORMAT</span>
                      <span className="font-bold text-[#087F8C]">
                        {m.odometer}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Story Content (Exact Copy + Expanded Field Log) */}
                <div
                  className={`lg:col-span-6 space-y-4 ${isEven ? "lg:order-1" : "lg:order-2"}`}
                >
                  <div className="inline-flex items-center gap-2 bg-[#183B57] text-[#F6CF57] font-mono-retro text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                    <span>CHAPTER {m.number}</span>
                    <span>•</span>
                    <span>{m.date}</span>
                  </div>

                  <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#183B57] leading-tight">
                    {m.title}
                  </h2>

                  {/* Exact User Wording */}
                  <p className="font-sans-body text-lg sm:text-xl font-medium text-[#183B57] leading-relaxed">
                    {m.exactCopy}
                  </p>

                  {/* Expanded Field Dispatch Detail */}
                  <p className="font-sans-body text-sm sm:text-base text-[#183B57]/85 leading-relaxed border-l-4 border-[#087F8C] pl-4">
                    {m.expandedFieldLog}
                  </p>

                  {/* Highlighted Stat Callout Badge */}
                  <div className="bg-[#F6CF57]/70 border-2 border-[#183B57] rounded-xl px-4 py-3 inline-flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-[#F25C54] border border-[#183B57] shrink-0" />
                    <span className="font-mono-retro text-xs sm:text-sm font-bold text-[#183B57]">
                      {m.statBadge}
                    </span>
                  </div>

                  {/* Interactive "Listen In" Button */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => openModal(index)}
                      className="retro-btn-shadow bg-[#087F8C] text-[#F8ECDD] hover:bg-[#183B57] font-mono-retro font-bold text-xs sm:text-sm uppercase tracking-wider px-5 py-3.5 rounded-xl border-2 border-[#183B57] inline-flex items-center gap-2.5 cursor-pointer"
                    >
                      <Play className="w-4 h-4 text-[#F6CF57] fill-current" />
                      <span>Listen In</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </main>

      {/* ===================================================================== */}
      {/* 2027 ROUTE POSTCARD GUESTBOOK SECTION                                 */}
      {/* ===================================================================== */}
      <section
        id="guestbook"
        className="min-h-screen w-full flex flex-col justify-center py-20 px-4 bg-[#087F8C] border-t-2 border-b-2 border-[#183B57] text-[#F8ECDD]"
      >
        <div className="max-w-5xl w-full mx-auto space-y-8">
          <div className="text-center space-y-3">
            <span className="inline-block bg-[#F6CF57] text-[#183B57] font-mono-retro text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border-2 border-[#183B57]">
              OPEN FREQUENCY • LISTENER DISPATCH
            </span>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#F8ECDD]">
              2027 Route Postcard Guestbook
            </h2>
            <p className="font-sans-body text-[#F8ECDD]/90 max-w-2xl mx-auto text-base sm:text-lg">
              Where should Elise point the 2014 Sprinter van next year? Drop a
              highway pullout, diner, national forest, or sunrise overlook onto
              the dashboard corkboard.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Vintage Postcard Form */}
            <div className="lg:col-span-5 bg-[#F8ECDD] text-[#183B57] rounded-2xl border-2 border-[#183B57] p-6 mf-shadow">
              <div className="flex items-center justify-between border-b-2 border-[#183B57] pb-3 mb-4">
                <div>
                  <span className="font-mono-retro text-xs font-bold uppercase text-[#F25C54] block">
                    AIRMAIL POSTCARD
                  </span>
                  <h3 className="font-serif-display text-xl font-bold">
                    Pin a 2027 Stop
                  </h3>
                </div>
                <div className="w-14 h-16 bg-[#F6CF57] border-2 border-dashed border-[#183B57] rounded flex flex-col items-center justify-center p-1 text-center">
                  <span className="font-mono-retro text-[9px] font-bold leading-tight">
                    2027
                  </span>
                  <MapPin className="w-5 h-5 text-[#F25C54] my-0.5" />
                  <span className="font-mono-retro text-[8px] font-bold">
                    400 MI
                  </span>
                </div>
              </div>

              <form onSubmit={handleAddPostcard} className="space-y-4">
                <div>
                  <label className="block font-mono-retro text-xs font-bold uppercase mb-1">
                    Your Name / CB Handle
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={40}
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="e.g., NightOwl_77 or Maya"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#183B57] font-sans-body text-sm text-[#183B57] focus:outline-none focus:ring-2 focus:ring-[#F25C54]"
                  />
                </div>

                <div>
                  <label className="block font-mono-retro text-xs font-bold uppercase mb-1">
                    Road-Trip Stop & State
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={60}
                    value={stopLocation}
                    onChange={(e) => setStopLocation(e.target.value)}
                    placeholder="e.g., Highway 12 Overlook, Utah"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#183B57] font-sans-body text-sm text-[#183B57] focus:outline-none focus:ring-2 focus:ring-[#F25C54]"
                  />
                </div>

                <div>
                  <label className="block font-mono-retro text-xs font-bold uppercase mb-1">
                    Why Catch Dawn Here?
                  </label>
                  <textarea
                    rows={3}
                    required
                    maxLength={180}
                    value={stopNote}
                    onChange={(e) => setStopNote(e.target.value)}
                    placeholder="Best diner coffee at 4:45 AM, red rock horizon, great AM reception..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#183B57] font-sans-body text-sm text-[#183B57] focus:outline-none focus:ring-2 focus:ring-[#F25C54]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full retro-btn-shadow bg-[#F25C54] text-[#F8ECDD] font-mono-retro font-bold text-sm uppercase tracking-wider py-3 px-4 rounded-xl border-2 border-[#183B57] cursor-pointer"
                >
                  Stamp & Pin Postcard
                </button>
              </form>

              {showPinConfirmation && (
                <p className="mt-3 font-mono-retro text-xs font-bold text-[#087F8C] flex items-center justify-center gap-1.5">
                  <Check className="w-4 h-4" />
                  <span>Postcard pinned to Elise’s 2027 route board!</span>
                </p>
              )}
            </div>

            {/* Pinned Postcards Corkboard */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-retro text-xs font-bold uppercase tracking-wider text-[#F6CF57]">
                  PINNED LISTENER POSTCARDS ({postcards.length})
                </span>
                <span className="font-mono-retro text-xs text-[#F8ECDD]/80">
                  Saved locally on your dashboard
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {postcards.map((card, idx) => (
                  <article
                    key={`${card.name}-${idx}`}
                    className={`bg-[#F8ECDD] text-[#183B57] border-2 border-[#183B57] rounded-xl p-4 mf-shadow ${
                      idx % 2 === 0 ? "sm:-rotate-1" : "sm:rotate-1"
                    } hover:rotate-0 transition-transform`}
                  >
                    <div className="flex items-start justify-between gap-2 border-b border-[#183B57]/25 pb-2 mb-2.5">
                      <div>
                        <span className="font-mono-retro text-[10px] font-bold uppercase text-[#F25C54] block">
                          2027 STOP SUGGESTION
                        </span>
                        <h4 className="font-serif-display text-lg font-bold leading-snug">
                          {card.location}
                        </h4>
                      </div>
                      <span className="bg-[#F6CF57] text-[#183B57] font-mono-retro text-[10px] font-bold px-2 py-0.5 rounded border border-[#183B57] shrink-0">
                        {card.date || "2027"}
                      </span>
                    </div>
                    <p className="font-sans-body text-sm text-[#183B57]/90 leading-relaxed mb-3">
                      “{card.note}”
                    </p>
                    <div className="font-mono-retro text-xs font-bold text-[#087F8C] flex items-center justify-between">
                      <span>— {card.name}</span>
                      <span>★ PINNED</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* CLOSING SCREEN THANKING THE READER                                    */}
      {/* ===================================================================== */}
      <footer
        id="closing"
        className="min-h-screen w-full flex flex-col justify-center items-center px-4 py-16 bg-[#183B57] text-[#F8ECDD]"
      >
        <div
          className="max-w-3xl w-full mx-auto text-center space-y-8"
          style={{ marginLeft: "auto", marginRight: "auto" }}
        >
          <div
            className="max-w-xs mx-auto"
            style={{ marginLeft: "auto", marginRight: "auto" }}
          >
            <svg
              viewBox="0 0 260 150"
              className="w-full h-auto"
              role="img"
              aria-label="400 Miles to Dawn Cassette Tape Sign Off"
            >
              <rect
                x="10"
                y="10"
                width="240"
                height="130"
                rx="14"
                fill="#F8ECDD"
                stroke="#F6CF57"
                strokeWidth="4"
              />
              <rect
                x="26"
                y="24"
                width="208"
                height="44"
                rx="6"
                fill="#F25C54"
              />
              <text
                x="130"
                y="44"
                textAnchor="middle"
                fill="#F8ECDD"
                fontFamily="monospace"
                fontWeight="bold"
                fontSize="11"
              >
                SEASON 01 • 2026 COMPLETE
              </text>
              <text
                x="130"
                y="60"
                textAnchor="middle"
                fill="#183B57"
                fontFamily="serif"
                fontWeight="bold"
                fontSize="13"
              >
                400 Miles to Dawn
              </text>
              <rect
                x="55"
                y="78"
                width="150"
                height="36"
                rx="18"
                fill="#183B57"
              />
              <circle
                cx="92"
                cy="96"
                r="12"
                fill="#F8ECDD"
                stroke="#087F8C"
                strokeWidth="3"
              />
              <circle
                cx="168"
                cy="96"
                r="12"
                fill="#F8ECDD"
                stroke="#087F8C"
                strokeWidth="3"
              />
              <rect
                x="110"
                y="88"
                width="40"
                height="16"
                fill="#087F8C"
                rx="2"
              />
              <polygon points="65,140 80,122 180,122 195,140" fill="#087F8C" />
            </svg>
          </div>

          <div className="space-y-4 text-center">
            <p className="font-mono-retro text-xs sm:text-sm uppercase tracking-widest text-[#F6CF57] text-center">
              SIGNING OFF FROM FREQUENCY FM 88.9 • DULUTH, MINNESOTA
            </p>
            <h2
              className="font-serif-display text-4xl sm:text-6xl font-bold text-[#F8ECDD] leading-tight text-center"
              style={{ color: "#F8ECDD" }}
            >
              Thank you for riding along through the dark to find the light.
            </h2>
            <p
              className="font-sans-body text-base sm:text-lg text-[#F8ECDD]/85 max-w-xl mx-auto leading-relaxed text-center"
              style={{
                marginLeft: "auto",
                marginRight: "auto",
                color: "rgba(248, 236, 221, 0.88)",
              }}
            >
              Whether you tuned in from a cab on I-90, developed a roll of 120
              film beside me, or stayed awake until the horizon turned
              gold—thank you for making 2026 unforgettable. Keep your headlights
              bright and your dial tuned low.
            </p>
          </div>

          <div className="pt-4 border-t border-[#F8ECDD]/20 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-retro text-xs text-[#F8ECDD]/75">
            <span>— Elise O’Connell, Host & Photographer</span>
            <a
              href="#top"
              className="retro-btn-shadow bg-[#F6CF57] text-[#183B57] font-bold px-4 py-2 rounded-lg border-2 border-[#F8ECDD] hover:bg-[#F8ECDD] transition inline-flex items-center gap-1.5"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Rewind to January 2026</span>
            </a>
          </div>
        </div>
      </footer>

      {/* ===================================================================== */}
      {/* BEHIND-THE-SCENES FIELD TAPE & CAMERA LOG MODAL                       */}
      {/* ===================================================================== */}
      {currentMoment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#183B57]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="bg-[#F8ECDD] text-[#183B57] border-2 border-[#183B57] rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-7 mf-shadow relative">
            {/* Top Cassette Header Bar */}
            <div className="flex items-center justify-between border-b-2 border-[#183B57] pb-3 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1 bg-[#183B57] px-2.5 py-1 rounded-full text-[#F6CF57]">
                  <Disc
                    className={`w-4 h-4 ${isPlaying ? "animate-reel" : ""}`}
                  />
                  <Disc
                    className={`w-4 h-4 ${isPlaying ? "animate-reel" : ""}`}
                  />
                </div>
                <span className="font-mono-retro text-xs font-bold uppercase tracking-wider text-[#F25C54]">
                  {currentMoment.tapeId} • {currentMoment.date.toUpperCase()}
                </span>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close transcript"
                className="w-8 h-8 rounded-lg border-2 border-[#183B57] bg-[#EFE0CD] hover:bg-[#F25C54] hover:text-[#F8ECDD] flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Title & Soundscape Tag */}
            <div className="mb-4">
              <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#183B57]">
                {currentMoment.title}
              </h3>
              <p className="font-mono-retro text-xs text-[#087F8C] font-bold mt-1 flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 shrink-0" />
                <span>{currentMoment.soundscapeLabel}</span>
              </p>
            </div>

            {/* Audio Deck Controls */}
            <div className="bg-[#183B57] text-[#F8ECDD] rounded-xl p-3.5 mb-5 space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    isPlaying
                      ? stopAllAudio()
                      : handlePlayTape(selectedMomentIndex)
                  }
                  className="bg-[#F25C54] text-[#F8ECDD] font-mono-retro text-xs font-bold px-3.5 py-2 rounded-lg border border-[#F8ECDD]/30 hover:bg-[#F25C54]/90 transition flex items-center gap-2 cursor-pointer shrink-0"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current" />
                  )}
                  <span>{isPlaying ? "STOP TAPE" : "LISTEN IN"}</span>
                </button>
                <div className="flex-1 h-2 bg-[#F8ECDD]/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#F6CF57] transition-all duration-300"
                    style={{ width: `${audioProgress}%` }}
                  />
                </div>
                <span className="font-mono-retro text-xs text-[#F6CF57] shrink-0">
                  {currentMoment.timestamp}
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono-retro text-[#F8ECDD]/80 pt-1 border-t border-[#F8ECDD]/15">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#F6CF57]" />
                  <span>{audioStatus}</span>
                </span>
                <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={ambienceEnabled}
                    onChange={(e) => setAmbienceEnabled(e.target.checked)}
                    className="accent-[#F6CF57] rounded"
                  />
                  <span>Ambience Bed</span>
                </label>
              </div>
            </div>

            {/* Midnight Call-In / Field Tape Transcript */}
            <div className="space-y-4">
              <div className="bg-white border-2 border-[#183B57] rounded-xl p-4">
                <span className="font-mono-retro text-[11px] font-bold uppercase tracking-wider text-[#087F8C] flex items-center gap-1.5 mb-1.5">
                  <Radio className="w-3.5 h-3.5" />
                  <span>MIDNIGHT CALL-IN & FIELD TAPE TRANSCRIPT</span>
                </span>
                <div className="font-serif-display italic text-base sm:text-lg text-[#183B57] leading-relaxed space-y-2.5">
                  {currentMoment.transcriptLines.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>

              {/* Medium-Format Camera Log Box */}
              <div className="bg-[#EFE0CD] border-2 border-[#183B57] rounded-xl p-4">
                <span className="font-mono-retro text-[11px] font-bold uppercase tracking-wider text-[#F25C54] flex items-center gap-1.5 mb-1.5">
                  <Camera className="w-3.5 h-3.5" />
                  <span>MEDIUM-FORMAT CAMERA & FILM NOTE</span>
                </span>
                <p className="font-mono-retro text-xs sm:text-sm text-[#183B57] leading-relaxed">
                  {currentMoment.cameraNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
