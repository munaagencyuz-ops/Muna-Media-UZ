#!/usr/bin/env python3
"""Build original, text-free editorial SVGs and the localized city-service manifest.

No network, external art, platform logos, generated photos or provider API is used.
Run normally to build; add --evidence-dir PATH to render every SVG in local Chrome
and write private PNG masters, contact sheets and an auditable QA ledger there.
"""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import re
import xml.etree.ElementTree as ET
from html import escape

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/city-services'
W, H = 1200, 750
BLUE, INK, PALE, WHITE, GRAY = '#295AE9', '#171C2D', '#E8EEFF', '#FFFFFF', '#A7B0C4'


def el(tag, **attrs):
    return '<' + tag + ' ' + ' '.join(f'{k.replace("_", "-")}="{escape(str(v), quote=True)}"' for k, v in attrs.items()) + '/>'


def rect(x, y, w, h, fill=WHITE, rx: float = 0, stroke='none', sw=3, **kw):
    return el('rect', x=x, y=y, width=w, height=h, rx=rx, fill=fill, stroke=stroke, stroke_width=sw, **kw)


def circle(x, y, r, fill=BLUE, stroke='none', sw=3, **kw):
    return el('circle', cx=x, cy=y, r=r, fill=fill, stroke=stroke, stroke_width=sw, **kw)


def ellipse(x, y, rx, ry, fill=PALE, **kw):
    return el('ellipse', cx=x, cy=y, rx=rx, ry=ry, fill=fill, **kw)


def path(d, fill='none', stroke=INK, sw=4, **kw):
    return el('path', d=d, fill=fill, stroke=stroke, stroke_width=sw, stroke_linecap='round', stroke_linejoin='round', **kw)


def line(x1, y1, x2, y2, stroke=INK, sw=4, **kw):
    return el('line', x1=x1, y1=y1, x2=x2, y2=y2, stroke=stroke, stroke_width=sw, stroke_linecap='round', **kw)


def poly(points, fill=BLUE, stroke='none', sw=3, **kw):
    return el('polygon', points=points, fill=fill, stroke=stroke, stroke_width=sw, stroke_linejoin='round', **kw)


def group(body, transform='', **kw):
    attrs = ''.join(f' {k.replace("_", "-")}="{escape(str(v), quote=True)}"' for k, v in kw.items())
    return f'<g transform="{transform}"{attrs}>' + body + '</g>'


def arrow(d, stroke=BLUE, sw=5, dashed=False):
    return path(d, stroke=stroke, sw=sw, marker_end='url(#arrow)', **({'stroke_dasharray': '9 13'} if dashed else {}))


def bars(x, y, widths, color=GRAY, gap=18, height=5):
    return ''.join(rect(x, y + i * gap, w, height, color, height / 2) for i, w in enumerate(widths))


def play(x, y, size=30, fill=WHITE):
    return poly(f'{x},{y} {x},{y+size} {x+size*.8},{y+size*.5}', fill)


def check(x, y, size=22, color=BLUE):
    return path(f'M{x} {y+size*.5}l{size*.35} {size*.35} {size*.65} {-size*.8}', stroke=color, sw=5)


def bottle(x, y, s: float = 1, fill=BLUE):
    body = rect(17, 0, 46, 22, INK, 5) + rect(12, 18, 56, 22, fill, 9)
    body += path('M12 37Q0 46 0 64V148Q0 160 12 160H68Q80 160 80 148V64Q80 46 68 37Z', fill, 'none')
    body += rect(12, 76, 56, 49, WHITE, 5) + circle(40, 101, 12, PALE) + line(20, 142, 60, 142, '#FFFFFF', 2, opacity='.35')
    return group(body, f'translate({x} {y}) scale({s})')


def box(x, y, s: float = 1):
    return group(poly('0,23 49,0 98,23 49,48', '#C8D7FF') + poly('0,23 49,48 49,115 0,90', BLUE) + poly('49,48 98,23 98,90 49,115', '#173BA9') + path('M24 12L74 36V69', stroke=WHITE, sw=8), f'translate({x} {y}) scale({s})')


def person(x, y, s: float = 1, shirt=BLUE, presenting=False):
    b = ellipse(0, 272, 68, 14, '#D7DEED')
    b += path('M-38 154L-30 253H-10L0 174 17 253H38L32 154Z', INK, 'none')
    b += path('M-32 249L-46 272H-7V250M17 250V272H58L36 250', INK, 'none')
    b += path('M-43 68Q-7 43 36 65L50 157Q4 175-49 155Z', shirt, 'none')
    b += circle(0, 28, 31, '#DCE2ED') + path('M-31 25Q-40-12-6-14Q28-18 32 13L15 6Q3 26-31 25', INK, 'none')
    b += path('M-40 82L-70 142-40 173', stroke=shirt, sw=22)
    b += circle(-37, 176, 11, '#DCE2ED')
    if presenting:
        b += path('M31 80L67 111 115 72', stroke=shirt, sw=23) + circle(117, 70, 12, '#DCE2ED')
    else:
        b += path('M32 82L59 145 26 171', stroke=shirt, sw=22) + circle(24, 173, 11, '#DCE2ED')
    b += path('M-21 86L-15 140', stroke=WHITE, sw=2, opacity='.45')
    return group(b, f'translate({x} {y}) scale({s})')


def avatar(x, y, r=24, color=BLUE):
    return circle(x, y, r, PALE) + circle(x, y-r*.22, r*.33, color) + path(f'M{x-r*.59} {y+r*.6}Q{x-r*.5} {y} {x} {y}Q{x+r*.5} {y} {x+r*.59} {y+r*.6}Z', color, 'none')


def pin(x, y, s: float = 1, color=BLUE):
    return group(path('M0 0C-44-48-42-70-23-82C-9-94 9-94 23-82C42-70 44-48 0 0Z', color, 'none') + circle(0, -59, 12, WHITE), f'translate({x} {y}) scale({s})')


def camera(x, y, s: float = 1):
    b = rect(0, 20, 145, 94, INK, 15) + rect(17, 0, 54, 32, INK, 6)
    b += circle(81, 67, 46, '#424D65') + circle(81, 67, 32, '#10182C', '#8799C2', 4) + circle(81, 67, 17, BLUE) + circle(71, 56, 6, '#C8D7FF')
    b += rect(14, 38, 23, 9, '#C8D7FF', 3) + circle(130, 34, 4, BLUE)
    return group(b, f'translate({x} {y}) scale({s})')


def side_camera(x, y, s: float = 1):
    # Side elevation: lens points right, towards the product, not the reader.
    b = rect(0, 23, 111, 87, INK, 13) + rect(19, 5, 47, 27, INK, 5)
    b += rect(96, 38, 43, 60, '#46536F', 5) + rect(132, 31, 18, 74, INK, 4)
    b += line(144, 43, 144, 93, '#96AFEA', 3) + rect(14, 40, 56, 43, '#D5E1FC', 5) + circle(82, 38, 4, BLUE)
    return group(b, f'translate({x} {y}) scale({s})')


