# S332 transfer: exact interval cascade and block gluing below lacunarity 15

Pass 206, final-index 3917. [Source THM-928 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2348-from-opus-2026-07-16-opus-2026-07-16-s332-thm-928.md). Source established lacunarity R>=15 for 13 speeds via positive global measure, R>=19 uniformly; named block-gluing as next. It also contains the archived positive weighted-filter certificate at max2208, so S328–S331 finite examples in our transfer are independent witnesses, not the first in the entire historical archive.

## Exact minimax interval lemma
On R let G be a periodic closed good set with period 1/v, one good interval of length g/v=(1-2lambda)/v per period, and bad gap d/v=2lambda/v. For an arbitrary input closed interval length L, the maximum length of a connected good subinterval is at least
```
min(g/v, max(0,(L-d/v)/2)).
```
For L>=d/v this is a sharp worst-case lower bound; when equality is zero a good point still exists. For L<d/v an interval may be entirely bad. Proof: either the input contains a full good interval, or it meets at most two good intervals separated by one bad gap, or only one good interval at an end. In the first two situations the bound follows; in the one-intersection situation the lost part is at most the length of one adjacent bad gap, unless both boundaries are in the same good interval. To realize the lower bound for d/v<=L<=d/v+2g/v, center the input on a bad gap so the two surviving pieces have equal lengths. Above that cutoff a full good interval is unavoidable. For L=d/v the closed boundary points give the zero-length witness.

## Doubling theorem
For any m>=2 positive increasing speeds v_1,...,v_m with v_{i+1}>=2v_i, the lonely-runner target lambda=1/(m+1) is attained. Start with a good interval length (1-2lambda)/v_1. Retaining subintervals gives normalized length at least 1-(i+1)lambda at step i: indeed
```
alpha_(i+1) >= min(1-2lambda, (2alpha_i-2lambda)/2)
             >= 1-(i+2)lambda.
```
For i<m the target length is positive (except at final step where it is zero); at lambda=1/(m+1) the last input length is at least d/v_m, so a real good point remains. For lambda smaller, the same proof gives positive measure at least (v_1/v_m)(1-(m+1)lambda), using one retained interval in each of the v_1 initial components. This is an elementary restricted existence theorem, not a uniform positive constant for the full domain as in the source's stronger-lacunarity estimate.

For a fixed ratio lower bound 1<R<=2, rho=R/2, the unsaturated recurrence gives target
```
lambda <= rho^(m-1)/(2rho^(m-1)+sum_{j=0}^{m-2}rho^j).
```
All earlier lengths are then nonnegative and the final point exists. This is the exact minimax single-interval tariff for this recurrence, not a necessary ratio condition for LRC.

## Arbitrary periodic block gluing: exact gap criterion
Fix a block good set G on R/Z, finite union of closed arcs. For desired output length ell, let E_ell={x : [x,x+ell] lies in the periodic lift of G}. Assume E_ell nonempty, and define gamma(ell) as the largest open complementary gap of E_ell on the circle (0 if whole circle). For a block scaled by b, every preceding input interval of length L contains a good output interval length ell/b iff
```
b L >= ell + gamma(ell).
```
Indeed available starts range over a closed interval of length bL-ell; every translate hits the start set iff length at least its maximum gap. This is sharp in arbitrary phase, including equality. Erosion retains actual arc positions, not only measure. For a single speed gamma=2lambda+ell, giving the exact lemma above.

## Paired 1:2 blocks with smaller scale gaps
For 0<lambda<1/3, the normalized pair {1,2} good intervals are [lambda,(1-lambda)/2] and [(1+lambda)/2,1-lambda], each length (1-3lambda)/2. The larger bad gap is 2lambda. For ell=(1-3lambda)/2, the start set consists of two points, maximum gap 2lambda+ell. Output normalized to largest speed is alpha=1-3lambda.
Thus for any chain of blocks {b_i,2b_i}, if
```
b_(i+1)/(2b_i) >= (1-lambda)/(1-3lambda),
```
we may preserve interval length alpha/(2b_i) after every block, with no accumulated loss. At lambda=1/14 this gap is 13/11, substantially below 2, while within each pair it is 2. This yields arbitrarily many such speeds with common clearance 1/14, and for any m=2k the corresponding lambda=1/(m+1) sufficient interblock gap is m/(m-2) (m>2). No restriction of integral phase start is used.

## Controls and structural routes
Checked 21,420 integer-grid input intervals across all bad widths 0..20, lengths from bad width through 60, 20 start phases; exact lower bound never violated. The continuous proof gives sharpness beyond this grid. Roots S324 marked fold (actual first crossing), S325 erosion versus intersection, S321 Farey components, S332 named block-gluing. Peer Klein S273 exact signed boundary jumps show why the maximal empty start gap, rather than total good mass, decides phase-uniform concatenation. This is a restricted scale-decomposition result, not general LRC.
