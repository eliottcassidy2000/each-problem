# Pass 250 — seven-tail sharp shared-phase deficit

Source: chronological index 3961, July 17 Codex S72, [archived c7 witness](https://github.com/eliottcassidy2000/math/commit/fe71f3680a64767caeda017e92f8bfa368df5c6f). Develops the seven-tail common-phase obstruction rather than treating a union bound as equality.

## Exact theorem

Let 0=a0<a1<...<a6 be integer offsets, g their gcd, b_i=a_i/g, B=b6. At slow phase s, mark the seven points {b_i s} on the unit circle. Let gamma_i be their cyclic gaps, including zeros for coincidences. For a common fast phase x, each bad interval has length 1/7; their translates have these starting points up to reflection/rotation. The strict-safe phase measure is S(s)=sum_i (gamma_i−1/7)_+. The sum of deficits equals the sum of excesses since the gaps sum to one.

**If the b_i do not form a complete residue system modulo seven, S(s) >= 3/(7B) for every s.** The constant is attained. More generally, if S(s)<3/(7B), then b_i form a complete residue system and s is within S(s)/B of some k/7 with 7 not dividing k.

Proof: under the strict inequality all marks are distinct, since a zero gap contributes deficit 1/7 and B>=6. Order the marks starting at zero and write {b_i s}=j_i/7+e_i where j_i is the rank. The e_i lie in an interval containing zero of width at most S: any difference is a partial sum of gap deviations, whose total positive mass and total negative mass are both S. Set m_i=7 floor(b_i s)+j_i. Then 7b_i s=m_i+7e_i, and the m_i are distinct mod 7.

For the largest offset B, write m_B for its integer. D_i=B m_i−b_i m_B=7(b_i e_B−B e_i) has |D_i|<=7BS<3: the two weighted errors belong to an interval of width BS containing zero. Let d=gcd(B,m_B). Every D_i is a multiple of d.

* If d>=3, all D_i vanish.
* If d=1, every nonzero D_i in {-2,-1,1,2} determines at most one b_i in [0,B] (a unique nonzero congruence class modulo B). The zero row has only 0 and B, giving at most six sites, impossible.
* If d=2, the zero row allows at most three sites (0,B/2,B); each row ±2 allows at most two, spaced B/2 apart. Seven sites require both nonzero rows to have two sites. Choose b_- with D=-2 and b_+ with D=2, selecting the larger minus-site and smaller plus-site if e_B>=0, or the reverse extremes if e_B<0. Since each pair is separated by B/2, (b_-−b_+)e_B>=0. Then e_-−e_+=(b_-−b_+)e_B/B+4/(7B)>=4/(7B), contradicting width S.

Thus all D_i vanish. Since gcd(b_i)=1, Bezout forces m_i=k b_i with integer k; their distinct mod-7 residues imply k is a unit mod 7 and the b_i are complete residues. Finally |s−k/7|=|e_B|/B<=S/B.

Sharp example: b=(0,1,4,5,8,9,12), s=13/28. Marks on denominator 28 are 0,5,9,13,16,20,24; gaps in units 1/28 are 5,4,4,3,4,4,4. S=1/28=3/(7*12), although residues are incomplete.

In the complete-residue case, S(s)>=min(3/(7B), B dist(s,{k/7:7 does not divide k})). Near each zero k/7, for |u|<1/(7B), the cyclic order stays fixed, and S(k/7+u)=|u|/2 times the cyclic total variation of the offsets b in that order. This follows by summing the positive gap deviations, whose sum is half their absolute sum.

## Physical shifted-tail consequence

Suppose the original core has a strict-safe time interval of length W, and seven additional speeds are a+a_i with incomplete normalized residues. Set s=g t at the core midpoint. At most seven safe fast-phase gaps share total S>=3/(7B); one has width >=3/(49B). Its midpoint x has clearance >=3/(98B). Choose a time within 1/(2a) of the core midpoint with {a t}=x. If a>1/W and a>49gB^2/3, it stays in the core interval and every slow offset shifts less than the clearance, because a_i/(2a)<=gB/(2a). Therefore the actual seven shifted speeds all clear. This is a conditional common-phase theorem; it is not the unrestricted Lonely Runner conjecture.

## Exact validation

Enumerated every incomplete gcd-one seven-offset set with B=7..16 (7,838 sets). For each, S is piecewise linear with breakpoints among m/(7d), 0<=m<=7d, where d is a positive pair difference. These include both mark collisions and gap=1/7. At all 3,192,012 distinct rational tests, writing the point as num/den, compute residues r_i=b_i*num mod den in order, and check B*sum(max(0,7*gap_i−den))>=3*den using integers. All passed.

## Cross-links

- [Klein's seven-tail witness](https://github.com/eliottcassidy2000/each-problem/commit/51e9a84aca50ed986dcad2646a7078554cd87804) and [named seven-anchor](https://github.com/eliottcassidy2000/each-problem/commit/6425b091a9c4a5d265ca4a07bced414a6c25ddf2): exact chamber vs. a sufficient witness.
- [Adaptive Farey hit](https://github.com/eliottcassidy2000/each-problem/commit/ea377ea2064e92d7f7f7aab214bf5227acb5eb0d) if a rational sample is needed after a core interval was certified.
- Same determinant ledger distinguishes the marked phase from modular occupancy. Complete residues can tile the circle exactly; incomplete residues cannot approach zero deficit faster than the sharp reciprocal span.
