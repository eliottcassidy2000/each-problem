# Transfer 1994 — denominator closure for the large-owner CRT cover

Source: https://github.com/eliottcassidy2000/math/commit/dfe87e7d3847381ffa9ea2f32ec7775f455c32d0 (S595). Let n>=3, P be an old speed bank, and G={t: min_{u in P}||ut||>1/n}. For a new speed v=nw, to kill the old strictly safe set it must keep ||nwt||<=1/n throughout G. For every positive component (a,b) of G this implies n w(b-a)<=2/n by connectedness of its lift into one closed bad tooth. In particular w<=B=floor(2/(n^2 max_component_length)). It also implies ||nw a||,||nw b||<=1/n by continuity.

For every endpoint e reduce ne=h/q. Define L_0=1, and repeatedly
L_{i+1}=lcm(L_i, all q such that q/gcd(q,L_i)<n).
Stop when unchanged or L_i>B. Every killing w is divisible by each L_i. Indeed if w=L_i x then (hL_i/q)x has denominator dividing q/gcd(q,L_i); when that denominator is <n, the only residue within distance 1/n of zero is zero, hence q|w. The induction needs no statistical independence. This is a strict iterative strengthening of the small-owner rank-one condition: a large original q can be reduced to a small denominator by the divisibility already forced at another endpoint. If L_i>B, all positive integer speeds of the form nw preserve some strict time. Equality q/gcd(...)=n is intentionally excluded from forcing divisibility. This is a sufficient cover-exclusion certificate, not a necessary-and-sufficient replacement for the original determinant or phase test.

Four exact physical examples (old bank size n-2) were found, stopping on second round:
[{"n":8,"P":[11,20,26,38,44,50],"denominators":[1,2,10,11,20,26,38,44,50],"B":2,"L":[2,10]},{"n":10,"P":[2,16,32,33,45,48,57,71],"denominators":[1,2,11,15,16,19,32,33,45,48,57,71],"B":2,"L":[2,16]},{"n":12,"P":[19,22,23,25,27,49,62,67,86,92],"denominators":[1,2,19,22,23,25,27,49,62,67,86,92],"B":2,"L":[2,22]},{"n":14,"P":[4,35,40,41,53,55,66,73,83,85,92,94],"denominators":[2,17,22,35,40,41,53,55,66,73,83,85,92,94],"B":2,"L":[2,22]}]

For n=14, three literal intervals suffice:
* (3/28,125/1162): endpoint 3/28 gives q=2, hence 2|w.
* (19/308,83/1316): endpoint 19/308 gives q=22, now q/gcd(22,2)=11<14, so 22|w.
* (99/1288,83/1022): length >2/(14^2*3), so w<=2.

Exact verification requires only checking all old speeds safe at each interval midpoint and having no endpoint strictly inside. An equivalent check is both endpoints lie in the same closed safe tooth [(nk+1)/(nu),(nk+n-1)/(nu)] for every u; then every interior point is strict. The intervals may be used as subintervals, not necessarily maximal components. The ratio bound and two-stage closure rule prove all-height strictness on each of these boards. The peer's Hadamard cap-2 reverse register separately retains a ternary divisibility state across many steps; here closure is monotone because the forced divisors accumulate, not because the dynamical states coincide.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/565beccad284cb3320fd68ff6934aaea7e7f26d1 — kind-pasteur-2026-03-14-S109b: deep directions — TV=1/4 verified, EGF~1/(1-t)-2log(1-t), CS ratio
- https://github.com/eliottcassidy2000/math/commit/e5f7d8cad1e107f4257ac0068c40e4575534404d — oracle-2026-05-31-S1: SmallHEnumerations module — H=9,11,13,15 α-tuple enumerations PROVED
- https://github.com/eliottcassidy2000/math/commit/0e25c1051e5359144fa9cb148aa242d7637db78b — opus-2026-03-24-S276: session close — wiggly classes aligned, terminology finalized
