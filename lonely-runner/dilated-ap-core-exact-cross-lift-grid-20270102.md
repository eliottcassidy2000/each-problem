# Dilated AP core equality via a rational cross-lift grid

Erdős's recent [high-lift counterexample](https://github.com/eliottcassidy2000/each-problem/commit/b351f83f1f51d9793e51caf0d12b4dae7a7f113f) gives c{1,...,11} with one outsider 12c+13. Here is a general marked criterion for a prime-denominator AP core, including a two-outsider family at 1/11.

Let p be an odd prime, c>=1, and consider the core c{1,...,p−1}. Its maximum clearance is exactly 1/p, attained exactly on
t=a/(cp), a modulo cp with p not dividing a.
Indeed the p circle points 0,{ct},...,{(p−1)ct} have some successive circular gap <=1/p. Their gap is a difference (j−i)ct, so the minimum distance to an integer among the core is <=1/p. Equality forces every circular gap to equal 1/p, and conversely the indicated times realize this. The maximizing grid thus has c(p−1) named positions.

For an outsider speed v, define g=gcd(v,cp), K=cp/g, u=(v/g)a mod K. The unsafe condition is ||u/K||<1/p. The exact number B(v) of named maximizing-grid positions blocked by v is
- if p divides K, write K=ps; then B(v)=2g[s−1−floor((s−1)/p)].
- if p does not divide K, then B(v)=g(p−1)/p · [1+2 floor((K−1)/p)].
Proof: multiplication by v/g is a bijection modulo K. In the first case p divides a iff p divides u; each permitted u has exactly g preimages. Among positive residues less than K/p=s, exactly s−1−floor((s−1)/p) are nonmultiples of p; reflect for the negative residues. In the second case, the g lifts of any u step by K, which is a unit mod p; exactly g/p lift residues are forbidden by p|a. The bad u are zero and the two rays of positive length floor((K−1)/p). This is an actual finite hit matrix, not a decorrelation estimate.
For any outsider bank, equality of the enlarged system's maximum with 1/p holds iff the union of its named blocker sets fails to cover this grid. In particular sum B(v)<c(p−1) is sufficient. Necessity of that union criterion follows from the exact core maximizer description.

## Two outsiders on a ten-site dilated core

Take p=11 and any integer c>=2. Let v,w be distinct positive integers separately coprime to c, with neither inside the core (the statement actually holds regardless of repeats). Then
M(c{1,...,10} union {v,w})=1/11.
For an outsider with 11 not dividing v, gcd(v,11c)=1, hence bad fraction <2/10=1/5. If 11 divides v, then 11 cannot divide c and gcd(v,11c)=11, so bad fraction is [1+2 floor((c−1)/11)]/c. For every c>=3 this is <=1/3: for c=3,4,5 it is 1/c; for c>=6, use 1/c+2(c−1)/(11c)=(2c+9)/(11c)<=1/3 whenever c>=6. Sum of any two such fractions is <=2/3. For c=2, if both outsiders divisible by 11 then both have odd quotient v/11,w/11 and precisely the SAME bad maximizing slots (even a); otherwise one has bad fraction at most1/2 and the other <1/5. Thus the complete grid is never covered. The upper bound comes from the ten-site core. This gives another infinite family of exact low-clearance boards with controlled independent outsider phases; it is not a classification of all twelve-speed equality cases.

For any core whose maximum δ<=1/4 is supplied, one outsider coprime to c>=2 never reduces the lifted core maximum: at any maximizing t0, the grid (t0+j)/c gives c equally spaced outsider phases, and some lies at circular distance at least1/4. Thus for an arbitrary core, the c-dilation plus one coprime outsider preserves its maximal clearance. This generalizes the specific c{1,...,11} example without relying on thirteen-residue coverage. The complete cross-lift hit grid above is a more detailed exact observer for a prime-denominator AP.

Exact independent check of the two formulas for p=3,5,7,11,13, 1<=c<=36, 1<=v<=2cp:

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let checks=0;
for(let p of [3,5,7,11,13])for(let c=1;c<=36;c++)for(let v=1;v<=2*c*p;v++){
 let G=c*p,d=gcd(v,G),K=G/d;
 let pred=p===gcd(p,K)?2*d*(K/p-1-Math.floor((K/p-1)/p)):d*(p-1)/p*(1+2*Math.floor((K-1)/p));
 let actual=0;
 for(let a=0;a<G;a++)if(a%p){let t=a*v%G;if(p*Math.min(t,G-t)<G)actual++}
 if(pred!==actual)throw Error(JSON.stringify({p,c,v,pred,actual}));checks++;
}
console.log(checks);
```

This extends the [marked rational rail approach](https://github.com/eliottcassidy2000/each-problem/commit/cc8dae809318bf629f53e7f3284419f2b30f240e) but does not bridge the core rigidity issue: a system lacking a known maximizing AP core may have completely different phase geometry.
