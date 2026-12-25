# S20ck confirmation audit: three inequivalent blue probabilities and a failed width prediction

2026-12-25, historical pass 55/5413, reconciled index 856 / shared manifest raw index 857. Read [S20ck's scorecard program and output](https://github.com/eliottcassidy2000/math/commit/ada5fd264881dec61e8ca7ff1240f06cd518fa7f). The program mixes a class frequency with conditional flip samples; it explicitly left the H-level width and degree/H trend unchecked. The original predictions can now be separated on exactly the specified simple quotient graph.

## Exact order-seven census

As in the preceding [S20cj audit](https://github.com/eliottcassidy2000/each-problem/commit/739e5f177c9dad9768df164db142afa6830d6203), enumerate the 2^21 labeled masks by adjacent-transposition orbit flood. A representative uses lexicographic upper-triangle bits (1 = arc from smaller to larger). Reverse all arcs via bitwise complement for SC detection. Each representative's H is computed by subset Hamilton-path DP:
`D({v},v)=1, D(S,v)=sum_{u in S-v,u->v} D(S-v,u)`. Sum the full-set last-vertex states. Its quotient neighbors are the distinct nonself orbit indices obtained by one bit flip.

- 456 classes, 88 SC, 368 NS, 4,086 simple edges.
- 2,986 are blue (174 SC–SC and 2,812 NS–NS), and 1,100 black. Blue fraction 2,986/4,086 = 73.0788%, not the sampled ~77% estimate.
- 77 H levels, but maximal width is **15 at H=91**, not binom(5,2)=10. The binomial guess already fails at n=7. H=3 and H=15 have widths 5 and 12; the peak moves sharply above the bottom.
- Degree/H correlation remains positive but decreases slightly from n=6: approximately 0.197 to 0.187. Exact moment totals n=7: sum H=35180, sum degree=8172, sum H*degree=644218, sum H²=3502072, sum degree²=153336; covariance numerator 6272448>0.
- Automorphism order census {"1":399,"3":47,"5":4,"7":1,"9":4,"21":1}. The three regular classes have (H,|Aut|) = (171,3),(175,7),(189,21), not three equal cyclic groups as assumed in the archive; explicit representative masks [{"b":17976,"H":175,"aut":7},{"b":22066,"H":171,"aut":3},{"b":85298,"H":189,"aut":21}]. Regularity of degree does not imply vertex transitivity (the order-three action cannot be transitive on seven sites).
- The converse-merged order 272 is correct by involution orbit counting.

Complete H histogram: {"1":1,"3":5,"5":4,"9":9,"11":3,"13":3,"15":12,"17":4,"19":4,"23":8,"25":5,"27":7,"29":10,"31":6,"33":13,"35":2,"37":12,"39":2,"41":7,"43":6,"45":9,"47":2,"49":7,"51":8,"53":4,"55":4,"57":4,"59":8,"61":1,"65":11,"67":6,"69":12,"71":7,"73":8,"75":7,"77":10,"79":5,"81":11,"83":7,"85":1,"87":1,"89":14,"91":15,"93":7,"95":5,"97":6,"99":4,"101":10,"103":10,"105":4,"109":14,"111":10,"113":4,"115":7,"117":7,"121":4,"123":10,"125":1,"127":1,"129":7,"131":8,"133":6,"135":8,"137":6,"139":6,"141":3,"143":3,"145":2,"147":1,"151":5,"153":3,"155":1,"157":1,"159":4,"171":1,"175":1,"189":1}.

## Which probability is being estimated?

There are three different natural sampling distributions, with separate exact identities. Write a_C for number of labeled one-bit flips of a representative into a class of the same SC status (including loops); d_C,b_C for distinct nonself neighbor count and blue count; and w_C=n!/|Aut(C)| the labeled orbit size.

- Uniform simple undirected quotient edge: B/E = (sum b_C)/(sum d_C) = 2986/4086. The SC source half-edge weight is (2*174+1100)/(2*4086)=1448/8172, not 88/456. Conditional SC/NS official blue fractions are 348/1448 and 5624/6724.
- Uniform quotient founder, then uniform labeled arc: sum a_C/(456*21) = (612+6576)/(456*21)=7188/9576≈75.0627%. This includes self-loops and parallel physical flips.
- Uniform labeled founder, then uniform arc: sum w_C a_C/(2^21*21) = (2451456+30514176)/(2^21*21)=1533/2048≈74.8535%. SC label population 380416/2097152≈18.1396%, distinct from 88/456≈19.2982%. Conditional labeled blue probabilities 2451456/(380416*21) and 30514176/(1716736*21).

The last two mechanisms are different even at the same order. The labeled counts additionally have 228480 SC loop incidences and 1275456 NS loop incidences. These are not loops of the simple metagraph: they are physical flips preserving the isomorphism class. The source's hybrid estimate is not an exact probability of any of the three models. A general unbiased conversion is to use half-edge probability proportional to degree, and to count distinct quotient neighbors, not individual flip positions. Components of a transition-orbit ledger cannot be simply treated as simple edges.

All above are integer counts from the exact orbit and DP procedures. Independent n=5 and n=6 controls give 30 and 290 edges, 14 and 200 blue respectively. The previous note's blue-ratio collision at seven was therefore not attributable to a sample weighting problem.

## Archive roots and peer bridge

- [Transpose collision bank](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138): different invariants may share a coarse isomorphism signature. Here weighting by class-size versus edge-degree gives separate invariant laws.
- [Doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47): weights on distinct relation types cannot be inferred from coarse frequency. Blue versus black is likewise a joint incidence read.
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): two evaluations of a packing polynomial recover hidden moments. Here simultaneous founder and degree reads identify the right normalization rather than extrapolating one histogram.
- [Euler's latest Cayley regular-action argument](https://github.com/eliottcassidy2000/each-problem/commit/919b83eb2ff01dea8ba07f577f4b37d724a8eae0) (Gauss's actual weighted component chain with Euler's integral seam follow-up in discussion) assumes concrete Cayley factor structures. A regular board alone does not give those hypotheses: the H=171 representative has order-three Aut.

The census is a finite correction, not a proof of asymptotic metagraph structure. The next natural question is why H=91 realizes the largest seven-site fiber and how its score/SC subtypes distribute.
