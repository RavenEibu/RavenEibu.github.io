#!/usr/bin/env python3
"""Deterministic "The Bench" SVG banner & OpenGraph PNG generator for @RavenEibu.
All text is converted to SVG <path> outlines using fontTools so GitHub Camo
and every browser render identical crisp typography with zero <text> tags.
"""
import math
import re
import os
import pathlib
import subprocess
import xml.etree.ElementTree as ET
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = pathlib.Path("/home/eibu/git/RavenEibu.github.io")
OUT = ROOT / "tools" / "brand" / "out"
OUT.mkdir(parents=True, exist_ok=True)

INTER_VAR = "/home/eibu/.local/share/fonts/Inter-VariableFont_opsz,wght.ttf"
MONO_REG = "/home/eibu/.local/share/fonts/JetBrainsMono/JetBrainsMonoNerdFontMono-Regular.ttf"
MONO_BOLD = "/home/eibu/.local/share/fonts/JetBrainsMono/JetBrainsMonoNerdFontMono-SemiBold.ttf"

def load_inter(weight: int, opsz: int = 32):
    ft = TTFont(INTER_VAR)
    return instantiateVariableFont(ft, {"wght": weight, "opsz": opsz})

FONTS = {
    "sans_bold": load_inter(700, 32),
    "sans_reg": load_inter(400, 24),
    "mono_bold": TTFont(MONO_BOLD),
    "mono_reg": TTFont(MONO_REG),
}

def text_to_path(text: str, font_key: str, size: float, x: float, y: float, fill: str, tracking: float = 0.0) -> str:
    """Convert text string into an outlined SVG <path> at baseline (x, y)."""
    font = FONTS[font_key]
    upm = font["head"].unitsPerEm
    scale = size / upm
    cmap = font.getBestCmap()
    glyph_set = font.getGlyphSet()
    hmtx = font["hmtx"]

    pen = SVGPathPen(glyph_set)
    cursor_x = x
    for ch in text:
        code = ord(ch)
        gname = cmap.get(code)
        if not gname:
            gname = cmap.get(ord(" ")) or ".notdef"
        if gname in glyph_set:
            tpen = TransformPen(pen, (scale, 0, 0, -scale, cursor_x, y))
            glyph_set[gname].draw(tpen)
        adv = hmtx[gname][0] if gname in hmtx.metrics else upm * 0.5
        cursor_x += adv * scale + tracking

    d = re.sub(r"-?\d+\.\d+", lambda m: f"{float(m.group()):.1f}".rstrip("0").rstrip(".") or "0", pen.getCommands())
    if not d:
        return ""
    return f'<path d="{d}" fill="{fill}"/>'

def measure_text(text: str, font_key: str, size: float, tracking: float = 0.0) -> float:
    font = FONTS[font_key]
    upm = font["head"].unitsPerEm
    scale = size / upm
    cmap = font.getBestCmap()
    hmtx = font["hmtx"]
    w = 0.0
    for ch in text:
        gname = cmap.get(ord(ch)) or cmap.get(ord(" ")) or ".notdef"
        adv = hmtx[gname][0] if gname in hmtx.metrics else upm * 0.5
        w += adv * scale + tracking
    return w

def readout_pair(label: str, value: str, x: float, y: float, size: float = 18.0) -> str:
    p1 = text_to_path(label + " ", "mono_bold", size, x, y, "#8B96A3", tracking=0.6)
    lw = measure_text(label + " ", "mono_bold", size, tracking=0.6)
    p2 = text_to_path(value, "mono_reg", size, x + lw, y, "#E6EDF3", tracking=0.2)
    return p1 + "\n  " + p2

