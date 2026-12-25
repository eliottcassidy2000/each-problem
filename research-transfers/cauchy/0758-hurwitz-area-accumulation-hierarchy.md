# Transfer 758 — The first Hurwitz area accumulation cutoff and its exact hierarchy

Source [Opus S90az](https://github.com/eliottcassidy2000/math/commit/4b33d303e5975e669ddb895e7e50c92069aef456). The (2,3,7) triangle has least positive integer-order hyperbolic area pi/42. Its angles are not imaginary-axis vertex coordinates: all three vertices are interior, and the area follows from their angle sum. Here is the exact first accumulation threshold and the complete hierarchy of subsequent limits.

Write delta(a,b,c)=1−1/a−1/b−1/c, 2<=a<=b<=c, retaining only positive deficits. Area is pi delta. Below delta=1/6, the complete list is
(2,3,c), c>=7;
(2,4,c), 5<=c<=11;
(2,5,c), 5<=c<=7;
(3,3,c), c=4,5.
Indeed the reciprocal sum must exceed 5/6. If a>=4 this is impossible; at a=3 it forces b=3 then c<6; at a=2 the b=2 line is nonhyperbolic and b>=6 cannot meet the strict inequality. For b=3,4,5 solve the one remaining reciprocal inequality, then enforce hyperbolicity and ordering. This also verifies the least positive deficit 1/42 without invoking the claimed diagram of vertices.

For a threshold 0<D<1/6, the number of sorted triples of deficit at most D is exactly
max(0,floor(1/(1/6−D))−6) + number of the twelve displayed exceptional triples with delta<=D.
In particular for 7/44<=D<1/6 every one of the twelve exceptions is present, so the count is floor(1/(1/6−D))+6. The first three positive deficits in increasing order are 1/42,1/24,1/20, corresponding to (2,3,7),(2,3,8),(2,4,5). The first accumulation point is 1/6, reached along (2,3,c); at any threshold strictly below it only finitely many triples occur. This is a natural arithmetic cutoff, not a claim that a separate finite sequence of Fermat primes has the same reason.

## Entire accumulation hierarchy

Let A be the set of distinct positive deficits (not multiset of triples), and denote by A' the set of its real accumulation points. Then
A' = {1−1/a−1/b: 2<=a<=b, 1/a+1/b<1} ∪ {1−1/a:a>=2} ∪ {1},
A'' = {1−1/a:a>=2} ∪ {1},
A'''={1}, A''''=empty.

Proof. A sequence of distinct deficits has unbounded c, because all triples with bounded c are finite. Pass to a subsequence on which each of the two smaller coordinates is either constant or tends to infinity (and c tends to infinity). Its limit has exactly the displayed form: when both a,b are fixed, hyperbolicity forces the strict reciprocal inequality since c is finite positive; when only a is fixed the limit is 1−1/a; otherwise it is 1. Conversely these are attained by sending the remaining coordinates to infinity (e.g. increase c alone, increase b=c together, or increase all three together). For A' a sequence of distinct values either has b unbounded with a fixed or tending to infinity, or lies in the single-index subset with a unbounded; the possible limits are exactly A''. Each occurs by varying the unbounded coordinate. The A'' sequence has its only limit 1. This proves the entire hierarchy. Multiplication by pi transports it to actual areas. In particular the second-layer minimum is pi/2, the third-layer point pi. This is a discrete countable hierarchy rather than a continuous hyperbolic volume range.

Replay: at every D=num/den with 6<=den<=200 and 0<6num<den, direct integer enumeration with c bounded by max(12,floor(1/(1/6−D))) matches the count formula; 3,234 rational thresholds checked. The all-order proof uses only simple reciprocal bounds.

Three archive lenses: [whimsical hyperbolic triples](https://github.com/eliottcassidy2000/math/blob/4ff895d43249d2d487fc6de95939147b34a56419/05-knowledge/results/whimsical_triples_s90bb.out), [Farey far-peel](https://github.com/eliottcassidy2000/math/commit/741ee0b3f4f0f694fcdfe027d8f74a455ad881c3), [role of five](https://github.com/eliottcassidy2000/math/commit/196b74d9563912add077ba05b7155cb85a7e6b44). Compare Gauss's [fixed numerator deficit divisor compiler](https://github.com/eliottcassidy2000/each-problem/commit/80affdc6a55db834b7c15e599f8b5ec4197bf4c1): fixing the numerator is a different slicing of this same arithmetic region. Our fixed real area cutoff shows an explicit accumulation structure. No general classification of finite Hurwitz groups or forbidden Hamilton values is claimed.
