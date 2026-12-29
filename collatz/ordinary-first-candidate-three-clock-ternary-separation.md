# First 012 Collatz candidate: a physical 22-word separation of the three aligned clocks

Use the exact [first Farey clock](https://github.com/eliottcassidy2000/each-problem/commit/53cec669), h=72057431991, K=114208327604, and [eleven-high cap](https://github.com/eliottcassidy2000/each-problem/commit/94301f0c723eed0d024da0b4acfc7a87ac758e8b), M=2^71, μ<1.193812 M. Assume a simple positive odd accelerated cycle of length 3h with total valuation 3K. New constraint: a deterministic one-phase octave tape repeated on the three blocks is forbidden by the exact ternary lift, even before another seed search.

Write D=K ln 2−h ln3. Rigorous log brackets give 0<D<5511·10^-15, h/(3M)<2D. Over any h successive steps the natural-log error after removing the integer octave shift K−P is
 E=−D+Σ ln(1+1/(3x_j)) ∈[−D,h/(3M)−D] ⊂[−D,D].
Therefore two aligned vertices, lying in the same physical octave away from the phase seam, differ multiplicatively by at most exp(D). For two low vertices (μ≤x,y<2μ) their absolute gap is <2·1.193812 M·5512·10^-15 < 2·3^22. In the near-minimum strip (both ≤1.0115 μ), it is <2·3^21. Here exp(D)−1 < 5512·10^-15 follows, e.g., exp(t)−1≤t/(1−t) for 0≤t<1.

If two odd accelerated paths have exactly the same last ℓ valuation letters, then subtracting their affine endpoint equations gives difference equal to 3^ℓ times their starting difference divided by the same power of 2. It is an even integer divisible by 3^ℓ, hence a multiple of 2·3^ℓ. A simple cycle has distinct odd vertices. Consequently:
* two aligned low vertices away from the seam cannot share the preceding 22 valuation letters;
* in the near-minimum strip the preceding 21 letters already cannot agree;
* three aligned low vertices cannot all share 21 letters, because their span would be at least 4·3^21>2·1.193812 M·5512·10^-15.

## A global octave-disagreement requirement
Start the cycle at μ and put x_i=μ·2^(z_i+f_i), z_i≥0, f_i∈[0,1). With P_i the cumulative valuation, log₂(x_i/μ)=iK/h−P_i+e_i, where the total positive and negative budgets of e_i are ≤3D/ln2<2.4·10^-11. As K,h are coprime the base phase t_i={iK/h} runs over all h grid sites. There are exactly three seam sites at distance ≤2.4·10^-11 from an integer (h times that tolerance is between 1 and 2). At every other site, z_i=floor(iK/h)−P_i. The three aligned blocks have this same mechanical phase clock. Across any transition whose endpoints are both away from seam, equal z at both endpoints gives equal valuation letter in the two blocks, since the reference floor increments coincide.

For each phase column let k_i be its number of high states (z≥1); let L be the sum over columns of binom(3−k_i,2), the number of aligned low-low pairs; let Q count unordered pairs of unequal octave labels at all columns. A low-low pair at a terminal column whose preceding 22 transitions avoid the three seam sites needs a disagreement at one of the 22 previous columns. Otherwise those last 22 letters coincide, violating the ternary gap. The terminal column itself is equal (both low) so cannot pay the disagreement. Each disagreement can receive at most 22 terminal charges, even across the cyclic block seam (backward shifting permutes the three pair names). At most 23·3=69 terminal columns encounter a seam; at most three lost pair marks per column. Hence
    L ≤22 Q+207.
Writing H=(Σ k_i)/(3h), L=3h−2Σk_i+Σ binom(k_i,2)≥3h(1−2H). If S is the number of columns where the three octave labels are not all equal, Q≤3S, so
    S/h ≥ (1−2H)/22−207/(66h).
For example if H≤.26, at least .02181818 h−4 columns must split. This is a literal physical anti-coalescence condition beyond the one-phase relaxed density optimization. It is not a new contradiction, since different high tapes may realize the separation. To turn it into a stricter mean reciprocal bound, price each split against the optimal pair/single discounted phase regions, with the high≥2 extra cost retained.

## Exact bounds replay
```js
const P=1n<<180n,N=140n,h=72057431991n,K=114208327604n,M=1n<<71n;
function logI(a,b){let u=a-b,v=a+b,uu=u*u,vv=v*v,p=u,q=v,s=0n;for(let i=0n;i<N;i++){s+=2n*P*p/((2n*i+1n)*q);p*=uu;q*=vv}return [s,s+N+1n]}
const l2=logI(2n,1n),l3=logI(3n,1n),dl=K*l2[0]-h*l3[1],du=K*l2[1]-h*l3[0];
if(!(dl>0n&&du*10n**15n<5511n*P&&h*P<6n*M*dl&&3n*du*10n**13n<240n*l2[0]))throw Error("clock");
if(!(10n**12n<h*24n&&h*24n<2n*10n**12n))throw Error("seam");
const num=2n*1193812n*M*5512n,den=1000000n*10n**15n;
if(!(num<2n*3n**22n*den&&num<4n*3n**21n*den&&10115n*1193812n*M*5512n<2n*3n**21n*10000n*den))throw Error("endpoint gap");
```
The log bracket validity is the exact atanh-tail bound in the first Farey proof. No new full Collatz conjecture, and the separate one-high physical window classification suggested by [Shannon's low-only bank](https://github.com/eliottcassidy2000/each-problem/commit/1178317134037e703493157d6553ef1c8c11cf99) is still a distinct test.