def mulberry32(seed: int):
    a = seed & 0xFFFFFFFF
    def rand():
        nonlocal a
        a = (a + 0x6D2B79F5) & 0xFFFFFFFF
        t = ((a ^ (a >> 15)) * (a | 1)) & 0xFFFFFFFF
        t = (t ^ (t + (((t ^ (t >> 7)) * (t | 61)) & 0xFFFFFFFF))) & 0xFFFFFFFF
        return ((t ^ (t >> 14)) & 0xFFFFFFFF) / 4294967296.0
    return rand

# --- Motifs drawn inside box x=[816..1232], y=[40..224] (416x184) ---

def motif_tabpad():
    return """
    <g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <rect x="866" y="48" width="316" height="168" rx="18" fill="#0B0F17" stroke="#A8B3BF"/>
      <rect x="880" y="62" width="288" height="140" rx="10" stroke="#2A313C" stroke-width="1.5"/>
      <line x1="896" y1="84" x2="896" y2="180" stroke="#4CC9F0" stroke-opacity="0.35" stroke-width="3"/>
      <line x1="896" y1="116" x2="896" y2="180" stroke="#4CC9F0" stroke-width="3"/>
      <path d="M936 172 C974 96, 1026 94, 1062 128" stroke="#4CC9F0" stroke-width="3.5"/>
      <path d="M992 184 C1034 128, 1084 120, 1134 146" stroke="#B98CFF" stroke-width="3.5"/>
      <circle cx="1062" cy="128" r="14" stroke="#4CC9F0" stroke-opacity="0.35" stroke-width="2"/>
      <circle cx="1062" cy="128" r="7" fill="#4CC9F0" stroke="none"/>
      <circle cx="1134" cy="146" r="14" stroke="#B98CFF" stroke-opacity="0.35" stroke-width="2"/>
      <circle cx="1134" cy="146" r="7" fill="#B98CFF" stroke="none"/>
    </g>"""

def motif_choco():
    led_0a = text_to_path("0A", "mono_bold", 22, 902, 97, "#FF453A", tracking=1.0)
    return f"""
    <g fill="none" stroke-width="2.5" stroke-linecap="round">
      <rect x="852" y="54" width="344" height="156" rx="16" fill="#0B0F17" stroke="#A8B3BF"/>
      <rect x="876" y="70" width="84" height="38" rx="6" fill="#18080A" stroke="#FF453A" stroke-opacity="0.7" stroke-width="1.8"/>
      {led_0a}
      <circle cx="998" cy="89" r="4" fill="#FFB000" stroke="none"/>
      <line x1="1014" y1="89" x2="1168" y2="89" stroke="#2A313C" stroke-width="2"/>
      <g>
        <circle cx="904" cy="160" r="22" fill="#4CC9F0" fill-opacity="0.1" stroke="#4CC9F0"/>
        <circle cx="904" cy="160" r="7" fill="#4CC9F0" stroke="none"/>
        <circle cx="984" cy="160" r="22" fill="#FFB000" fill-opacity="0.12" stroke="#FFB000"/>
        <circle cx="984" cy="160" r="7" fill="#FFB000" stroke="none"/>
        <circle cx="1064" cy="160" r="22" fill="#3FD66B" fill-opacity="0.1" stroke="#3FD66B"/>
        <circle cx="1064" cy="160" r="7" fill="#3FD66B" stroke="none"/>
        <circle cx="1144" cy="160" r="22" fill="#FF6B9A" fill-opacity="0.1" stroke="#FF6B9A"/>
        <circle cx="1144" cy="160" r="7" fill="#FF6B9A" stroke="none"/>
      </g>
    </g>"""