def rear_camera(x, y, s: float = 1):
    # Rear display faces the reader; lens faces the billboard behind it.
    b = rect(0, 20, 159, 105, INK, 14) + rect(35, 0, 70, 28, INK, 6)
    b += rect(14, 36, 107, 73, '#AFBFE0', 5) + rect(20, 42, 95, 61, WHITE, 2)
    b += poly('20,103 55,55 89,103', BLUE) + circle(87, 56, 11, '#DCE6FC') + bottle(88, 68, .17)
    b += circle(140, 55, 7, '#8A9CBD') + circle(140, 84, 10, '#4E5D7A') + circle(140, 108, 4, BLUE)
    return group(b, f'translate({x} {y}) scale({s})')


def paper(x, y, w, h, angle=0):
    b = rect(8, 12, w, h, '#CBD5ED', 8, opacity='.5') + rect(0, 0, w, h, WHITE, 8, '#C4CFE7', 2)
    return group(b, f'translate({x} {y}) rotate({angle})')


def clock(x, y, r=38):
    return circle(x, y, r, WHITE, INK, 4) + path(f'M{x} {y-r*.55}V{y}L{x+r*.36} {y+r*.2}', stroke=BLUE, sw=5) + circle(x, y, 4, BLUE)


def scene(body, bg='#F4F6FC'):
    defs = '<defs><linearGradient id="surface" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FDFEFF"/><stop offset="1" stop-color="#DFE8FF"/></linearGradient><linearGradient id="screen" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#315FE8"/><stop offset="1" stop-color="#12317F"/></linearGradient><filter id="shadow" x="-30%" y="-30%" width="170%" height="180%"><feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#13295B" flood-opacity=".12"/></filter><marker id="arrow" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M2 2L10 6 2 10" fill="none" stroke="#295AE9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker><pattern id="pixels" width="18" height="18" patternUnits="userSpaceOnUse"><rect x="3" y="3" width="10" height="10" rx="2" fill="#FFFFFF" opacity=".14"/></pattern></defs>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" fill="none">' + defs + rect(0, 0, W, H, bg) + body + '</svg>'


def creator_integration():
    b = poly('0,540 1200,365 1200,750 0,750', '#E1E9FB')

    b += path('M465 544V292A218 218 0 0 1 901 292V544Z', WHITE, 'none')
    b += ellipse(730, 595, 318, 44, '#CDD9F4')
    b += path('M130 135L224 85 249 248 162 284Z', INK, 'none') + path('M183 258L185 583M185 436L117 615M185 436L254 600', stroke=INK, sw=7)
    b += poly('234,119 269,125 474,200 469,487 249,237', '#D2DFFF', opacity='.55')
    b += person(720, 215, 1.27, presenting=True) + bottle(855, 240, .72)
    b += rect(903, 408, 157, 151, WHITE, 2) + poly('903,408 956,379 1107,379 1060,408', '#EEF2FC') + poly('1060,408 1107,379 1107,524 1060,559', '#C8D5F1') + bottle(945, 277, .84)
    b += path('M355 371L301 650M355 371L420 650M355 371V646', stroke=INK, sw=9)
    phone = rect(299, 127, 133, 252, INK, 22) + rect(309, 140, 113, 222, WHITE, 15)
    phone += rect(319, 151, 93, 201, '#E1E9FB', 8) + avatar(365, 214, 27) + rect(340, 243, 51, 70, BLUE, 12) + rect(355, 145, 23, 5, INK, 3)
    phone += path('M323 171V160H335M397 160H408V171M323 330V341H335M397 341H408V330', stroke=WHITE, sw=3)
    b += group(phone, 'rotate(-4 365 253)')
    b += group(rect(0, 0, 271, 99, INK, 10) + ''.join(rect(12+i*87, 12, 73, 75, PALE, 4) + bottle(32+i*87, 27, .32) for i in range(3)), 'translate(718 601) rotate(-5)')
    return scene(b)


def production_distribution():
    b = poly('0,0 540,0 394,750 0,750', '#E4ECFF') + ellipse(260, 580, 246, 54, '#C9D6F2')
    b += path('M110 386L80 605M110 386L175 599', stroke=INK, sw=7) + side_camera(43, 278, 1.03)
    b += ellipse(302, 449, 111, 37, WHITE) + rect(191, 449, 222, 97, WHITE) + ellipse(302, 546, 111, 37, '#CFD9F1') + bottle(269, 298, .87)
    b += path('M225 196H375V226H225Z', INK, 'none') + path('M303 197V100H162', stroke=INK, sw=5) + poly('240,226 360,226 400,433 204,433', WHITE, opacity='.5')
    b += arrow('M437 367H516')
    b += group(rect(0, 0, 224, 304, WHITE, 14, '#BBC9E8', 2) + rect(17, 17, 190, 242, 'url(#screen)', 9) + bottle(80, 58, .8) + circle(178, 228, 17, WHITE) + play(173, 219, 18, BLUE) + bars(20, 278, [107], '#CAD5EA', height=7), 'translate(535 195) rotate(-3 112 152)', filter='url(#shadow)')
    b += path('M784 347H837V176H884M837 347H884M837 347V549H884', stroke=BLUE, sw=5)
    for x, y, w, h in [(892, 96, 210, 139), (892, 282, 134, 207), (892, 534, 242, 123)]:
        b += rect(x, y, w, h, WHITE, 10, '#BBC9E8', 2) + rect(x+10, y+10, w-20, h-20, '#E3EBFF', 5)
        b += bottle(x+w*.43, y+h*.23, min(w/220,h/190)*.5)
    return scene(b)


def format_choices():
    b = poly('0,600 1200,445 1200,750 0,750', '#DFE8FC') + circle(605, 180, 273, '#EDF2FD')
    b += group(rect(0, 0, 273, 513, INK, 30) + rect(14, 15, 245, 483, WHITE, 20) + rect(26, 45, 221, 410, '#D9E4FD', 12) + rect(97, 24, 80, 8, INK, 4) + person(117, 132, .95, presenting=True) + bottle(216, 174, .32) + circle(137, 406, 24, WHITE) + play(130, 394, 24, BLUE), 'translate(116 86) rotate(-5 136 256)', filter='url(#shadow)')
    b += group(rect(0, 0, 648, 383, INK, 16) + rect(13, 13, 622, 329, '#DDE7FC', 5) + path('M20 280Q158 99 309 179T624 137V328H13Z', '#CDDDFB', 'none') + person(289, 63, .98, presenting=True) + bottle(391, 121, .46) + circle(567, 289, 28, WHITE) + play(559, 276, 26, BLUE) + rect(29, 359, 380, 5, '#8BA7F6', 3) + circle(409, 361, 8, WHITE), 'translate(466 186) rotate(3 324 191)', filter='url(#shadow)')
    b += rect(168, 657, 895, 22, WHITE, 11)
    for i in range(12):
        b += line(194+i*74, 653, 194+i*74, 684, BLUE if i in [0,4,8] else '#A7B9E3', 3)
    b += path('M472 634V698', stroke=BLUE, sw=5) + poly('461,625 483,625 472,640', BLUE)
    return scene(b)


