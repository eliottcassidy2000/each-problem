# Observer-translation tomography: rational shear profiles and the invisible central runner

Chronological transfer 2562, [actual S41](https://github.com/eliottcassidy2000/math/commit/e1f0fa77720e8a3769b85a92df4ed01ababcd54b) proposes three observer levels. Translation and scale invariance alone do not order arbitrary statistics by information: they prescribe different fibers. The anchored physical problem requires the actual metric region. We give a finite-exact observer for the entire translation-ray mass profile, and a structural example of information it necessarily loses.

## 1. All rational-threshold finite banks have a rational shear profile

Fix a finite distinct integer offset set S of size k, and rational threshold lambda=u/v in (0,1/2). Let Q(S)={(t,y) in the two-torus: ||y+s t||>=lambda for all s in S}. For integer a with every a+s>0, define F_S(a)=measure{t: (t,a t) belongs to Q(S)}. Let L=v*lcm(nonzero absolute speeds in S and nonzero absolute pair differences), empty lcm=1. This need not be the minimal period.

The [moving-endpoint identity](https://github.com/eliottcassidy2000/each-problem/commit/b50371b5b68cb74ed2dd6b33a0f24e17b39d1628) holds without the consecutive restriction: all boundary lines y=+/-lambda-s*t mod1 have slopes -s; crossings and seam wraps occur at rational knots with denominators dividing L. On each t-cell, decompose the safe section into intervals with these affine endpoints. Artificial endpoints at y=0 and1 occur in canceling pairs by circle periodicity (the same Bernoulli primitive and slope), so introduce no additional pole. The primitive B_2({a t-y})/(2(a+s)) integrates the signed sawtooth at an actual endpoint of slope -s. Consequently for each residue r mod L there are rational numbers R_(s,r), and A=Area(Q(S)), such that

F_S(a) = A + sum_{s in S} R_(s,r)/(a+s) for every a=r mod L with a+s>0,
sum_s R_(s,r)=0.

The sum-zero relation is exact, since the signed limiting boundary measures at each internal knot coincide, and at t=0,1 coincide on the circle as a is an integer. Every R is a finite signed Bernoulli endpoint sum on the marked rational grid. In particular no first-order asymptotic term occurs. Geometric absence of open boundary segments for slope -s implies R_(s,r)=0 for every r.

## 2. Finite observer tomography

If S and L are known, k EXACT values of F_S on any one residue class at distinct admissible translations determine A and the k residues R_(s,r) uniquely, including which poles disappear. If A is known, k-1 values suffice. Proof: subtract two possible representations and multiply by P(x)=product_s(x+s). The difference numerator has degree <=k, and its coefficient of x^(k-1) equals its leading coefficient times sum_s s, because residues sum to zero. If k distinct evaluation points a_i are roots and numerator is not zero, it is leading coefficient times product_i(x-a_i). Comparing the next coefficient would force sum_i a_i+sum_s s=0, impossible since all a_i+s>0. If the leading coefficient vanishes, the degree is <=k-2. If A is already fixed, the degree is <=k-2 from the start. The resulting finite linear system is therefore nonsingular on its constrained parameter space.

More generally to distinguish two unknown banks of at most k offsets each on a common residue grid, 2k admissible exact reads on that residue suffice to decide equality of their whole rational shear curves there. Apply the same proof to the union of their poles. This is a finite profile observer for the entire ray (one finite bank per common residue class), not a claim that a single scalar mass or even the full profile recovers all physical offsets. Exact reads can recover every actual pole of that rational function by rational interpolation, but cancellation may hide a runner.

## 3. A physical runner can be essential yet geometrically pole-invisible

Take S={0,1,...,k-1}, lambda=1/(k+1). At each actual endpoint of runner j we can use the two signs of +/-lambda. For odd k=2m+1, the central offset s=m NEVER supplies a nonzero-length safe-fiber boundary segment. Indeed suppose y+m*t=+lambda or -lambda. The other offsets relative to it contain both +/-d, d=1,...,m. For generic t, the m+1 points 0,t,...,m*t are distinct and their smallest gap is STRICTLY less than 1/(m+1)=2lambda (otherwise their positions are exactly equally spaced). Some d therefore satisfies 0<||d*t||<2lambda. The appropriate choice of sign among the two other offsets then has distance strictly less than lambda, since |lambda-||d*t|||<lambda. The nongeneric t where a coincidence or exact equally spaced configuration occurs form a finite set. Thus no open boundary arc from the central runner survives. Consequently the pole at -m is absent from the translated-mass rational profile at EVERY residue.

Yet deleting the central runner strictly increases the area of the torus safe region. At t=1/(m+1), choose y=-m*t. The central runner is exactly on the observer whereas each of the others is at distance >=1/(m+1)>lambda. These are strict conditions, so they persist on a nonempty open neighborhood. The invisible pole does not imply a redundant constraint.

All other offsets of a consecutive bank do have exposed safe boundary segments at this exact threshold, including every offset when k is even. To see it for j<(k-1)/2 use y+j*t=+lambda at t just ABOVE 1/(j+1) (for j=0 go just above 1 modulo the circle). For offsets to the left, d=1,...,j, frac(d*t) near d/(j+1) is strictly larger than 2lambda, and hence lambda-d*t is safe strictly. For offsets to the right, d=1,...,k-1-j, every nonmultiple of j+1 has fractional part at most j/(j+1)<1-2lambda at the limit, and strictly positive. Multiples of j+1 have small positive fractional parts just above the chosen t. Thus all right offsets are safe strictly as well. The j boundary is the only tight constraint and is exposed. Reflection handles j>(k-1)/2. This is a geometric exposure statement; in general it does not assert every exposed pole survives every arithmetic residue read.

## 4. Exact 13-offset pole census

At S={0,...,12}, L=388080, the preceding moving-cell compiler has 272 safe intervals. Counts of endpoint pieces by slope are 78,64,60,38,26,6,0,6,26,38,60,64,78, confirming the structural central gap. In residue a=1 mod L, every pole except -6 is nonzero, so this one residue curve has exactly twelve distinct poles. Its residues, in order of s=0,...,12, multiplied by 2L^2, are the exact integers

-16155402848,-11709421952,-29319817824,-23002715648,-53468157600,-13016982528,0,2377469952,37506937248,-44063747200,129222126176,-188857870848,210487583072.

Their sum is zero; the area is 8599/67914. At residue a=0 mod L both s=0 and s=6 poles vanish. These data follow by the exact Bernoulli sum compiler in [transfer2560](https://github.com/eliottcassidy2000/each-problem/commit/b50371b5b68cb74ed2dd6b33a0f24e17b39d1628), summing integer scaled endpoint contributions grouped by owner. This makes the observer-loss distinction literal: the central constraint affects safety but its own line never becomes a live endpoint. It is not a proof of LRC extremal rigidity, nor a universal method to infer speeds from one mass read.