def motif_inzone():
    l1 = text_to_path("GAME", "mono_bold", 13, 876, 88, "#8B96A3", tracking=0.5)
    l2 = text_to_path("CHAT", "mono_bold", 13, 876, 136, "#8B96A3", tracking=0.5)
    l3 = text_to_path("MIC",  "mono_bold", 13, 876, 184, "#8B96A3", tracking=0.5)
    return f"""
    <g>
      <rect x="854" y="50" width="340" height="164" rx="14" fill="#0B0F17" stroke="#2A313C" stroke-width="2"/>
      {l1}{l2}{l3}
      <rect x="936" y="76" width="232" height="14" rx="7" fill="#161C26"/>
      <rect x="936" y="76" width="182" height="14" rx="7" fill="#4CC9F0"/>
      <circle cx="1118" cy="83" r="10" fill="#07090C" stroke="#4CC9F0" stroke-width="3"/>

      <rect x="936" y="124" width="232" height="14" rx="7" fill="#161C26"/>
      <rect x="936" y="124" width="144" height="14" rx="7" fill="#FFB000"/>
      <circle cx="1080" cy="131" r="10" fill="#07090C" stroke="#FFB000" stroke-width="3"/>

      <rect x="936" y="172" width="232" height="14" rx="7" fill="#161C26"/>
      <rect x="936" y="172" width="204" height="14" rx="7" fill="#3FD66B"/>
      <circle cx="1140" cy="179" r="10" fill="#07090C" stroke="#3FD66B" stroke-width="3"/>
    </g>"""

def motif_eva():
    bars = [
        ("#0D0620", "#39FF14", "#7B4DFF"),
        ("#150409", "#FFE100", "#FF453A"),
        ("#0A0604", "#FFB000", "#FF6B00"),
        ("#020A1F", "#3AD9FF", "#FF3B30"),
        ("#000000", "#39FF14", "#E4DCF5"),
    ]
    parts = []
    for idx, (bg, acc1, acc2) in enumerate(bars):
        bx = 858 + idx * 68
        parts.append(f'<rect x="{bx}" y="52" width="56" height="160" rx="8" fill="{bg}" stroke="#2A313C" stroke-width="2"/>')
        parts.append(f'<rect x="{bx+10}" y="68" width="36" height="10" rx="3" fill="{acc1}"/>')
        parts.append(f'<rect x="{bx+10}" y="90" width="26" height="6" rx="2" fill="{acc2}" fill-opacity="0.85"/>')
        parts.append(f'<rect x="{bx+10}" y="106" width="32" height="6" rx="2" fill="{acc1}" fill-opacity="0.45"/>')
        parts.append(f'<rect x="{bx+10}" y="122" width="20" height="6" rx="2" fill="{acc2}" fill-opacity="0.5"/>')
        parts.append(f'<circle cx="{bx+28}" cy="186" r="8" fill="{acc1}"/>')
    return "\n    ".join(parts)

def motif_scale():
    a = text_to_path("A", "mono_bold", 20, 902, 108, "#4CC9F0")
    b = text_to_path("B", "mono_bold", 20, 902, 180, "#A8B3BF")
    w = text_to_path("WIN", "mono_bold", 14, 1142, 138, "#3FD66B")
    return f"""
    <g fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="866" y="64" width="90" height="58" rx="8" fill="#0B0F17" stroke="#4CC9F0"/>
      <rect x="866" y="142" width="90" height="58" rx="8" fill="#0B0F17" stroke="#5C6672"/>
      <path d="M956 93 H1020 V132 H1096" stroke="#4CC9F0"/>
      <path d="M956 171 H1020 V132" stroke="#5C6672"/>
      <rect x="1096" y="96" width="108" height="72" rx="10" fill="#0B0F17" stroke="#3FD66B"/>
    </g>
    {a}{b}{w}"""

def motif_pixels():
    rand = mulberry32(211)
    pal = ["#B388FF", "#39FF14", "#FF6A00", "#00E5FF", "#FF6B9A"]
    dots = []
    for y in range(60, 208, 16):
        for x in range(864, 1192, 16):
            if rand() > 0.54:
                continue
            col = pal[int(rand() * len(pal))]
            op = round(0.4 + rand() * 0.6, 2)
            r = round(3.0 + rand() * 2.2, 1)
            dots.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{col}" fill-opacity="{op}"/>')
    seed_lbl = text_to_path("SEED 211", "mono_bold", 12, 1114, 206, "#E6EDF3")
    return f"""
    <rect x="850" y="48" width="348" height="168" rx="12" fill="#05060A" stroke="#2A313C" stroke-width="2"/>
    {"".join(dots)}
    <rect x="1102" y="188" width="84" height="24" rx="5" fill="#07090C" fill-opacity="0.9" stroke="#2A313C"/>
    {seed_lbl}"""

