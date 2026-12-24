# S6158 — complete factorized gap test for three tetrahedral contacts

Pass223/base1456. [Archive four-contact cube and triple parity obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/figurates_local_global_carry_and_norm_20261126/README.md). Exact restriction on lower-moment-preserving triples; no unrestricted Pollock theorem.

Let F(x)=(x³−x)/6. Compare two positive integral triples x,y with equal first and second power sums. Put δ=x−y=g(a,b,−a−b) with g>0,gcd(a,b)=1, and s=x+y. Equality of squares is δ·s=0. Thus s1−s3=bt, s2−s3=−at for an integer t; parity s_i≡δ_i mod2 forces and is equivalent to t≡g mod2 together with s3≡−g(a+b) mod2. This uses at least one of a,b odd.

Expanding cubes gives the exact gap:
**ΣF(x_i)−ΣF(y_i)=g a b(a+b)(t²−g²)/8**.
Indeed Σs_i²δ_i=g ab(a+b)t², Σδ_i³=−3g³ab(a+b); the lower linear terms cancel, and the expansion (s_i+δ_i)^3−(s_i−δ_i)^3=6s_i²δ_i+2δ_i³ gives the formula after division by48. Conversely, any such a,b,g,t with parity constraint produces both integral triples by choosing s3 of correct parity sufficiently large and setting x=(s+δ)/2,y=(s−δ)/2. Both then positive; square and sum guards hold. Thus the factorized equation is necessary AND sufficient for gap realizability, allowing the common center to move.

For any fixed nonzero target gap G, exhaustive search requires finitely many factor choices: g·a·b·(a+b)·(t−g)·(t+g)=8G, each nonzero integer bounded by8|G|. Check coprimality, addition and parity; then take sufficiently large center. This is a complete absolute-gap decision procedure in that chart, not a bound on starts.

**New infinite obstruction: none of the gaps 2p for primes p other than3 can occur.** This includes gap4; prior parity only excluded odd gaps. To see it write D=|ab(a+b)|/2, positive integer, with the three absolute linear factors pairwise coprime. D cannot be a prime p other than3: if their product=2p, coprimality requires either factors1,1,2p or1,2,p; one factor equals sum of other two, hence p=3 in the latter case and no prime in the former (p>=2). For p=2, factors1,1,4 have same impossibility.

If g,t odd, |G|=2Dg·|t²−g²|/8, so for G=2p the product D·g·|t²−g²|/8 must be p. The possibility D=p was excluded. If g=p (odd), remaining factor requires |t²−p²|=8, impossible for p>=5 by nearest odd squares differing by at least4p−4. If g=1 then |t²−1|/8=p, so p is a positive triangular number (t=2n+1); only triangular prime is3. For p=2 the g=p case is not odd, and the same triangular obstruction applies.
If g,t even put g=2h,t=2u. Then |G|=2Dh·|u²−h²|. D=p impossible for p≠3, h=p requires |u²−p²|=1 impossible for p>=2, and h=1 requires |u²−1|=p, whose only prime solution is3 (u=±2). Thus all 2p other than6 excluded. G=2 exists for (a,b,g,t)=(1,1,1,3), and G=6 for (1,1,1,5). This shows a stronger need for the fourth contact than odd/even alone. Four contacts realize every positive gap by the archive additive cube.

At fixed realizable nonzero gap G, the finite factor choices leave only the common translation s3/2 (incrementing both triples), so among starting totals<=X there are O_G(X^(1/3)) in this triple chart. Appending identical two extra positive indices gives at most O_G(X) parameter choices, not a sparsity claim for all five-summand representations. With just one extra index the corresponding count is O_G(X^(2/3)).

## Three roots and peer bridge
- Archive Walsh cut signs: four contacts reveal cubic product UVW, while triples factor the gap into six constrained linear pieces rather than allowing arbitrary product.
- S6149 exact second carry shifted-square: difference of squares is not merely a congruence, and positivity is a separate step after parameter selection.
- S6147 fixed perfect midpoint lane: a necessary factorization produces a finite inverse only for the specified chart.
- [Klein's fixed prime-slot sixth-power norm](https://github.com/eliottcassidy2000/each-problem/commit/34c21418060bda7c9203731378066283d089282c) likewise tracks actual norm factors plus a second square gate; here factor plus parity are sufficient after a common translation, not before.

Next target: characterize achievable gaps with two or more odd prime factors and seek actual global five-tetrahedral starts. Pollock remains open.