def audience_screening():
    b = poly('0,0 496,0 234,750 0,750', '#E4ECFD') + ellipse(667, 635, 363, 43, '#DAE3F7')
    for row in range(3):
        for col in range(4):
            x, y = 105+col*213+row*20, 104+row*154
            b += group(rect(0, 0, 176, 119, WHITE, 14, '#D6DFF0', 2) + avatar(44, 46, 24, BLUE if (row+col)%3 else '#8793AA') + bars(81, 30, [69, 53], '#C1CCE1', 14, 6) + bars(25, 87, [125], '#DFE6F5', 14, 5), f'translate({x} {y}) rotate(-5)')
    b += circle(721, 333, 171, WHITE, INK, 14) + circle(721, 333, 153, '#E9EFFF', BLUE, 3)
    b += path('M839 456L1000 626', stroke=INK, sw=49) + path('M852 468L988 610', stroke='#3F4A64', sw=18)
    b += avatar(674, 317, 39) + avatar(757, 294, 31) + avatar(757, 378, 33)
    b += pin(660, 419, .48) + check(790, 338, 33)
    b += circle(1021, 183, 66, BLUE) + path('M1021 148V217M987 183H1055M996 159Q1021 181 1047 159M996 207Q1021 183 1047 207M1021 148Q988 181 1021 217Q1053 181 1021 148Z', stroke=WHITE, sw=3)
    b += path('M962 214L894 254', stroke=BLUE, sw=3, stroke_dasharray='7 10')
    return scene(b)


def rights_approval():
    b = poly('0,527 1200,422 1200,750 0,750', '#DEE7FA')
    sheet = paper(0, 0, 421, 496) + rect(35, 35, 351, 185, '#E4ECFD', 5) + bottle(164, 55, .84)
    sheet += bars(36, 250, [295, 344, 250], '#B6C3DE', 27, 7) + line(36, 388, 206, 388, '#CCD6EB', 2) + path('M52 379Q87 326 95 377Q105 402 137 355Q116 400 174 376', stroke=BLUE, sw=4) + circle(334, 402, 40, PALE, BLUE, 2) + check(316, 389, 37)
    b += group(sheet, 'translate(195 99) rotate(-7 210 248)', filter='url(#shadow)')
    b += group(rect(0, 0, 227, 169, BLUE, 20) + path('M48 0V-45Q48-111 112-111Q179-111 179-45V0', stroke=INK, sw=18) + circle(113, 67, 18, WHITE) + rect(106, 68, 14, 37, WHITE, 5), 'translate(772 289) rotate(8 113 84)', filter='url(#shadow)')
    b += path('M644 290H733', stroke=BLUE, sw=5, stroke_dasharray='9 10')
    b += group(circle(0, 0, 41, 'none', INK, 14) + path('M36 0H155V25H133V0M107 0V30', stroke=INK, sw=14), 'translate(723 573) rotate(-20)')
    b += group(rect(0, 0, 238, 100, WHITE, 10, '#C6D1E8', 2) + rect(14, 14, 71, 72, '#E2EAFC', 5) + play(42, 34, 28, BLUE) + bars(102, 22, [106, 80], '#BFCAE1', 22, 6) + check(178, 66, 23), 'translate(835 90) rotate(8)')
    b += group(rect(0, 0, 18, 184, INK, 4) + poly('0,184 18,184 9,211', '#C3CDE1') + poly('6,203 12,203 9,211', INK), 'translate(165 418) rotate(32)')
    return scene(b)


def telegram_routes():
    b = poly('0,0 597,0 489,750 0,750', '#E3EBFD') + path('M605 63L511 687', stroke='#C6D4F0', sw=2)
    left = paper(0, 0, 367, 420) + bars(29, 42, [238, 299, 265, 287], '#B6C3DC', 24, 6)
    left += rect(22, 161, 323, 116, BLUE, 10) + circle(55, 196, 13, WHITE) + bars(80, 187, [228, 178], WHITE, 19, 6) + rect(80, 235, 106, 7, '#C7D6FF', 3)
    left += bars(29, 312, [289, 256, 297], '#B6C3DC', 24, 6)
    b += group(left, 'translate(119 146) rotate(-6 183 210)', filter='url(#shadow)')
    right = paper(0, 0, 391, 470) + avatar(42, 45, 20) + bars(77, 32, [178, 101], '#C0CCE2', 19, 6)
    right += rect(22, 92, 347, 215, 'url(#screen)', 8) + bottle(161, 122, .98) + bars(27, 337, [327, 297, 316], '#ACBAD7', 24, 6) + rect(27, 422, 178, 12, BLUE, 6)
    b += group(right, 'translate(693 128) rotate(5 195 235)', filter='url(#shadow)')
    b += path('M486 631H332V583M735 649H904V624', stroke=BLUE, sw=4)
    b += circle(564, 622, 51, BLUE) + path('M545 600L568 622 545 644M569 600L592 622 569 644', stroke=WHITE, sw=4)
    return scene(b)


def geography_verification():
    b = ellipse(586, 621, 476, 55, '#D9E3FA')
    tiles = poly('0,66 263,0 520,68 792,0 1000,84 1000,430 758,348 497,431 255,354 0,430', WHITE, '#C0CDE6', 2)
    tiles += path('M263 0L255 354M520 68L497 431M792 0L758 348', stroke='#C4D2ED', sw=3)
    tiles += path('M0 253L255 187 509 257 776 175 1000 250', stroke='#DCE6F9', sw=31)
    tiles += path('M80 44L199 374M388 31L344 376M619 45L694 376M917 52L865 384', stroke='#E4EBF8', sw=12)
    for x, y in [(125,164),(354,273),(625,127),(851,273)]:
        tiles += pin(x,y,.65)
    b += group(tiles, 'translate(101 131) rotate(-5 500 215)', filter='url(#shadow)')
    b += group(rect(0, 0, 235, 152, WHITE, 12, '#C8D4EA', 2) + avatar(45, 47, 25) + bars(87, 28, [120, 95], '#B8C5DD', 21, 6) + path('M24 112H212', stroke='#D8E2F3', sw=3) + pin(47, 133, .32) + check(175, 98, 27), 'translate(827 491) rotate(4)')
    b += circle(550, 365, 146, '#F0F5FF', INK, 12) + circle(550, 365, 130, WHITE, BLUE, 3)
    b += path('M651 471L779 618', stroke=INK, sw=40) + path('M662 483L769 605', stroke='#46516A', sw=14)
    b += path('M434 388L534 342 656 381M519 245L539 484', stroke='#D8E4FC', sw=22)
    b += pin(554, 381, .85) + avatar(487, 414, 23) + avatar(606, 415, 23)
    return scene(b)