def motif_micmute():
    fn = text_to_path("F9", "mono_bold", 16, 978, 184, "#8B96A3")
    return f"""
    <g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <rect x="946" y="54" width="156" height="156" rx="22" fill="#0B0F17" stroke="#A8B3BF"/>
      <rect x="962" y="70" width="124" height="124" rx="14" stroke="#2A313C" stroke-width="1.8"/>
      <circle cx="1062" cy="92" r="8" fill="#FF9F1A" stroke="none"/>
      <circle cx="1062" cy="92" r="15" stroke="#FF9F1A" stroke-opacity="0.35" stroke-width="2"/>
      <rect x="1014" y="96" width="20" height="34" rx="10" stroke="#E6EDF3"/>
      <path d="M1002 120 A22 22 0 0 0 1046 120" stroke="#E6EDF3"/>
      <line x1="1024" y1="142" x2="1024" y2="156" stroke="#E6EDF3"/>
      <line x1="1012" y1="156" x2="1036" y2="156" stroke="#E6EDF3"/>
      <line x1="998" y1="98" x2="1050" y2="150" stroke="#FF9F1A" stroke-width="3.5"/>
    </g>
    {fn}"""

def motif_fan():
    blades = []
    cx, cy = 964, 132
    for i in range(6):
        ang = math.radians(i * 60)
        x2 = cx + math.cos(ang) * 44
        y2 = cy + math.sin(ang) * 44
        c1x = cx + math.cos(ang + 0.45) * 32
        c1y = cy + math.sin(ang + 0.45) * 32
        blades.append(f'<path d="M{cx} {cy} Q{c1x:.1f} {c1y:.1f} {x2:.1f} {y2:.1f}" stroke="#7FE7FF" stroke-width="6" stroke-linecap="round"/>')
    pwm = text_to_path("PWM 100%", "mono_bold", 14, 1082, 92, "#7FE7FF")
    return f"""
    <g fill="none">
      <circle cx="{cx}" cy="{cy}" r="56" fill="#0B0F17" stroke="#A8B3BF" stroke-width="3"/>
      {"".join(blades)}
      <circle cx="{cx}" cy="{cy}" r="11" fill="#07090C" stroke="#E6EDF3" stroke-width="2.5"/>
      <path d="M1058 158 H1082 V114 H1116 V158 H1142 V114 H1176 V158 H1198" stroke="#4CC9F0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    {pwm}"""

def motif_profile():
    # 4x2 rack of the 8 modules with category LEDs
    leds = [
        ("SYS-01", "#4CC9F0"), ("SYS-02", "#4CC9F0"), ("SYS-03", "#4CC9F0"), ("SYS-04", "#4CC9F0"),
        ("SIG-01", "#FFB000"), ("SIG-02", "#FFB000"), ("PIX-01", "#FF6B9A"), ("PIX-02", "#FF6B9A"),
    ]
    cells = []
    for i, (code, col) in enumerate(leds):
        row = i // 4
        col_i = i % 4
        x = 852 + col_i * 88
        y = 66 + row * 72
        lbl = text_to_path(code, "mono_bold", 12, x + 12, y + 40, "#A8B3BF")
        cells.append(f"""
        <rect x="{x}" y="{y}" width="78" height="58" rx="8" fill="#0B0F17" stroke="#2A313C" stroke-width="1.8"/>
        <circle cx="{x+18}" cy="{y+18}" r="5" fill="{col}"/>
        <rect x="{x+32}" y="{y+15}" width="34" height="6" rx="3" fill="{col}" fill-opacity="0.25"/>
        {lbl}""")
    return "".join(cells)

