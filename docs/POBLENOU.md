# Itnig and Factorial · Poblenou interiors

Run `npm run dev` from the repository root. In [Volta](http://localhost:5199/), approach a coloured doorway **on foot**. Press **E** to enter, sit, stand, use a marked door or return to the street. The minimap shows street exits in green and interior connections in orange.

| Street entrance | Playable spaces |
| --- | --- |
| Itnig Spaces · Pujades 94 | P0 reception, P1 via the stairs, and the podcast studio by the rear kitchen |
| Itnig · The Garden | Event hall with a bar and curved tiers, separate from P0 |
| Itnig · Pujades 69 | Coworking space |
| Itnig Café · Pujades 100 | Café and Flexroom via the right-hand door |
| Factorial · Illacuna | C lobby, C1–C4 including the C2 terrace, and a representative A office floor. Use the lift to the right of reception. |

Each transition loads one furnished space and releases the previous one. Stairs and lifts use **E**, not continuous travel. The street doors, floor heights, studio placement, café–Flexroom passage and shared A/C lift are gameplay choices, not verified routes through the buildings. The separate Factorial interview bell still serves interviews.

Open [the reference atlas](http://localhost:5199/tools/poblenou/atlas.html) or [Factorial C, floor 2](http://localhost:5199/tools/poblenou/atlas.html#c2). Choose a space, switch **Game layout** off to hide proposed furniture, or select a point to read its coordinates. The photos and original plans are references, not game assets.

## Live pitch on the Itnig Podcast

Enter Itnig Café at Pujades 100, take the right-hand door to the Flexroom and press **E** at the microphone facing the hosts. The podcast studio at Pujades 94 is a separate room.

Pitch Molla, a fictional service that sells leftover bread. Berta Madueño asks four questions in English. Select an answer by number or tap it. Bernat Farrero and Jordi Romero take turns responding in Spanish, with English subtitles. Each answer scores 0–2 points. The total determines whether you get another try (0–2), a second meeting (3–5) or two introductions (6–8). Choose **Pitch again** to restart or **Leave the mic** to return to the room. **Esc** also ends the pitch.

The three portraits use supplied photos. The dialogue in `src/poblenou/pitch.js` is scripted, not a transcript. The 19 clips in `public/data/voices/itnig/` use stock ElevenLabs voices: Sarah for Berta, Daniel for Bernat and Chris for Jordi. They are not recordings or clones of the people shown.

## Which corner is P0 / P1?

**Best match: Pujades 94–96 / Àlaba 61, the south corner of the crossing.** [JLL identifies both addresses](https://inmuebles.jll.es/alquiler-oficinas/oficinas-en-alquiler-barcelona-08005-21646). [Itnig sells day passes for Pujades 94](https://www.tickettailor.com/events/itnigcoworking/786691) and [lists the podcast room there](https://itnig.net/en/salaseventos/). [EjePrime reported Glovo’s move to 94](https://www.ejeprime.com/oficinas/glovo-se-suma-a-la-fiebre-techie-por-el-22-nuevas-oficinas-en-la-calle-pujades) and [confirmed the move in December 2018](https://www.ejeprime.com/oficinas/glovo-sella-el-alquiler-de-su-nueva-sede-de-5100-metros-cuadrados-en-el-22). That identifies the former Glovo **site**, not the exact portion of each floor Glovo occupied.

The supplied drawing puts Pujades on the left and Àlaba at the top. The diagonal door faces north. In a north-up view, rotate the drawing about 45° clockwise. The long window wall runs southwest down Pujades. P0 and P1 cover this frontage and only part of the building depth. Do not fill the blank area along Àlaba.

- **P0:** the front desk backs onto offices 2 and 1. Focus and meeting rooms sit on the Àlaba side. Two lounges face Pujades beside the 12 desk groups. The phone booth and second meeting room precede the rear kitchen. The terrace occupies the Pujades end of the kitchen; the podcast room is at the other end.
- **P1:** the corner lounge and office 3 sit above the entrance end. There are 12 desk groups, another meeting room, and a rear wing with stairs, games and dining. The drawing does not establish exact stair landings on P0 or floor heights. The chair symbols illustrate the desk layout, not capacity.

The fit uses plot `33539`, building parts `56929` and `56930` in `public/data/cells`. The outer edges measure 35.54 m along Pujades, 19.99 m across the chamfer and 15.17 m along Àlaba. The enclosing rectangle is about 49.5 × 29.5 m, **not** the rentable area. The drawing is schematic. Both floors use the same corner and rear edge. The door midpoint projects to roughly `(1997.6, -1031.7)`, not the Pujades 94 postal point `(1976.8, -1021.5)` or the `Impact Hub` shop label. The playable door uses this midpoint.

## Other Itnig spaces

- **Pujades 94:** [The Garden and Podcast Room](https://itnig.net/en/salaseventos/). The Garden plan shows a terrace, L-shaped bar and curved tiers. It has a street entrance, but the supplied P0 does not label it. Keep the 140 m² venue separate. P0 does label a podcast room. The [studio film](https://itnig.net/videos/podcast-room.mp4) gives the set dressing, not proof that the full 71 m² listing fits inside that symbol.
- **Pujades 69:** [Itnig’s event listing](https://itnig.net/en/events/ev_8458584/) and [desk photographs](https://coworkingspain.es/espacios/coworking/barcelona/itnig-coworking-pujades-69) identify a different workspace. The concrete columns, glazed plywood rooms and orange walls are visible; the envelope and furniture positions are estimates. Do not transplant the supplied plans here.
- **Pujades 100:** [Itnig’s original Coffice](https://itnig.net/en/about/). Its [Flexroom plans and photographs](https://itnig.net/en/salaseventos/) show a widening hall, skylights, exposed trusses, a tree and timber meeting rooms. The tapered wall matches building `56934`. The [café report](https://www.cafedeespecialidad.cafe/itnig-syra-cafe-de-especialidad/) describes the earlier connection to the coworking. Do not assume a current passage.

## Factorial · Illacuna

[Factorial lists Llacuna 56, C](https://factorial.com/contact). [Colonial’s lease announcement](https://www.colonial-sfl.com/sites/default/files/uploaded-files/2025-03/PR_Factorial.pdf) specifies all of C and two floors of A. The [Illacuna brochure](https://images1.showcase.com/d2/3Zbya06YVzr3Ch6nin0zW99jn0P7HH9rRr3nYzSCHhw/document.pdf#page=18), printed pages 34–35, shows the five different C plates. Ground has a recessed side; floor 1 spans the space under the terrace; floor 2 has the terrace; floors 3–4 look down on it. The cut corner faces the Pujades–Llacuna crossing. The terrace sits on the low part `59238` beside `59237`. The in-game Factorial company pin is the street number for the complex, not the C doorway.

[Factorial Careers](https://careers.factorial.com/#offices) shows the planted terrace. [The New Barcelona Post](https://thenewbarcelonapost.com/factorial-capta-150-millones-dolares-escala-2500-millones-valoracion) shows desk groups, red acoustic elements and the exterior sign. [Cador](https://cador.es/en/news-and-success-stories/factorial-chooses-grupo-cador-for-its-new-headquarters-in-barcelona.html) confirms focus and event spaces. No source locates each team or room. The repeated desks and focus rooms are suggestions. For A, use only the generic plate on printed page 23: the [early press account](https://www.viaempresa.cat/es/empresa/factorial-oficinas-8000-m2-illacuna_2210391_102.html) and the landlord differ on floor count. There is no verified floor number for the A layout or indoor connection to C.

## Using the geometry

[`src/poblenou/plan.js`](../src/poblenou/plan.js) exports `plans`, `sites` and `toWorld(plan, x, z)`. Local metres run right and down the drawing. A `frame` is `[originX, originZ, clockwiseDegrees]`. Unplaced studies return `null` from `toWorld`. The optional `shell` is the enclosing city footprint; `outline` is the space drawn. `fixed` follows a supplied or published diagram, including movable objects shown there. `study` is inferred. The atlas and game share these plans. [`rooms.js`](../src/poblenou/rooms.js) fits furniture and walking clearances to them. [`doors.js`](../src/poblenou/doors.js) defines the street and interior thresholds.

Rectangles use `[x, z, width, depth]`, lines use endpoint pairs, polygons use point lists and markers use `[x, z]`. `area` is the published figure in m², not a polygon calculation. Venue diagrams can include outdoor space. The building IDs refer to the current Volta cells. Address points follow `tools/addresses.py`, using [street names](https://opendata-ajuntament.barcelona.cat/data/en/dataset/carrerer) and [postal addresses](https://opendata-ajuntament.barcelona.cat/data/en/dataset/taula-direle) from Ajuntament de Barcelona, CC BY 4.0, converted to Volta coordinates.