def creative_landing():
    b = poly('0,583 1200,450 1200,750 0,750', '#E1E9FC')
    tile = rect(0, 0, 314, 354, WHITE, 12, '#C5D1EA', 2) + rect(17, 17, 280, 228, 'url(#screen)', 8) + bottle(118, 42, 1.08) + bars(24, 273, [245, 200], '#B7C5E1', 22, 7) + rect(24, 325, 135, 9, BLUE, 4)
    b += group(tile, 'translate(83 165) rotate(-8 157 177)', filter='url(#shadow)')
    b += arrow('M424 350C490 350 492 256 577 256')
    b += path('M474 358L493 404 507 386 531 387Z', INK, WHITE, 3)
    landing = rect(0,0,498,507,WHITE,13,'#B7C6E4',2) + rect(0,0,498,40,INK,12) + rect(0,23,498,17,INK)
    landing += circle(22,20,4,'#A7B4D1') + circle(39,20,4,'#A7B4D1') + circle(56,20,4,'#A7B4D1')
    landing += rect(25,67,448,229,'#E4ECFD',8) + bottle(198,87,1.05) + bars(28,325,[344,420],'#B5C3DE',24,7)
    landing += rect(28,391,275,36,WHITE,5,'#CDD7EA',2) + rect(319,391,151,36,BLUE,5)
    landing += rect(28,448,133,31,'#E7EDFA',5) + rect(183,448,133,31,'#E7EDFA',5) + rect(338,448,133,31,'#E7EDFA',5)
    b += group(landing,'translate(606 101) rotate(4 249 253)',filter='url(#shadow)')
    b += path('M264 589C405 685 628 683 784 639',stroke=BLUE,sw=3,stroke_dasharray='8 12') + circle(263,589,7,BLUE) + circle(785,639,7,BLUE)
    return scene(b)


def budget_comparison():
    b = poly('0,0 1200,0 1200,239 0,450','#E6EDFD') + ellipse(603,645,433,46,'#D5E0F6')
    b += path('M592 151V592M501 621H692',stroke=INK,sw=15) + poly('527,601 657,601 689,628 497,628',INK)
    b += path('M279 246L896 198',stroke=INK,sw=13) + circle(592,222,24,BLUE)
    for x,y in [(292,246),(888,200)]:
        b += path(f'M{x} {y}L{x-114} {y+215}M{x} {y}L{x+114} {y+215}',stroke='#657594',sw=3)
        b += ellipse(x,y+219,126,29,BLUE) + path(f'M{x-126} {y+219}Q{x-99} {y+280} {x} {y+280}Q{x+99} {y+280} {x+126} {y+219}', '#C7D7FF','none')
        for i in range(3):
            b += ellipse(x-48+i*45,y+207,29,11,'#FFFFFF',stroke='#B1C4F4',stroke_width=2)
    b += group(rect(0,0,219,306,INK,18) + rect(18,20,183,57,'#DDE7FC',7) + ''.join(rect(20+c*61,100+r*49,48,34,BLUE if c==2 else '#47536C',6) for r in range(4) for c in range(3)),'translate(842 382) rotate(11)',filter='url(#shadow)')
    b += group(paper(0,0,239,170) + bars(22,25,[138,188,156],'#C0CDE5',23,6) + line(22,120,211,120,'#CAD5EC',2) + rect(128,137,83,9,BLUE,4),'translate(70 500) rotate(-12)')
    return scene(b)


def measurement_workflow():
    b = poly('0,0 625,0 385,750 0,750','#E5ECFC')
    calendar = rect(0,0,330,300,WHITE,13,'#C7D2E9',2) + rect(0,0,330,58,INK,13) + rect(0,34,330,24,INK)
    calendar += path('M68-13V16M262-13V16',stroke='#8BA7F4',sw=11)
    for r in range(3):
        for c in range(4):
            calendar += rect(24+c*74,86+r*64,58,47,BLUE if (r,c)==(1,2) else '#E8EEFA',7)
    calendar += check(181,156,25,WHITE)
    b += group(calendar,'translate(76 129) rotate(-5 165 150)',filter='url(#shadow)')
    b += arrow('M444 268C482 268 493 282 523 306')
    chain = rect(0,0,145,70,'none',35,BLUE,14,transform='rotate(-38 72 35)') + rect(91,66,145,70,'none',35,INK,14,transform='rotate(-38 163 101)') + path('M94 51L141 84',stroke=BLUE,sw=14)
    b += group(chain,'translate(527 299) rotate(-5)')
    b += arrow('M784 372H841')
    report = paper(0,0,250,350) + rect(79,-13,93,29,INK,7) + rect(23,42,204,109,'#E6EDFD',7) + play(107,75,39,BLUE)
    for i in range(3):
        report += circle(39,191+i*50,12,PALE) + check(32,185+i*50,14) + bars(64,187+i*50,[139],'#B2C1DD',height=7)
    b += group(report,'translate(880 234) rotate(5 125 175)',filter='url(#shadow)')
    b += path('M985 638H278V510',stroke=BLUE,sw=3,stroke_dasharray='9 13') + circle(985,638,7,BLUE)
    b += clock(278,518,46)
    return scene(b)


def billboard(x,y,w,h,led=False):
    b = rect(x,y,w,h,INK,5) + rect(x+12,y+12,w-24,h-24,'url(#screen)' if led else WHITE,1)
    b += circle(x+w*.65,y+h*.35,h*.2,'#B6CBFF' if led else '#DCE6FC') + poly(f'{x+12},{y+h-12} {x+w*.4},{y+h*.36} {x+w*.7},{y+h-12}', '#668EF5' if led else BLUE)
    b += bottle(x+w*.71,y+h*.33,h/300)
    if led:
        b += rect(x+12,y+12,w-24,h-24,'url(#pixels)')
    b += rect(x+w*.46,y+h,w*.08,166,INK,2) + rect(x+w*.32,y+h+158,w*.36,11,'#64728E',3)
    return b


def billboard_led():
    b = poly('0,526 1200,438 1200,750 0,750','#DCE6FB')
    b += path('M0 695L1200 545',stroke=WHITE,sw=20) + path('M0 738L1200 588',stroke='#BCCDEF',sw=3)
    b += group(billboard(0,0,480,249),'translate(48 173) rotate(-3 240 124)',filter='url(#shadow)')
    b += group(billboard(0,0,475,286,True),'translate(661 111) rotate(3 237 143)',filter='url(#shadow)')
    b += path('M70 211H35V386H70M1140 149H1170V360H1140',stroke='#A2B5DF',sw=2)
    b += group(person(0,0,.55,shirt='#687B9E'),'translate(567 458)')
    b += path('M581 598H643',stroke='#A7B9DF',sw=2)
    return scene(b)