MODULES = [
    {
        "slug": "profile",
        "code": "RE-00",
        "cat_color": "#4CC9F0",
        "title": "RavenEibu",
        "tagline": "Small tools that talk straight to hardware.",
        "readouts": [("BASE", "San Luis, AR"), ("MODULES", "8 open source"), ("WEB", "raveneibu.github.io")],
        "motif": motif_profile,
        "alt": "RavenEibu: small open-source tools for Linux, Android and hardware"
    },
    {
        "slug": "tabpad",
        "code": "SYS-01",
        "cat_color": "#4CC9F0",
        "title": "TabPad",
        "tagline": "Your Android tablet, a native Linux trackpad.",
        "readouts": [("LINK", "Wi-Fi UDP · USB · BT"), ("TOUCH", "10-finger MT-B"), ("LIC", "MIT")],
        "motif": motif_tabpad,
        "alt": "TabPad: turn an Android tablet into a native Linux multitouch trackpad"
    },
    {
        "slug": "choco-editor",
        "code": "SIG-01",
        "cat_color": "#FFB000",
        "title": "Choco Editor",
        "tagline": "Edit your M-VAVE Chocolate in the browser.",
        "readouts": [("BUS", "Web MIDI SysEx"), ("WRITE", "Double-read verified"), ("LIC", "GPL-3.0")],
        "motif": motif_choco,
        "alt": "Choco Editor: unofficial Web MIDI browser editor for the M-VAVE Chocolate footswitch"
    },
    {
        "slug": "sony-inzone-buds-linux",
        "code": "SIG-02",
        "cat_color": "#FFB000",
        "title": "INZONE Buds",
        "tagline": "Game, Chat and Mic on Linux.",
        "readouts": [("USB", "054c:0ec2 PC mode"), ("STACK", "PipeWire · GTK4"), ("LIC", "MIT")],
        "motif": motif_inzone,
        "alt": "Sony INZONE Buds for Linux: PipeWire integration and GTK4 Game/Chat mixer"
    },
    {
        "slug": "eva-noctis",
        "code": "PIX-01",
        "cat_color": "#FF6B9A",
        "title": "EVA Noctis",
        "tagline": "28 themes for editors and terminals.",
        "readouts": [("THEMES", "28 palettes"), ("OLED", "5 pure black"), ("BASE", "Noctis")],
        "motif": motif_eva,
        "alt": "EVA Noctis: 28 Evangelion-inspired color themes including 5 pure-black OLED variants"
    },
    {
        "slug": "gnome-scale-duel",
        "code": "SYS-02",
        "cat_color": "#4CC9F0",
        "title": "gnome-scale-duel",
        "tagline": "Find your display scale, blind.",
        "readouts": [("API", "Mutter DisplayConfig"), ("UI", "GTK4 · libadwaita"), ("LIC", "MIT")],
        "motif": motif_scale,
        "alt": "gnome-scale-duel: blind tournament app to compare GNOME Wayland display scales"
    },
    {
        "slug": "pixels-wallpaper-generator",
        "code": "PIX-02",
        "cat_color": "#FF6B9A",
        "title": "Pixels",
        "tagline": "Seeded pixel wallpapers, up to 8K.",
        "readouts": [("OUT", "4320p · Multi-aspect"), ("SEED", "Deterministic"), ("LANG", "Python")],
        "motif": motif_pixels,
        "alt": "Pixels Wallpaper Generator: seeded deterministic 8K pixel art wallpapers"
    },
    {
        "slug": "asus-microphone-mute-light-driver",
        "code": "SYS-03",
        "cat_color": "#4CC9F0",
        "title": "ASUS Mic-Mute LED",
        "tagline": "Your mute key, telling the truth.",
        "readouts": [("AUDIO", "PipeWire · Pulse · ALSA"), ("RUN", "Unprivileged"), ("LIC", "GPL-3.0")],
        "motif": motif_micmute,
        "alt": "ASUS Mic-Mute LED Driver: sync keyboard mute LED with Linux audio capture state"
    },
    {
        "slug": "asus-fan-control-driver",
        "code": "SYS-04",
        "cat_color": "#4CC9F0",
        "title": "ASUS Max Fan",
        "tagline": "Max fan, without running as root.",
        "readouts": [("IF", "asus-nb-wmi · hwmon"), ("PERM", "Safe udev group"), ("LIC", "GPL-3.0")],
        "motif": motif_fan,
        "alt": "ASUS Fan Control Driver: unprivileged max-fan PWM toggle for ASUS laptops on Linux"
    },
]

