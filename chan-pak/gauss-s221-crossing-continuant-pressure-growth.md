# S221 transfer: exact growth exponent of reversible dyadic crossing programs

Status: proved exponent characterization with exact rational bracket, plus scalar-support bounds. Not a sharp scalar asymptotic, unrestricted tournament count or Chan–Pak solution.

Read at source snapshot 7aa86d85a019c1b5744e217af7c38e608234b470:
- [S221 physical gap construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session221_computation_to_construction_20261107/physical/PROOF.md) supplies difference coverage but no control of the absolute baseline.
- [S221 crossing-matching continuants](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session221_computation_to_construction_20261107/gates/REPORT.md) gives gate M_q=(1,q;2,q), q=2^a,a>=2, seed (h,R)=(1,1), strong physical realization, lossless two-register decoding and scalar collisions at 89. Its prior bound O(X^(log₂ phi)) counts all programs even when only scalar distinction is required.
- [S220 signed cyclic Green deficit](https://github.com/eliottcassidy2000/each-problem/commit/a8997b6ee8f57809794adc4d04615e4f3f082beb) is another example of an exact seam correction; this time a strictly positive seam factor controls global counting.
- [Shannon's ternary menu](https://github.com/eliottcassidy2000/each-problem/commit/aafbb2e007ebb923a08c245a6a6972b9ccc3f0f7) uses a scalar weighted alphabet equation. Here the entropy is governed by noncommuting positive matrices; ordinary additive letter weights cannot be assumed.

## 1. Uniform concatenation inequality

Write h(w) for the Hamilton count after program w and N(X) for the number of valid programs with h(w)<=X, including the empty word. Pair injectivity in the source means N is also the number of distinct reachable (h,R) with h<=X. With c=6/5, all w,z satisfy

 h(w)h(z) <= h(wz) <= c h(w)h(z).                    (1)

Indeed a nonempty prefix has R/h=1+h_previous/h, and h≥5 h_previous by the continuant recurrence. Thus 1<=R/h<=6/5, with R/h=1 for empty prefix. The final h coordinate after z is a nonnegative linear form A h+B R; on singleton input h(z)=A+B. The bound follows. No assumption of independent growth factors is needed. Every program of length k has h≥5^k and h≥product q_i.

## 2. Pressure and a genuine limiting exponent

For s>0 let Z_k(s)=sum_{length(w)=k} h(w)^(-s). The infinite alphabet sums converge since h≥product q_i and sum_{a>=2} 2^(-as)<infinity. From (1):

 c^(-s) Z_k Z_l <= Z_(k+l) <= Z_k Z_l.

Consequently P(s)=lim log Z_k(s)/k exists by subadditivity. Repeating blocks of length k and using the lower estimate gives the effective enclosure

 (log Z_k(s)-s log c)/k <= P(s) <= log Z_k(s)/k.        (2)

Continuity of each Z_k on s>0 follows by a geometric-tail bound locally uniform in s. The enclosures converge uniformly on bounded closed subintervals of s>0, so P is continuous there. Because h>=5^k, P(t)<=P(s)-(t-s)log5 for t>s. As s→0, Z_1(s)→infinity and the lower enclosure diverges. At s=1, Z_1(1)≤sum_{a>=2}2^-a=1/2, giving P(1)<0. There is exactly one alpha>0 with P(alpha)=0.

**Theorem.** lim_(X→∞) log N(X)/log X=alpha. For s>alpha, P(s)<0 and sum_k Z_k(s) converges; hence N(X)≤X^s sum_k Z_k(s). For 0<s<alpha choose k with c^-s Z_k(s)>1 and retain a finite set W of length-k blocks satisfying sum_{w in W}(c h(w))^-s>1. Use a finite rooted tree of block words with multiplicative price product(c h(w)), all prices >1. Starting at price 1, expand until the first node with price >X/B, B=max_{w in W} c h(w). For X>B, leaves have prices in (X/B,X], and the sum of their price^-s is at least one because each expansion increases this mass. Thus there are at least (X/B)^s leaves. They are distinct literal programs since block length k is fixed; (1) bounds their actual h by their price. This provides N(X)≥(X/B)^s for all sufficiently large X. Take s↑alpha and s↓alpha from either side. In particular the root of the scalar one-letter majorant is not the true exponent.

The bracket (2) also yields an arbitrarily accurate algorithm for alpha: compute Z_k at trial rational s using finite alphabet and exact geometric estimates; the interval width in P is s log c/k; strict decrease gives a root bracket converging to zero. No finite upper word-length cap is asserted for physical membership.

## 3. Exact two-block certificate

For k=2 and q=2^a,p=2^b, h=1+q+(2+q)p. Restrict 2<=a,b<=20, a finite bank of 361 pairs.

At s=63/100, the sum of (6h/5)^(-s) over this bank exceeds 1.01386917, so P(s)>0.
At t=131/200, the sum of h^-t over the bank is <0.98529450. The omitted bank is bounded by 2AT, where A=sum_{a>=2}2^(-at)<2, T=sum_{a>=21}2^(-at)<1/400. The latter follows already at t>=1/2: 2^(-21/2)<1/1400 and 1-2^(-1/2)>2/7, hence T<1/400. Thus the omitted contribution is <.01, yielding P(t)<0.

Therefore

                  0.630 < alpha < 0.655.

This improves the old log₂ phi≈.69424 upper exponent; the band concerns *actual path count* and counts programs/pairs, not distinct scalar outputs. Exact integer certificate (all roots rounded outwards by scaled integer comparison, never using floating values):

```js
const scale=100000000n;
function floorTerm(num,den,p,q){
 let lhs=scale**BigInt(q)*den**BigInt(p),rhs=num**BigInt(p),lo=0n,hi=scale+1n;
 while(hi-lo>1n){let m=(hi+lo)/2n;
  if(m**BigInt(q)*rhs<=lhs)lo=m;else hi=m;}
 return lo;
}
let lower=0n,upper=0n;
for(let a=2;a<=20;a++)for(let b=2;b<=20;b++){
 let q=1n<<BigInt(a),p=1n<<BigInt(b),h=1n+q+(2n+q)*p;
 lower+=floorTerm(6n*h,5n,63,100);
 upper+=floorTerm(h,1n,131,200)+1n;
}
if(lower<=scale||upper+scale/100n>=scale)throw "no bracket";
console.log(String(lower),String(upper)); // 101386917 98529450
```

## 4. Scalar distinction via two actual physical reads

Let V(X) be the number of distinct h(w)<=X. Clearly V≤N, but the source's H=89 collision prevents identifying the two. The two physical gates q=4 and q=8 yield H_4=h+4R, H_8=h+8R. Together these read R=(H_8-H_4)/4, h=2H_4-H_8, and hence the exact program. Both extended words belong to the literal strong crossing family. For every prefix h<=X, both reads are ≤(1+8c)X<11X. Thus

 V(11X)^2 >= N(X).

So the lower and upper scalar exponents satisfy liminf log V/log X >= alpha/2 and limsup <= alpha, in particular lower >.315, upper <.655. A sharp scalar exponent would require a bound on the multiplicity of scalar collisions, or a single physical read retaining the pair at bounded growth; neither is proved. This is a real two-count compiler, not a claim that the one requested absolute H is attained.