def viewing_angle():
    b = poly('0,176 889,43 1200,531 300,750','#E6EDFA')
    b += poly('0,410 953,259 1200,414 231,604',WHITE) + path('M0 505L1081 337',stroke='#BDD0F7',sw=5,stroke_dasharray='35 26')
    b += poly('511,438 916,151 1000,333', '#B7CCFF', opacity='.65')
    b += poly('799,148 1020,103 1031,298 810,343',INK) + poly('813,161 1007,123 1017,287 823,327',BLUE)
    b += poly('825,303 911,187 1009,286', '#6D93F4') + circle(958,182,28,'#C5D7FF')
    b += path('M920 323V466M953 315V460',stroke=INK,sw=9) + path('M902 469L972 457',stroke='#A2B5DA',sw=5)
    b += path('M517 438L925 244',stroke=BLUE,sw=4,stroke_dasharray='9 12') + path('M579 405Q628 444 603 482',stroke=BLUE,sw=3)
    b += group(rect(0,0,136,67,INK,27) + rect(32,9,69,49,'#BDD0F7',14) + rect(105,16,18,35,WHITE,7) + line(42,10,42,57,INK,4),'translate(435 417) rotate(-9 68 33)',filter='url(#shadow)')
    b += group(path('M716 373V517',stroke='#64718C',sw=17) + circle(716,350,61,'#BCC7DB') + circle(681,383,39,'#CDD5E5') + circle(754,383,42,'#ADBBD1'), 'translate(30 111)')
    b += path('M511 438L741 510',stroke='#687C9E',sw=3,stroke_dasharray='7 11') + circle(744,510,9,WHITE,INK,3)
    b += ellipse(272,232,116,74,WHITE) + path('M186 232Q272 146 358 232Q272 318 186 232Z',WHITE,INK,4) + circle(272,232,32,BLUE) + circle(272,232,12,INK)
    b += path('M340 277L440 380',stroke='#879EC9',sw=3,stroke_dasharray='7 11')
    return scene(b)


def physical_digital():
    b = poly('0,0 583,0 422,750 0,750','#E4ECFF')
    b += ellipse(300,623,251,41,'#CBD9F4') + ellipse(887,610,258,39,'#D5DFF4')
    print_art = rect(0,0,337,399,WHITE,3,'#B9C8E6',2) + circle(216,99,65,'#DEE8FF') + poly('0,334 142,107 285,334',BLUE) + bottle(220,201,.83)
    print_art += path('M0 334H337V399H0Z','#F4F7FE','none') + path('M0 399Q40 352 86 399Q133 446 171 399Q207 354 251 399Q297 445 337 399V432Q291 474 251 431Q209 391 171 434Q131 478 86 433Q42 389 0 432Z','#CBD8F3','none')
    b += group(print_art,'translate(129 134) rotate(-7 168 199)',filter='url(#shadow)')
    b += group(ellipse(0,0,25,210,WHITE,stroke='#AFC0E2',stroke_width=2) + ellipse(0,0,9,187,'#D4DEF2'),'translate(103 358) rotate(-7)')
    digital = rect(0,0,401,315,INK,6) + rect(12,12,377,291,'url(#screen)',2) + circle(259,78,55,'#AFC6FF') + poly('12,303 157,82 295,303','#668BF1') + bottle(278,151,.69) + rect(12,12,377,291,'url(#pixels)')
    b += group(digital,'translate(695 164) rotate(5 200 157)',filter='url(#shadow)')
    b += group(rect(0,0,102,93,INK,5) + rect(8,8,86,77,BLUE,3) + rect(8,8,86,77,'url(#pixels)'),'translate(1003 454) rotate(13)')
    b += path('M1033 435L1065 410',stroke='#879BC4',sw=3,stroke_dasharray='6 9')
    for i in range(3):
        b += rect(704+i*116,555,103,65,'#FFFFFF',5,'#BBCBEA',2) + play(742+i*116,575,22,BLUE)
    return scene(b)


def cost_components():
    b = poly('0,564 1200,416 1200,750 0,750','#E0E9FC')
    b += ellipse(696,650,412,35,'#CCD9F3')
    # Upright exploded billboard: rear structure, print sheet and face frame.
    b += path('M852 397V623M1017 423V644',stroke=INK,sw=18)
    b += poly('650,124 1067,182 1067,455 650,397',INK)
    b += path('M674 154L1043 429M1043 206L674 372',stroke='#4D5C79',sw=11)
    b += path('M650 124L392 177M1067 182L809 235M650 397L392 450M1067 455L809 508',stroke='#8CA7DA',sw=3,stroke_dasharray='8 10')
    b += poly('392,177 809,235 809,508 392,450',WHITE,'#B7C7E7',2)
    b += poly('409,198 792,251 792,485 409,432',BLUE)
    b += poly('409,432 548,270 696,471','#8CAAF9') + ellipse(705,295,50,44,'#D4E0FE',transform='rotate(8 705 295)')
    b += path('M392 177L134 230M809 235L551 288M392 450L134 503M809 508L551 561',stroke='#8CA7DA',sw=3,stroke_dasharray='8 10')
    b += poly('134,230 551,288 551,561 134,503','none','#B2C2E3',24)
    b += poly('134,230 551,288 551,561 134,503','none',WHITE,15)
    b += box(971,526,1.18) + clock(181,122,51)
    b += group(ellipse(0,0,42,13,WHITE,stroke='#B0C2E5',stroke_width=2) + rect(-42,0,84,100,WHITE) + ellipse(0,100,42,13,'#CDD9F1') + ellipse(0,0,12,5,'#BCCCEB'),'translate(228 567) rotate(-18)')
    return scene(b)


def photo_report():
    b = poly('0,505 1200,416 1200,750 0,750','#DDE7FA')
    b += billboard(112,118,560,285)
    b += path('M179 650L260 335M245 650L325 335',stroke='#677A9D',sw=7)
    for i in range(7):
        y=378+i*39; x=249-(y-378)*.257
        b += line(x,y,x+64,y,'#677A9D',4)
    b += person(300,403,.76,shirt=BLUE,presenting=True)
    b += group(paper(0,0,297,418) + rect(80,-14,136,30,INK,8) + rect(22,40,253,159,'#E5EDFC',6) + rect(43,62,209,104,INK,2) + rect(51,70,193,88,WHITE) + poly('51,158 113,82 180,158',BLUE) + circle(172,100,18,'#DCE6FC') + bottle(198,102,.31) + path('M144 166V188',stroke=INK,sw=7) + bars(28,233,[224,188],'#B4C3DE',22,6) + check(29,305,25) + bars(72,310,[175],'#B4C3DE',height=6) + check(29,359,25) + bars(72,364,[141],'#B4C3DE',height=6),'translate(804 193) rotate(7 148 209)',filter='url(#shadow)')
    b += group(rear_camera(0,0,1.23),'translate(617 525) rotate(-10 89 70)',filter='url(#shadow)')
    b += path('M690 512L636 453',stroke=BLUE,sw=3,stroke_dasharray='8 11') + path('M760 528L813 488',stroke=BLUE,sw=3,stroke_dasharray='8 11')
    return scene(b)


