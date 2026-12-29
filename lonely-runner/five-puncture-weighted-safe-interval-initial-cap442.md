# Weighted safe intervals sharpen the five-puncture initial cap

Extends [Gauss's four-puncture exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798517659059569) and [sharp single-interval discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/b7a7f441caca6c2256603640b93cbfc61b1b21be). For h=14/183, six unknown outsiders and a retained core of seven sites from [1,12], the single-longest-interval height cap is at most 490. A weighted joint phase bound reduces the maximum initial cap to 442. This does not complete five-puncture enumeration.

Let F(r)=integral_0^r (1_{||t||<h}-2h)dt, periodic, 0<=r<1. It is (1-2h)r for r<=h, h-2hr for h<=r<=1-h, and (1-2h)(r-1) for r>=1-h. For each retained safe interval I=[a,b], exact bad mass of speed v is 2h|I|+[F(vb)-F(va)]/v. Given nonnegative weights w_I, set L=sum w_I |I|, D*=max over residues v modulo the lcm of rational endpoint denominators of sum w_I[F(vb)-F(va)]. If all I are covered by l unknown speeds, sum the covering inequalities weighted by w_I. Then
```
min unknown <= l D*/[(1-2hl)L].
```
Since this is a single joint maximum, it keeps alignment correlations between distinct endpoints. Equal weighting of the entire safe set did not improve any of the 792 initial cores (even using exact max via CRT); a carefully weighted pair does.

Use Q=183*lcm(retained core), scale endpoints to integers, and choose two safe intervals A,B (one representative before half-period of each mirrored pair) of integer lengths LA,LB. For weights q,1 let Fnum on denominator d be 155x when 183x<=14d, 14d-28x in the middle, or 155(x-d) when 183x>=169d. Then max weighted discrepancy numerator Z is the maximum over v modulo lcm of the four endpoint denominators of
```
q*[Fnum(v*bA,d_bA)*Q/d_bA - Fnum(v*aA,d_aA)*Q/d_aA]
 + [same difference for B],
```
where arguments are first reduced modulo their denominators and the endpoint fractions are in lowest terms. Since l=6 and 183-28l=15, cap=floor(6Z/[15(q LA+LB)]). All arithmetic exact within the examined size.

Replay:
1. Enumerate all binom(12,7)=792 retained cores C. Starting [0,Q], intersect their safe interval unions [(183j+14)Q/(183v),(183j+169)Q/(183v)] for 0<=j<v.
2. Single-interval cap is floor(6*28*155*Q/(183*15*Lmax)). Its maximum is 490. Only 16 cores have cap>=400.
3. For those cores sort intervals with a<Q/2 by descending length, stable by original order. For i=0,1,2 (or fewer if needed), j=i+1,...,6 (within range), and integer q=1,...,5 compute the literal joint maximum over v residues by the formula above. Keep minimum cap, also allowing single-longest bound.

The 16 caps before and after, in descending old-cap order, are
```
490 ->426
450 ->442,408,408,408,408
435 ->429,435,405,405,405
408 ->356,348,367,367
401 ->398
```
The largest core before pruning is {1,2,6,7,8,9,10}, Q=461160. Use A=[159600,168525]/Q, B=[35280,42588]/Q, weights 4,1; residue period 21960; exact Z=45807552 gives cap 426. All remaining cores had old cap below400, so the universal initial cap is now at most442. This result only prices the first outsider. If applied recursively with updated rational intervals it remains a rigorous cut, but no recursive census for five punctures is claimed. The endpoint joint max can be treated as a small linear-programming separation problem to improve the weights further.
