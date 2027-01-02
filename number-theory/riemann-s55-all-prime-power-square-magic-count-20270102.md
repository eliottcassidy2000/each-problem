# S55: exact square-magic counts over every odd prime-power ring
Transfer 1121/5047; pinned math 7aa86d85a019c1b5744e217af7c38e608234b470, actual S55 navigation and README, SYNTHESIS, weighted-crt/THEOREM, audit-weighted-density/AUDIT, carry-lattice/PROOF, prime-power-counts/PROOF, density-bridge/PROOF read. The source supplies exact p=2,3 distinct series and general content descent, but not the p>=5 mixed-primitive counts. We extend those counts, not integer magic-square existence.

## 1. Primitive zero strata
Write the nine cells as c+s u+t v for (s,t) in {-1,0,1}² (with the standard magic position permutation). For p>=5 define B_z to count nonzero parameter triples mod p with all entries square residues and exactly z zero cells. Only z=0,1,2,3 occur: the zero cells are intersections of an affine line with the coefficient grid (or no zeros). All nonzero 3-row determinants of (1,s,t) are at most 4 in absolute value, so the rank over F_p and over Q agrees on every subset; likewise the nonzero 2-row minors are units at p. A zero stratum with z=1 has rank1; z=2 rank2; z=3 is a literal three-point line with middle point the midpoint. In the latter stratum the three zero forms are a genuine three-term AP, not three independent lifts. The all-zero stratum has rank3.

Let S_k count individual square values mod p^k, A_{r,k} count pairs (c,d) whose c+j d are square for |j|<=(r-1)/2, for r=3,5,7, and T_k count square magic arrays allowing repetitions. At k=0 set S_0=A_{r,0}=T_0=1. For k>=2 and V=p^(k-1):
S_k=(p-1)V/2+S_{k-2}.
T_k=B_0 V³+B_1 V² S_{k-2}+B_2 V S_{k-2}²+B_3 V A_{3,k-2}+T_{k-2}.
T_1=1+sum B_z.

Proof: nonzero square residues lift freely (ordinary Hensel). Every zero cell is divisible by p² in a square lift. Complete a basis of one or two independent zero forms to a p-adic invertible 3-coordinate system. Each unrestricted coordinate has V choices. Exactly one zero form has S_{k-2} choices in p² times the lower ring. Two independent zero forms have their own square choices. Three collinear forms are constrained to a three-term AP, so their choices are exactly A_{3,k-2}. For all cells zero divide the entire magic grid by p² using the source's content identity. This gives an exact finite local compiler, no prime-independence approximation.

## 2. The AP bank
For each r in {3,5,7}, let C_{r,0},C_{r,1} count primitive (c,d) mod p that satisfy the AP squares, with zero or one zero term. If p>=7 distinct j are distinct mod p and at most one can vanish unless c=d=0. At p=5, r=3 works identically; for r=5 or7 a nonzero step covers F5, impossible since it includes nonsquares, so all permitted primitive pairs have d=0 and nonzero square c (zero count 0). Hence uniformly
A_{r,k}=C_{r,0} V²+C_{r,1} V S_{k-2}+A_{r,k-2}, k>=2,
A_{r,1}=1+C_{r,0}+C_{r,1}.
For r=3, the elementary character evaluation gives
C_{3,0}=(p−1)/2 * [(p−chi(-1))/4 −(1+chi(2))/2],
C_{3,1}=(p−1)/2 * (2*[chi(2)=1]+[chi(-1)=1]).
This follows by scaling the middle nonzero square to 1, counting the two nonzero square ends (source quadratic identity); a zero at an end requires chi(2)=1, a zero at the middle requires chi(-1)=1.

## 3. EXACT distinct-value correction
The source eight collision lines u=0, v=0, v=±u, v=±2u, v=±u/2 give respectively 2 three-term, 2 five-term, and 4 seven-term AP restrictions. For p>=7 all eight slopes are pairwise transverse (nonzero determinant ≤5). Any two collision lines meet in the constant array, so
N_p(k)=T_k−2A_{3,k}−2A_{5,k}−4A_{7,k}+7S_k.
At p=5 exactly two pairs of lines coalesce modulo p: v=2u with v=−u/2, and v=−2u with v=u/2. Each actual pair intersection is the AP7 bank with 5d=0. Call its count R_k. R_0=1,R_1=3 and R_k=5*(p−1)V/2+R_{k-2} for k>=2, p=5: unit centers admit every one of the five allowed steps; all other valid arrays divide by p² (at k=2 only the zero center and step survive). Across the six groups every intersection is constant, so
N_5(k)=T_k−2A_{3,k}−2A_{5,k}−4A_{7,k}+2R_k+5S_k.
The count N_p(0)=0 follows from both formulas as well. This supplies exact distinct-value counts at EVERY odd prime power, when combined with the original p=3 result. All sequences have rational generating functions; for p>=5 the common denominator divides (1-z²)(1-p²z²)(1-p⁴z²)(1-p³z), since S is a linear combination of p^k and parity constants, AP counts of p^(2k), ±p^k and parity constants, and T's driving terms are p^(3k), ±p^(2k), ±p^k. The two-step recurrences fix all boundary terms; no interpolation.

## 4. Density and replay
As k→infinity put s=lim S_k/p^k=p/[2(p+1)], a=lim A_{3,k}/p^(2k)=(C_{3,0}/p²+C_{3,1}s/p³)/(1-p^-4). All collision corrections have O(p^(2k)) entries, so distinct and repeated normalized limits agree:
lim N_p(k)/p^(3k)=(B_0/p³+B_1 s/p⁴+B_2 s²/p⁵+B_3 a/p⁵)/(1-p^-6).
For p=5,7,11,23,29 respectively this is 18125/1124928, 551887/62745600, 6655/354312, 16870774367/2054199813120, 1147282949/152954568000.
Base tuples B for p=5,7,11,13,17,19,23,29,31:
(2,0,0,4),(3,0,0,12),(25,0,0,0),(30,0,0,12),(40,0,0,64),(81,0,0,0),(99,44,0,44),(182,56,0,28),(195,0,0,60).
Independent C++ square-pivot enumeration at all 17 prime powers <=400 for those nine primes (k<=3): all S, AP3/5/7, T and distinct counts match the recurrences and collision formula. Examples N_5(3)=22200, N_7(3)=299880, N_11(2)=26400, N_13(2)=54288, N_17(2)=169728, N_19(2)=504792, N_29(1)=56. The finite checks supplement the proof. Actual prime-power arrays are local residue values, not integer-square or faithful no-wrap lifts.

## 5. Connections
Three archive lenses: https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005 (residue-tree Smith defects), https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249 (rank versus integral gluing), https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8 (shared valuation). In the actual coefficient grid the third collinear zero is an AP constraint, while the exceptional slope intersection at p5 needs its literal shared valuation. This resembles Gauss's p-power ghost tariff (Slack p1798903203879709) in preserving precisely the depth discarded by a field-only observer. It is an explicit rank-2/rank-3 transition but not a proof of integer magic squares or a new Moore-graph theorem.