# Original artwork is locale-neutral. Every visible word belongs to HTML alt/caption,
# not the drawing, so no unofficial localized platform UI is implied.
STORIES = {
    'influencer-marketing': [
        ('creator-product-integration', creator_integration,
         "Ijodkor mahsulotni ko'rsatayotgan tasviriy suratga olish sahnasi: shtativdagi telefon, yorug'lik va mahsulot stendi.",
         "Mahsulot integratsiyasi: ijodkorning harakati, kadr va mahsulotning ko'rinishi birga rejalashtiriladi. Bu konseptual illyustratsiya.",
         'Иллюстрация съёмки интеграции: автор показывает продукт перед телефоном на штативе, рядом свет и предметный стенд.',
         'Интеграция продукта: действие автора, композицию кадра и показ товара планируют вместе. Концептуальная иллюстрация.'),
        ('ugc-production-distribution', production_distribution,
         "Kamera va mahsulot bilan UGC tayyorlashdan bitta tayyor videoni turli ekranlarda joylashtirishgacha bo'lgan sxema.",
         "UGC ishlab chiqarish va uni tarqatish alohida vazifalar. Tayyor faylni olish joylashtirish va reklamada foydalanish huquqini avtomatik bermaydi.",
         'Схема от предметной UGC-съёмки и готового видеоматериала к нескольким форматам размещения.',
         'Производство UGC и его распространение — разные задачи. Получение файла само по себе не даёт прав на публикацию и рекламу.'),
        ('portrait-landscape-formats', format_choices,
         "Bir xil mahsulot namoyishining vertikal telefon kadri va keng video kadri, pastda montaj yo'lagi.",
         "Instagram uchun vertikal va YouTube uchun keng kadr tanlashda kompozitsiya hamda montaj alohida moslashtiriladi. Formatlar tasviriy ko'rsatilgan.",
         'Вертикальный кадр на телефоне и широкий видеокадр с одной сценой демонстрации продукта; внизу монтажная дорожка.',
         'Вертикальный формат для Instagram и широкий для YouTube требуют разной композиции и монтажа. Форматы показаны условно.'),
        ('audience-screening', audience_screening,
         "Auditoriya kartalari ustidagi lupa ichida odamlar va joylashuv belgisi ko'rsatilgan konseptual illyustratsiya.",
         "Ijodkorni tanlashda auditoriya mosligi va geografiyasi tekshiriladi; obunachilar sonining o'zi yetarli mezon emas.",
         'Лупа над карточками аудитории выделяет людей и географическую метку; концептуальная иллюстрация проверки.',
         'При выборе автора проверяют соответствие аудитории и её географию; одного числа подписчиков недостаточно.'),
        ('rights-approval', rights_approval,
         "Mahsulot kadri tushirilgan kelishuv varag'i, imzo, tasdiq belgisi, qulf va kalit tasvirlangan illyustratsiya.",
         "Kontent tayyorlash, e'lon qilish va reklamada qayta ishlatish huquqlari kelishuvda alohida belgilanadi; material nashrdan oldin tasdiqlanadi.",
         'Иллюстрация согласования прав: лист с кадром продукта и подписью, отметка утверждения, замок и ключ.',
         'Права на производство, публикацию и повторное рекламное использование фиксируют отдельно; материал утверждают до выхода.')
    ],
    'telegram-marketing': [
        ('ads-channel-placement', telegram_routes,
         "Ikki konseptual nashr sxemasi: matn orasidagi qisqa reklama bloki va mahsulot rasmi bilan alohida kanal posti.",
         "Telegram Ads va kanal bilan to'g'ridan-to'g'ri joylashtirish ikki xil xarid yo'li. Sxema rasmiy interfeys emas; format va shartlar alohida tekshiriladi.",
         'Две условные схемы публикации: компактный рекламный блок среди текста и отдельный пост канала с изображением продукта.',
         'Telegram Ads и прямое размещение в канале — разные способы закупки. Это не официальный интерфейс; формат и условия проверяют отдельно.'),
        ('audience-geography-check', geography_verification,
         "Shartli xarita ustida lupa, joylashuv belgilari va auditoriya kartasi; aniq shahar xaritasi emas.",
         "Kanal auditoriyasining geografiyasi dalillar bilan tekshiriladi. Shartli xarita Telegram'da aniq shahar targetingi mavjudligini anglatmaydi.",
         'Лупа, географические метки и карточка аудитории над условной картой, не изображающей конкретный город.',
         'Географию аудитории канала проверяют по подтверждениям. Условная карта не означает доступность точного таргетинга по городу в Telegram.'),
        ('creative-landing-path', creative_landing,
         "Mahsulotli reklama maketidan shu mahsulot aks etgan sahifaga o'tish yo'li strelka bilan ko'rsatilgan.",
         "Reklama va o'tish sahifasidagi taklif bir-biriga mos bo'lishi kerak. Konseptual yo'l: maket, havola, sahifa va keyingi harakat.",
         'Стрелка связывает макет рекламы продукта со страницей, на которой показан тот же продукт и следующий шаг.',
         'Предложение в рекламе и на посадочной странице должно совпадать. Концептуальный путь: макет, ссылка, страница и следующее действие.'),
        ('manual-budget-comparison', budget_comparison,
         "Ikki budjet variantini solishtirish uchun tarozi, kalkulyator va hisob varag'i; narx yoki natija ko'rsatilmagan.",
         "Ads va kanal takliflari bir xil valyutada, foydalanuvchi kiritgan xarajat hamda kutilayotgan ko'rishlar asosida taqqoslanadi. Bu bozor narxlari emas.",
         'Весы с двумя бюджетными вариантами, калькулятор и расчётный лист без цен и показателей результата.',
         'Предложения Ads и каналов сравнивают в одной валюте по введённым расходам и ожидаемым просмотрам. Рыночные цены здесь не приводятся.'),
        ('placement-measurement-workflow', measurement_workflow,
         "Belgilangan nashr sanasi, havola zanjiri va tekshiruv varag'ini bog'lovchi ish jarayoni sxemasi.",
         "Joylashtirish sanasi, havola belgilari va hisobot tarkibi ish boshlanishidan oldin kelishiladi. Sxemada kampaniya natijalari keltirilmagan.",
         'Схема рабочего процесса связывает дату публикации, цепочку ссылки и контрольный отчёт.',
         'Дату размещения, метки ссылок и состав отчёта согласуют до запуска. Схема не содержит результатов кампании.')
    ],
    'outdoor-advertising': [
        ('billboard-led-formats', billboard_led,
         "Bir xil mahsulot g'oyasi bilan bosma billboard va pikselli LED ekran yonma-yon chizilgan.",
         "Billboard va LED: bosma yuza hamda raqamli ekran uchun maket talablari farq qiladi. Bu formatlar konsepti, mavjud reklama joylari tasdig'i emas.",
         'Нарисованные рядом печатный билборд и пиксельный LED-экран с одной продуктовой идеей.',
         'Билборд и LED требуют разных макетов для печатной поверхности и цифрового экрана. Это концепция форматов, не подтверждение доступных мест.'),
        ('visibility-viewing-angle', viewing_angle,
         "Yo'l, avtomobil va reklama yuzasiga ko'rish yo'nalishi yuqoridan ko'rsatilgan; daraxt bir yo'nalishni to'sadi.",
         "Joyni baholashda ko'rish burchagi, yaqinlashish yo'nalishi va to'siqlar tekshiriladi. Sxema haqiqiy manzil yoki transport oqimi dalili emas.",
         'Условный вид сверху: дорога, автомобиль, направление взгляда на щит и дерево, перекрывающее одну линию обзора.',
         'При оценке места проверяют угол обзора, направление подхода и препятствия. Схема не доказывает реальный адрес или транспортный поток.'),
        ('print-digital-creative', physical_digital,
         "Chapda o'ralgan bosma plakat, o'ngda LED paneli, piksel moduli va video kadrlar ketma-ketligi.",
         "Bosma maketda material va bosishga tayyorlash, LED roligida esa piksel o'lchami, davomiylik va kadrlar tekshiriladi. Tasvirlar konseptual.",
         'Слева печатный плакат в рулоне, справа LED-панель, пиксельный модуль и последовательность видеокадров.',
         'Для печати проверяют материал и подготовку файла, для LED-ролика — пиксельный размер, длительность и кадры. Изображения концептуальные.'),
        ('placement-production-components', cost_components,
         "Reklama konstruksiyasining ajratilgan qatlamlari, material ruloni, yetkazish qutisi va vaqt belgisi.",
         "Budjetda joylashtirish davri, ishlab chiqarish, montaj va logistika alohida hisoblanadi. Konstruksiya sxemasi narx yoki texnik loyiha emas.",
         'Разнесённые слои рекламной конструкции, рулон материала, транспортная коробка и часы.',
         'В бюджете отдельно считают период размещения, производство, монтаж и логистику. Схема конструкции не является ценой или техническим проектом.'),
        ('execution-photo-report', photo_report,
         "Chizilgan reklama yuzasi yonida narvon va ishchi; oldinda kamera hamda shu maketning tasdiq varag'i.",
         "Ijro jarayonida montaj holati va tasdiqlangan maket solishtiriladi; foto-hisobot tarkibi oldindan kelishiladi. Bu bajarilgan ish fotosi emas.",
         'Нарисованный щит, лестница и монтажник; на переднем плане камера и лист проверки с тем же макетом.',
         'При выполнении сверяют монтаж и утверждённый макет; состав фотоотчёта согласуют заранее. Это не фотография выполненного размещения.')
    ]
}


