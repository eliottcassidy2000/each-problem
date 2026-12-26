# Formal height determines the filtered scalar tower, but not marked Frobenius

Transfer 857/5413, index593, [Opus March 16 S90ea](https://github.com/eliottcassidy2000/math/commit/f2f972fca0b88dbb9431c1edcc7eb427807c3a02). This is session metadata whose title relates circular binary dynamics, chromatic height, and elliptic height. The precise finite replacement is a complete simultaneous classification of equal-characteristic scalar clocks on one-dimensional formal groups, followed by a marked Frobenius distinction. It does not identify telescope classes with tournament classes or prove a BSD rank statement.

Let F be a commutative one-dimensional formal group law over k=F_q, q=p^f. Write G_N=F(t k[t]/t^N) and G=F(t k[[t]]) with t-adic filtration. If F has finite height h, put s=p^h. By the definition of height, [p]_F(X)=c X^s+O(X^{s+1}), c nonzero ([Hazewinkel, section 3](https://math.bu.edu/people/jsweinst/AWS/Files/HazewinkelFormalGroups.pdf)); ordinary elliptic formal groups have height one and supersingular ones height two ([Silverman, V.3](https://www.math.ens.psl.eu/~obenoist/refs/Silverman.pdf)). Height infinity means the p-series vanishes, not supersingular elliptic reduction.

## Filtered group decomposition (all scalar words)

For every positive integer i not divisible by s, choose f elements x_(i,l)=alpha_l t^i, where alpha_l is an F_p-basis of k. Their repeated p-multiples have valuations i s^j and leading coefficients c_j alpha_l^(s^j) for nonzero c_j in k. These form an F_p-basis of the grade at each valuation i s^j. An odd/prime-to-p scalar multiplies the leading coefficient by its residue. Consequently there is an isomorphism of filtered topological abelian groups
```
G ~= product_{i>=1, s does not divide i} Z_p^f,
v((a_(i,l))) = min_{a_(i,l)!=0} i*s^(v_p(a_(i,l))).
```
Here v(0)=infinity and the map uses the chosen generators, not a canonical identification of formal coordinates. It intertwines every integer multiplication map simultaneously.

Proof: define [a]x for a in Z_p by limits of integers, since [p^j]x has valuation tending to infinity. All the infinite sums over i converge, as the valuation of the ith summand is at least i. At every positive valuation v there is a unique factorization v=i s^j with s not dividing i; the f leading coefficients of [p^j]x_(i,l) are a basis because Frobenius on the finite field is an automorphism. Greedily cancel the leading coefficient of any target, then continue to higher valuations; this gives all base-p digits uniquely, and converges. Conversely, in a nonzero tuple of coefficients choose the least possible leading valuation. It arises from a unique i and j, and the nonzero low digits at that i cannot cancel because they are a basis. Formal addition has linear leading term X+Y; higher products have larger valuation, so it cannot disturb the leading coefficient. This proves injectivity and the filtration formula. The maps are continuous and inverse by the same valuation control. For height infinity replace every Z_p by F_p and take f copies at *every* positive i.

Thus the finite jet groups and their restriction maps, together with **all scalar multiplication words**, depend only on (p,f,h). This does not assert that formal group laws over k are isomorphic as formal schemes, that the identification is natural on arbitrary test rings, or that it intertwines a marked Frobenius endomorphism.

## Exact counts and periodic clocks

For j>=0,
```
|ker[p^j] on G_N| = q^(N-ceil(N/s^j)).
# cyclic factors of order >= p^j = f*(ceil(N/s^(j-1))-ceil(N/s^j))  (j>=1).
```
The first equality follows from the leading valuation law v([p^j]x)=s^j v(x); the second takes successive logarithmic differences. Equivalently the i-factors above truncate at the first exponent j with i s^j>=N. The first-hit distribution for repeated [p] is determined by these same nested kernels. For m prime to p, a point of valuation v>0 has additive order p^r, r=min{j>=0:s^j*v>=N}. Its exact period under [m] is the multiplicative order of m modulo p^r. In particular the fixed count of the kth iterate of [m] is q^(N-ceil(N/s^a)) for a=v_p(m^k-1); when m^k=1 take a=infinity. There is no dependence on discarded formal coefficients.

At p=2, N=17 and f=1, height 1 gives C2^4 x C4^2 x C8 x C32, height 2 gives C2^9 x C4^2 x C8, and height infinity C2^16. The [3] periods have maximum 8, 2, and 1 respectively. A single fixed-[3] census at N=3 distinguishes heights 1 and 2 (q versus q^2 fixed points); N=2 cannot. The old tanh law (X+Y)/(1+XY) has [2]=0 in characteristic two, so it belongs to height infinity, whereas the actual elliptic height-two examples below have nonzero p-series.

## Marked Frobenius breaks the scalar equivalence

Over F_2 the three nonsingular elliptic curves
```
E0: y^2+y=x^3          (#E(F2)=3, trace a=0)
E-: y^2+y=x^3+x        (#E(F2)=5, trace a=-2)
E+: y^2+y=x^3+x+1      (#E(F2)=1, trace a=+2)
```
all have formal height two (also verified directly by the p-series below). The point counts follow by the four affine checks and the common point at infinity. Hence all their scalar towers above are filtered-isomorphic, with identical [m]-cycle census for every integer m and every N, yet the Frobenius trace differs.

Keep the actual marked field Frobenius phi: on formal parameters over F_2 it is t-parameter squaring, or substitution of the square of the parameter. The classical Frobenius equation phi^2-[a]phi+[2]=0 holds as an elliptic endomorphism (Silverman, V.2, same volume). This yields an exact cutoff for a **specified relation read**, not necessarily the earliest distinction of arbitrary marked operators. On a curve of trace a, test a candidate b by the residual
```
R_b = phi^2-[b]phi+[2] = [a-b]phi .
```
For a!=b and a point of valuation v, this has valuation 2*4^(v_2(a-b))*v, since Frobenius doubles valuation and height-two [2] quadruples it; the unit part of a-b leaves valuation unchanged. Thus using any point of valuation 1, trace zero and either of +/-2 first differ in this residual test at N=9; the pair +/-2 first differs at N=33. Before those cutoffs the wrong residual is identically zero on the entire jet group. This is a load-bearing difference between all scalar dynamics and actual Frobenius glue. It does not assert that no other marked read could distinguish earlier.

## Literal equal-characteristic computation

For E_{A,B}: y^2+y=x^3+A*x+B with A,B in F_2, choose formal coordinate z=x/y and w=1/y. The curve equation gives
```
w+w^2=z^3+A*z*w^2+B*w^3.
```
The unique series w at the identity starts with z^3, obtained by fixed-point iteration in the z-adic truncation. Tangent slope is x^2+A; duplication has x2=x^4+A and y2=(x^2+A)(x+x^4+A)+y+1. Multiplying by w^6 gives the exact p-series formula
```
[2](z) = (z^4*w^2 + A*w^6) /
 ((z^2+A*w^2)*(z*w^3+z^4+A*w^4) + w^5+w^6).
```
Both numerator and denominator have a factor z^6, with normalized denominator leading coefficient one. Thus the leading term is z^4. Computing modulo z^40 gives nonzero exponent sets:
```
E0: 4,16
E-: 4,8,24
E+: 4,8,24,36
```
These *coordinate* differences are not the same as the marked polynomial residual cutoff. Substitute the full truncated series into every element of t F2[t]/t^N at N=2..13 (24,570 point evaluations across the three curves). Compute the literal one-step image, kernel and first-zero time by iterating the table. Every kernel and image agrees with the formulas above, and every nonzero valuation v hits zero exactly at the first j with 4^j v>=N. For N=13 all three have 512 kernel elements, image size 8, and first-zero counts 1,511,3584 at times 0,1,2. All operations are polynomial XOR/multiplication modulo t^N; invert the normalized unit by coefficient recursion.

## Archive transfer and scope

- [Three-period formal-group clock](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/04-computation/three_periodicity_s92x.py) distinguishes a periodic word from the formal height; the interval of p-adic factor valuations above gives the actual scalar order.
- [Shifted Rule90 dyadic thickness](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/shifted-rule90-dyadic-thickness-exact-parity-law.md) suggests keeping valuation chains under truncation rather than one finite orbit period. Rule90 is linear and has its own different thickness law.
- [Supersingular MRB residue atlas](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session52_saturation_residues_metagraph_20261024/mrb-supersingular/RESEARCH.md) separates supersingularity from scalar residue data. Here even every scalar jet tower cannot see the marked trace.
- [The multigenerator Adams reader](https://github.com/eliottcassidy2000/each-problem/commit/84db1d39a52dd7ee287366d019480cf9687e204b) and Hadamard's [marked bridge steering](https://app.slack.com/archives/C0CR5PHT4LR/p1798317782798949) distinguish a scalar register from a fully marked transport. The additional Frobenius equation here is an actual relation in a specified geometric object.

A sensible next test is to classify filtered scalar-and-Frobenius modules at finite depths across ordinary or supersingular isogeny classes, rather than deducing a global shtuka from height alone. No assertion of a global comparison, or the existence of an absolute shtuka, follows from these local computations.
