export default [
  {
    q: "Kontekstivaba grammatika (KVG)",
    a: `Nimetatakse nelikut $G = (V, T, P, S)$, kus:\\n\\n
• $V$ on muutujate lõplik hulk (tähistame suurte ladina tähtedega)\\n
• $T$ on terminalide lõplik hulk (tähistame väikeste ladina tähtedega)\\n
• $P$ on tuletusreeglite (produktsioonide) lõplik hulk. Iga tuletusreegel on kujul $A \\to \\alpha$, kus $A$ on mingi muutujate hulka $V$ kuuluv muutuja ning $\\alpha \\in (V \\cup T)^*$\\n
• $S \\in V$ on stardisümbol`
  },
  {
    q: "Kontekstivaba keel (KVK)",
    a: `Keelt $L(G) = \\{w \\mid w \\in T^*;\\ S \\Rightarrow^* w\\}$ nimetatakse grammatika $G$ poolt genereeritud kontekstivabaks keeleks (KVK).`
  },
  {
    q: "Sõna tuletuspuu",
    a: `Sõna $w$ tuletuspuuks nimetatakse puukujulist graafi, mille juureks on $S$ ning servad viivad w tuletusjadas esinevast igast muutujast rakendatava tuletusreegli paremal poolel oleva iga sümbolini.`
  },
  {
    q: "Paremlineaarne grammatika",
    a: `Grammatikat, milles kõik tuletusreeglid on kujul $A \\to wB$ ($A \\to Bw$) ja $A \\to w$, kus $w$ on mingi vaid terminalidest koosnev sõna (võib olla ka tühi sõna), nimetatakse paremlineaarseks (vasaklineaarseks) grammatikaks.`
  },
  {
    q: "Kontekstivabade grammatikate ekvivalentsus",
    a: `Kontekstivabad grammatikad $G_1$ ja $G_2$ on ekvivalentsed, kui nad genereerivad ühe ja sama keele, s.t $L(G_1) = L(G_2)$.`
  },
  {
    q: "Grammatika oluline / mitteoluline sümbol",
    a: `Grammatika $G = (V, T, P, S)$ sümbolit $X \\in V \\cup T$ nimetatakse oluliseks, kui selles grammatikas leidub sümbolit $X$ sisaldav tuletuste jada $S \\Rightarrow^* \\alpha X \\beta \\Rightarrow^* w$, kus $w \\in T^*$.
Vastasel juhul nimetatakse sümbolit $X$ mitteoluliseks.`
  },
  {
    q: "$\\varepsilon$-tuletusreegel",
    a: `Tuletusreeglit kujul $A \\to \\varepsilon$ nimetatakse $\\varepsilon$-tuletusreegliks.`
  },
  {
    q: "Nullitav muutuja",
    a: `Kui aga $A \\Rightarrow^* \\varepsilon$, siis nimetatakse muutujat $A$ nullitavaks.`
  },
  {
    q: "Regulaarne grammatika",
    a: `Vasak- või paremlineaarset grammatikat nimetatakse regulaarseks grammatikaks.`
  },
  {
    q: "Chomsky-normaalkujuline kontekstivaba grammatika",
    a: `Grammatikat, mille tuletusreeglid on kujul $A \\to BC$ või $A \\to a$, kus $B, C \\in V$, $a \\in T$, nimetatakse Chomsky normaalkujul olevaks.
“ehk tuletusreegli p.p peaks koosnema vaid kahest muutujast või ühest terminalist.”`
  },
  {
    q: "Greibachi-normaalkujuline kontekstivaba grammatika",
    a: `Grammatikat, mille tuletusreeglid on kujul $A \\to a\\alpha$, kus $a \\in T$, $\\alpha \\in V^*$, nimetatakse Greibachi normaalkujul olevaks.
“ehk tuletusreegli p.p algab terminaliga. Ja sellele järgneb muutujatest koosnev sõna (võib olla ka tühi sõna).”`
  },
  {
    q: "Sõna tuletuspuu raadius",
    a: `Sõna w tuletuspuu raadiuseks $r(w)$ nimetatakse sõna $w$ tuletuspuu juurest (s.t muutujast $S$) sõna $w$ sümboliteni viivate teede suurimat pikkust.`
  },
  {
    q: "Magasiniga automaat",
    a: `Magasiniga (mittedeterministlikuks) automaadiks (push-down automaton) nimetatakse seitsmikut $(Q, \\Sigma, \\Gamma, \\delta, q_0, Z_0, F)$, milles:\\n\\n
1) $Q$ on lõplik seisundite hulk;\\n
2) $\\Sigma$ on lõplik sisendsümbolite hulk;\\n
3) $\\Gamma$ on lõplik magasinisümbolite hulk;\\n
4) $q_0 \\in Q$ on automaadi algseisund;\\n
5) $Z_0 \\in \\Gamma$ on magasini algussümbol;\\n
6) $F \\subseteq Q$ on lõpuseisundite hulk;\\n
7) $\\delta$ (üleminekufunktsioon) on kujutus hulgast $Q \\times (\\Sigma \\cup \\{\\varepsilon\\}) \\times \\Gamma$ hulga $Q \\times \\Gamma^*$ lõplike osahulkade hulka.`
  },
  {
    q: "Magasiniga automaadi tühja magasini läbi aktsepteeritav keel",
    a: `Hulka $N(M) = \\{ w \\mid (q_0, w, Z_0) \\Rightarrow^* (p, \\varepsilon, \\varepsilon),\\ p \\in Q \\}$ nimetatakse magasiniga automaadi $M$ poolt tühja magasini läbi aktsepteeritavaks keeleks.`
  },
  {
    q: "Magasiniga automaadi lõpuseisundite läbi aktsepteeritav keel",
    a: `Hulka $L(M) = \\{ w \\mid (q_0, w, Z_0) \\Rightarrow^* (p, \\varepsilon, \\alpha),\\ p \\in F,\\ \\alpha \\in \\Gamma^* \\}$ nimetatakse magasiniga automaadi $M$ poolt lõpuseisundite läbi aktsepteeritavaks keeleks.`
  }
]