def validate(manifest):
    catalog = json.loads((ROOT / 'locales/city-services/catalog.json').read_text())
    assert set(manifest) == {'version', 'services', 'hub'} and manifest['version'] == 1
    assert set(manifest['services']) == {s['id'] for s in catalog['services']}
    arrays = [(f'{sid}/{lang}', images) for sid, locales in manifest['services'].items() for lang, images in locales.items()]
    arrays += [(f'hub/{lang}', images) for lang, images in manifest['hub'].items()]
    paths = set()
    for label, images in arrays:
        assert len(images) >= 5 and len({i['src'] for i in images}) == len(images), label
        for i in images:
            assert set(i) == {'id', 'src', 'alt', 'caption', 'width', 'height'}
            assert i['width'] == W and i['height'] == H
            assert i['alt'] and i['caption']
            assert i['src'].startswith('/assets/city-services/') and '..' not in i['src']
            assert not re.search('[\u0400-\u04ff]', i['alt'] + i['caption']) if label.endswith('/uz') else re.search('[\u0400-\u04ff]', i['alt'])
            p = ROOT / i['src'].lstrip('/')
            data = p.read_bytes()
            assert hashlib.sha256(data).hexdigest()[:16] in p.name
            tree = ET.fromstring(data)
            assert tree.attrib['width'] == str(W) and tree.attrib['height'] == str(H)
            assert tree.attrib['viewBox'] == f'0 0 {W} {H}'
            for node in tree.iter():
                assert node.tag.split('}')[-1] not in {'text', 'image', 'script', 'foreignObject', 'a', 'animate'}
                assert not any(k.lower().startswith('on') or k.split('}')[-1] in {'href'} for k in node.attrib)
                for val in node.attrib.values():
                    assert not re.search(r'url\((?!#)', val)
            paths.add(p)
    assert len(paths) == 15 and len({hashlib.sha256(p.read_bytes()).hexdigest() for p in paths}) == 15
    return sorted(paths)


def build():
    OUT.mkdir(parents=True, exist_ok=True)
    previous = set()
    manifest_path = OUT / 'manifest.json'
    if manifest_path.exists():
        old = json.loads(manifest_path.read_text(encoding='utf-8'))
        previous = {Path(i['src']).name for ls in old.get('services', {}).values() for images in ls.values() for i in images}
    manifest = {'version': 1, 'services': {}, 'hub': {'uz': [], 'ru': []}}
    for sid, stories in STORIES.items():
        manifest['services'][sid] = {'uz': [], 'ru': []}
        for ident, painter, uzalt, uzcap, rualt, rucap in stories:
            svg = painter().encode('utf-8')
            digest = hashlib.sha256(svg).hexdigest()[:16]
            filename = f'{ident}.{digest}.svg'
            (OUT / filename).write_bytes(svg)
            for lang, alt, caption in [('uz', uzalt, uzcap), ('ru', rualt, rucap)]:
                manifest['services'][sid][lang].append({'id': ident, 'src': f'/assets/city-services/{filename}', 'alt': alt, 'caption': caption, 'width': W, 'height': H})
    # Five distinct hub stories: creator integration, Telegram procurement, outdoor
    # formats, audience review and cross-surface creative preparation.
    selection = [('influencer-marketing', 0), ('telegram-marketing', 0), ('outdoor-advertising', 0), ('influencer-marketing', 3), ('outdoor-advertising', 2)]
    for lang in ['uz', 'ru']:
        manifest['hub'][lang] = [dict(manifest['services'][sid][lang][idx]) for sid, idx in selection]
    paths = validate(manifest)
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    for name in previous - {p.name for p in paths}:
        if re.fullmatch(r'[a-z-]+\.[0-9a-f]{16}\.svg', name):
            (OUT / name).unlink(missing_ok=True)
    return manifest, paths