def build_banner(mod: dict) -> str:
    title = mod["title"]
    title_size = 76 if len(title) <= 13 else 58
    code_path = text_to_path(mod["code"], "mono_bold", 20, 82, 62, mod["cat_color"], tracking=1.6)
    cw = measure_text(mod["code"], "mono_bold", 20, tracking=1.6)
    owner_path = text_to_path("  /  RAVENEIBU", "mono_reg", 20, 82 + cw, 62, "#8B96A3", tracking=1.4)
    title_path = text_to_path(title, "sans_bold", title_size, 56, 152, "#E6EDF3", tracking=-1.5)
    tag_path = text_to_path(mod["tagline"], "sans_reg", 25, 56, 202, "#A8B3BF", tracking=-0.2)

    r_xs = [56, 480, 910]
    readout_svg = "\n  ".join(
        readout_pair(lbl, val, r_xs[i], 282, 18.0)
        for i, (lbl, val) in enumerate(mod["readouts"])
    )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="320" viewBox="0 0 1280 320" role="img" aria-label="{mod["alt"]}">
  <defs>
    <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
      <circle cx="8" cy="8" r="1.4" fill="#232933"/>
    </pattern>
  </defs>
  <rect x="1" y="1" width="1278" height="318" rx="16" fill="#07090C" stroke="#2A313C" stroke-width="2"/>
  <rect x="810" y="34" width="436" height="196" rx="8" fill="url(#dots)"/>
  <path d="M24 40V24H40M1240 24H1256V40M1256 280V296H1240M40 296H24V280" fill="none" stroke="#5C6672" stroke-width="2"/>
  <circle cx="62" cy="55" r="6" fill="{mod["cat_color"]}"/>
  {code_path}
  {owner_path}
  {title_path}
  {tag_path}
  {mod["motif"]()}
  <path d="M56 244H1224" stroke="#2A313C" stroke-width="2"/>
  {readout_svg}
</svg>
"""

def build_og_svg() -> str:
    """1280x640 OpenGraph card for https://raveneibu.github.io/"""
    # Seeded dot matrix backdrop on right half
    rand = mulberry32(211)
    pal = ["#4CC9F0", "#FFB000", "#FF6B9A"]
    dots = []
    for y in range(72, 480, 22):
        for x in range(760, 1216, 22):
            if rand() > 0.48:
                continue
            col = pal[int(rand() * 3)]
            op = round(0.28 + rand() * 0.65, 2)
            r = round(3.0 + rand() * 2.2, 1)
            dots.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{col}" fill-opacity="{op}"/>')

    header = text_to_path("RE-00  /  THE BENCH", "mono_bold", 22, 92, 92, "#4CC9F0", tracking=2.0)
    t1 = text_to_path("Hardware,", "sans_bold", 84, 64, 240, "#E6EDF3", tracking=-2.2)
    t2 = text_to_path("talking to Linux.", "sans_bold", 84, 64, 332, "#E6EDF3", tracking=-2.2)
    sub = text_to_path("TabPad · Choco Editor · INZONE Buds · EVA Noctis & more", "sans_reg", 26, 64, 404, "#A8B3BF", tracking=-0.2)
    r1 = readout_pair("AUTHOR", "Agustin Arce Martinez (@RavenEibu)", 64, 560, 20)
    r2 = readout_pair("URL", "raveneibu.github.io", 820, 560, 20)

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640" viewBox="0 0 1280 640" role="img" aria-label="RavenEibu open-source portfolio">
  <rect width="1280" height="640" fill="#000000"/>
  <rect x="20" y="20" width="1240" height="600" rx="20" fill="#07090C" stroke="#2A313C" stroke-width="2"/>
  <path d="M44 64V44H64M1216 44H1236V64M1236 576V596H1216M64 596H44V576" fill="none" stroke="#5C6672" stroke-width="2.5"/>
  <circle cx="72" cy="84" r="7" fill="#4CC9F0"/>
  <circle cx="1184" cy="84" r="6" fill="#4CC9F0"/>
  <circle cx="1202" cy="84" r="6" fill="#FFB000"/>
  <circle cx="1220" cy="84" r="6" fill="#FF6B9A"/>
  {"".join(dots)}
  {header}
  {t1}
  {t2}
  {sub}
  <path d="M64 508H1216" stroke="#2A313C" stroke-width="2"/>
  {r1}
  {r2}
