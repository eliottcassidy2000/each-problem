# Completed local split-conic sieve and a genuine global Pell obstruction

Extends [Euler's no-local-quartic observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798516701591739) and [binary Redei ray sieve](https://github.com/eliottcassidy2000/each-problem/commit/13bc8ef3bbfffd1fcd1ce5ada0bd895f33e978c9). Let D=d f² with d squarefree, K=prod p^ceil(e/2) over p^e||a, and split d=d1 d2. A physical shifted square requires odd u,v with d2 v²-d1 u²=2 and fK | uv. The previous sieve used p|a but must also price p|f.

**Exact local criterion for a fixed split.** The following are necessary AND sufficient for a solution in every Z_p with odd u,v at p=2 and fK | uv locally:
- d2-d1≡2 mod8.
- For p|d1, (2d2/p)=1; for p|d2, (-2d1/p)=1.
- For each odd p|fK with p not dividing d and (-d/p)=1, require (2d2/p)=1.

Necessity of the last row: p|uv, and one of 2d2 or -2d1 must be a square unit modulo p. Their product has character (-d/p); if it is +1 they are equal, so impose one. If it is -1 exactly one is a square. This gives new linear rows at p|f,p not dividing d. It reduces to the previous a-prime rows when p|a,p!=3.

Sufficiency: at p=2 choose u=1; the target (2+d1)/d2 is a 2-adic unit congruent 1 mod8, and has an odd square root. At a prime dividing d1 choose u=0 and solve v²=2/d2 by Hensel; if p|d2 use v=0 instead. At p|fK away from d, use whichever of u=0 or v=0 gives the required square unit, satisfying the full p-power divisibility automatically. At all remaining odd p, the two sets d2 v² and 2+d1 u² in F_p both have (p+1)/2 elements, so intersect. Such a solution is nonsingular because p∤2d, and lifts. For every finite modulus one may choose positive integral representatives of the local solution by CRT (the divisibility fK|uv can be included in the modulus). Hence this is the complete congruence sieve on this specific two-variable split equation. No stronger purely local condition on u,v can exclude a surviving split.

Refined exact census for coprime odd 0<b<a<=999: of 23,937 rays surviving the prior a-prime rows, 23,457 survive the new rows. The split count goes 29,894 to 29,335. Example (a,b)=(15,11),D=147,d=3 passes earlier rows but f=7 supplies the failure (6/7)=-1.

**Global failure despite all local solutions.** For (a,b)=(27,23), D=579=3*193,f=1,K=9. The split d1=1,d2=579 passes every condition above: d2-d1=578≡2 mod8; at 3 and 193 the required character is (-2/p)=1; no extra fK prime away from d. Yet the fundamental positive Pell unit is 385+16 sqrt579 (check y²=1+579g² for 1<=g<=16, first square at 16). Its even coefficient means every positive Pell unit has even coefficient, so no odd g exists. Thus even complete local split solvability does not prove physical realizability, and a further residue row solely on this conic cannot eliminate this ray. A genuine quartic refinement must use a global condition, e.g. a marked norm generator or the fundamental unit. This example makes the local/global cutoff explicit.