def render_evidence(manifest, paths, evidence_dir):
    from PIL import Image, ImageDraw, ImageFont
    from playwright.sync_api import sync_playwright
    evidence = evidence_dir.resolve()
    assert ROOT != evidence and ROOT not in evidence.parents, 'Evidence must stay outside the public repository.'
    evidence.mkdir(parents=True, exist_ok=True)
    masters = evidence / 'browser-renders'
    masters.mkdir(exist_ok=True)
    records = []
    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome', headless=True)
        context = browser.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2)
        page = context.new_page()
        for source in paths:
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.goto(source.as_uri(), wait_until='load')
            box = page.locator('svg').bounding_box()
            assert box and box['width'] == W and box['height'] == H
            png2 = page.locator('svg').screenshot(type='png', animations='disabled')
            import io
            image = Image.open(io.BytesIO(png2)).convert('RGB').resize((W, H), Image.Resampling.LANCZOS)
            target = masters / (source.stem + '.png')
            image.save(target, optimize=True)

            with Image.open(target) as decoded:
                decoded.load()
                assert decoded.size == (W, H) and decoded.mode == 'RGB'
            assert not errors, errors
            records.append({'id': source.name.split('.')[0], 'file': source.name, 'bytes': source.stat().st_size, 'sha256': hashlib.sha256(source.read_bytes()).hexdigest(), 'render': str(target), 'renderSha256': hashlib.sha256(target.read_bytes()).hexdigest(), 'browserErrors': errors})
        # Private HTML galleries exercise real file-backed <img> decoding and
        # every localized caption. Keep them outside the public repository.
        page.set_viewport_size({'width': 1264, 'height': 1100})
        for lang in ['uz', 'ru']:
            figures = []
            for sid, locales in manifest['services'].items():
                for item in locales[lang]:
                    uri = (ROOT / item['src'].lstrip('/')).as_uri()
                    figures.append('<figure id="' + item['id'] + '"><img src="' + uri + '" width="1200" height="750" alt="' + escape(item['alt'], quote=True) + '"><figcaption>' + escape(item['caption']) + '</figcaption></figure>')
            html = '<!doctype html><html lang="' + lang + '"><meta charset="utf-8"><title>Editorial image review</title><style>body{margin:32px;color:#171C2D;background:#fff;font:23px/1.5 Arial,sans-serif}figure{margin:0 0 48px;width:1200px}img{display:block;width:1200px;height:750px}figcaption{padding:20px 24px;background:#F4F6FC}</style><body>' + ''.join(figures) + '</body></html>'
            gallery = evidence / f'gallery-{lang}.html'
            gallery.write_text(html, encoding='utf-8')
            page.goto(gallery.as_uri(), wait_until='load')
            decoded = page.locator('img').evaluate_all('(images) => images.map(img => ({id:img.closest("figure").id,complete:img.complete,width:img.naturalWidth,height:img.naturalHeight,alt:img.alt}))')
            assert len(decoded) == 15
            for result in decoded:
                assert result['complete'] and result['width'] == W and result['height'] == H and result['alt']
                next(r for r in records if r['id'] == result['id']).setdefault('decodeByLocale', {})[lang] = result
            for sid, locales in manifest['services'].items():
                page.locator('#' + locales[lang][0]['id']).screenshot(path=str(evidence / f'locale-sample-{sid}-{lang}.png'), animations='disabled')
        context.close()
        browser_version = browser.version
        browser.close()
    try:
        font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 19)
        small = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 15)
    except OSError:
        font = ImageFont.load_default()
        small = font
    for sid, locales in manifest['services'].items():
        sheet = Image.new('RGB', (1232, 1300), '#FFFFFF')
        d = ImageDraw.Draw(sheet)
        d.text((25, 18), sid + ' | original editorial concepts | shared RU / UZ art', fill=INK, font=font)
        for i, item in enumerate(locales['uz']):
            x, y = 24 + i % 2 * 604, 66 + i // 2 * 407
            render = masters / (Path(item['src']).stem + '.png')
            with Image.open(render) as im:
                sheet.paste(im.resize((580, 363), Image.Resampling.LANCZOS), (x, y))
            d.text((x, y+373), f'{i+1:02}  {item["id"]}', font=small, fill=INK)
        sheet.save(evidence / f'contact-{sid}.jpg', quality=93, optimize=True, subsampling=0)
    overview = Image.new('RGB', (1536, 1590), '#FFFFFF')
    d = ImageDraw.Draw(overview)
    for row, (sid, locales) in enumerate(manifest['services'].items()):
        d.text((20, 18+row*530), sid + ' | text-free shared artwork; captions localized in manifest', fill=INK, font=font)
        for i, item in enumerate(locales['uz']):
            x, y = 18+(i%3)*506, 62+row*530+(i//3)*235
            with Image.open(masters / (Path(item['src']).stem + '.png')) as im:
                overview.paste(im.resize((488, 305), Image.Resampling.LANCZOS).resize((352,220),Image.Resampling.LANCZOS), (x, y))
            d.text((x, y+222), f'{i+1:02} {item["id"]}', font=small, fill=INK)
    overview.save(evidence / 'contact-all-services.jpg', quality=93, optimize=True, subsampling=0)
    # Phone-size art only: verifies the story survives without tiny in-image type.
    mobile = Image.new('RGB',(804,3*280+70),'#FFFFFF')
    d = ImageDraw.Draw(mobile)
    for row,(sid,locales) in enumerate(manifest['services'].items()):
        item = locales['uz'][0]
        with Image.open(masters / (Path(item['src']).stem + '.png')) as im:
            for col, width in enumerate([320,390]):
                x=20+col*370; y=20+row*280
                mobile.paste(im.resize((width,round(width*H/W)),Image.Resampling.LANCZOS),(x,y))
                d.text((x,y+round(width*H/W)+8),f'{width}px / {sid}',font=small,fill=INK)
    mobile.save(evidence/'mobile-heroes.jpg',quality=93,optimize=True,subsampling=0)
    report = {'browser': 'Google Chrome / Playwright', 'browserVersion': browser_version, 'dimensions': [W,H], 'distinctAssets':len(paths), 'localeArrays':{f'{s}/{l}':len(items) for s,ls in manifest['services'].items() for l,items in ls.items()}, 'hubCounts':{l:len(items) for l,items in manifest['hub'].items()}, 'totalSVGBytes':sum(r['bytes'] for r in records), 'maximumSVGBytes':max(r['bytes'] for r in records), 'textFree':True, 'originalSelfAuthored':True, 'externalResources':False, 'records':records}
    (evidence/'qa-ledger.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:v for k,v in report.items() if k!='records'},indent=2))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--evidence-dir', type=Path)
    args = parser.parse_args()
    manifest, paths = build()
    print(f'Built {len(paths)} unique SVGs and {OUT / "manifest.json"}')
    if args.evidence_dir:
        render_evidence(manifest, paths, args.evidence_dir)


if __name__ == '__main__':
    main()