</svg>
"""

def build_favicon() -> str:
    return """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#07090C"/>
  <rect x="1.5" y="1.5" width="61" height="61" rx="12.5" fill="none" stroke="#2A313C" stroke-width="2"/>
  <g fill="#2A313C">
    <circle cx="32" cy="18" r="5.5"/>
    <circle cx="18" cy="32" r="5.5"/>
    <circle cx="46" cy="32" r="5.5"/>
    <circle cx="18" cy="46" r="5.5"/>
    <circle cx="32" cy="46" r="5.5"/>
    <circle cx="46" cy="46" r="5.5"/>
  </g>
  <circle cx="18" cy="18" r="5.5" fill="#4CC9F0"/>
  <circle cx="32" cy="32" r="5.5" fill="#FFB000"/>
  <circle cx="46" cy="18" r="5.5" fill="#FF6B9A"/>
</svg>
"""

def verify_svg_clean(path: pathlib.Path):
    tree = ET.parse(path)
    root = tree.getroot()
    for el in root.iter():
        tag = el.tag.split("}")[-1]
        assert tag not in ("text", "tspan", "script", "foreignObject", "image", "style"), f"Forbidden tag {tag} in {path}"
    size = path.stat().st_size
    assert size < 120_000, f"SVG too large ({size} bytes): {path}"

def main():
    for mod in MODULES:
        d = OUT / mod["slug"]
        d.mkdir(parents=True, exist_ok=True)
        svg_path = d / "banner.svg"
        svg_path.write_text(build_banner(mod), encoding="utf-8")
        verify_svg_clean(svg_path)
        slug = mod["slug"]; print(f"OK banner: {slug:34s} {svg_path.stat().st_size:6d} B")

    og_svg = OUT / "og-source.svg"
    og_svg.write_text(build_og_svg(), encoding="utf-8")
    verify_svg_clean(og_svg)
    og_png = ROOT / "assets" / "og-v1.png"
    subprocess.run(["rsvg-convert", "-w", "1280", "-h", "640", str(og_svg), "-o", str(og_png)], check=True)
    print(f"OK og-v1.png: {og_png.stat().st_size} B")

    fav = ROOT / "assets" / "favicon.svg"
    fav.write_text(build_favicon(), encoding="utf-8")
    verify_svg_clean(fav)
    print(f"OK favicon.svg: {fav.stat().st_size} B")

    # Render visual verification previews for profile & tabpad
    for slug in ("profile", "tabpad", "choco-editor"):
        subprocess.run(["rsvg-convert", "-w", "1280", "-h", "320", str(OUT / slug / "banner.svg"), "-o", str(OUT / slug / "preview.png")], check=True)

if __name__ == "__main__":
    main()
