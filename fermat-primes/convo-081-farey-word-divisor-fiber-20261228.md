# A Farey word tree for Gaussian shells S²+1

Conversation chunk 81, lines 30637–30952, read in full. The marked diagonal-to-off-diagonal change, Gaussian eighth wedge, and Fermat/Pollock/Legendre proof architecture suggest a literal integer tree rather than a real rotation. This extends the archived [seven-depth Farey seam](https://github.com/eliottcassidy2000/math/blob/12a0f699dc8163d374f57e394e1a52a1ceda64c5/05-knowledge/results/fermat_factor_seven_depth_farey_20261209/README.md), which already gives the Gaussian factorization and F5 slopes, by a complete word-tree census and a run obstruction.

## The tree and its exact count

Start with the ordered columns u=(1,0), v=(0,1). Letters L,R replace respectively v by v+u or u by u+v. At every node det(u,v)=1. Mark the node by S=u·v and D=|u|², E=|v|²; then DE=S²+1. L increments S by D, R by E.

**For every integer S≥1 the nodes at mark S are in bijection via D with ALL positive divisors of S²+1.** No primality or coprimality assumption on D,E is needed.

Proof. The nonnegative determinant-one matrices are exactly the nodes of this free tree: except at the identity, the columns are componentwise comparable. If a>c,b<d for u=(a,b),v=(c,d), then ad−bc≥c+d, forcing the identity in the strictly crossed case; the other strictly crossed orientation has negative determinant. Subtract the smaller column from the larger, uniquely retaining nonnegative entries and determinant one, to reduce the sum of entries, terminating at the identity. The dot mark strictly decreases. Conversely fix divisor D of N=S²+1. In Z[i], each odd prime dividing N is split and only one of its Gaussian primes divides S+i, because gcd(S+i,S−i) divides 2i. If S odd the ramified prime contributes norm 2 exactly once. Unique factorization thus picks exactly one divisor alpha of S+i up to units, of norm D; beta=(S+i)/alpha has norm E. Put u=conj(alpha), v=beta as integer vectors. Then dot S and determinant 1. Simultaneous multiplication by a unit rotates them. Since S>0, their positive angle is less than pi/2. If they straddle an axis with neither on it, their determinant is at least 2 (two positive integer cross-products). Thus a unique quarter-turn puts both in the closed first quadrant, in the stated order. This is exactly one tree node.

At S even, N odd, put z'=alpha conj(beta)=x+iy. Then

gcd(Sx+y,Sy−x)=D, gcd(Sx−y,Sy+x)=E, gcd(x,y)=gcd(D,E).

For the first identity z'conj(S+i)=D conj(beta)^2, for the second z'(S+i)=E alpha². Every Gaussian factor of the primitive S+i is primitive, and its odd-norm square remains primitive (no conjugate pair). The last identity follows prime by prime, since z' assigns the exponents of alpha and conjugate beta to opposite Gaussian primes. So the two gcds reconstruct the exact word owner and its complement. Unitary divisors correspond exactly to primitive reflected representations; exchanging D,E conjugates the representation up to a unit. The primitive orbit count is 2^(omega(N)−1). At S=32, N=1025=5²·41, there are six tree words but only four primitive oriented marks: D=1,25,41,1025. This is the distinction between an arbitrary packet split and an independent prime-power packet decomposition.

## Fermat-specific restrictions

For j≥1 let S=2^T with T=2^(j−1). If S²+1 is composite it cannot be a proper prime power: an even exponent would make S²+1 a square, strictly between S² and (S+1)²; an odd exponent a>1 would give (p−1)(1+p+…+p^(a−1))=S², with the second factor odd and >1. Thus the following equivalent criterion is exact: F_j is composite iff its dot-mark fiber contains a nonconstant word, iff it contains a primitive noncanonical reflected point. All later-rung existence remains open.

Any two-run word L^a R^b (or its transpose reflection) has dot mark a+b(a²+1). If it lies on a Fermat rung then a is even (otherwise this mark is odd), a<S, v₂(a)=v₂(b), and a is **not a power of two**. For if a=2^k, then 2^T≡2^k mod 2^(2k)+1. The order of 2 modulo that modulus is exactly 4k: for 0<h<2k the number 2^h−1 is smaller than the modulus, at 2k the residue is −1, and 2k<h<4k gives −2^(h−2k) not 1. Therefore T−k is a multiple of 4k, but T being a power of two makes T/k an odd integer only when it equals 1, contradicting a<S.

Further, for j≥2 every prime factor of F_j is 1 mod 2^(j+2) by the order-of-2 and quadratic-residue rule, so a²+1≡1 modulo that modulus and 2^ceil((j+2)/2) divides both a and b. The stronger [archived seven-depth factor bound](https://github.com/eliottcassidy2000/math/blob/12a0f699dc8163d374f57e394e1a52a1ceda64c5/05-knowledge/results/fermat_factor_seven_depth_farey_20261209/README.md) additionally bounds 2v₂(a)≤floor((2^(j+1)−1)/7). This only prices two-run words.

The actual F5 factorization has u=(25,4), v=(2556,409), D=641, E=6700417. Its word is L⁶ R⁴ L¹⁰²: (1,0),(0,1) → (1,0),(6,1) → (25,4),(6,1) → (25,4),(2556,409). Its reflected point is (62264,−20449). Reversing the L/R letters exchanges the norm owners. The 6,4,102 run list is an exact geometric descriptor, not a conjectural fixed pattern.

## Connections and scope

[Primitive Gaussian multiplication content and curved Farey triangulation (THM-3336)](https://github.com/eliottcassidy2000/math/blob/12a0f699dc8163d374f57e394e1a52a1ceda64c5/01-canon/theorems/THM-3336-primitive-gaussian-multiplication-content-curved-farey-triangulation.md) motivates the gcd register; the [Fermat doubling/Bott marked frame](https://github.com/eliottcassidy2000/math/blob/12a0f699dc8163d374f57e394e1a52a1ceda64c5/05-knowledge/results/fermat_bott_doubling_gaussian_petersen_spin_20261209.md) distinguishes the actual integer orientation from the real norm; the [seven-depth Farey seam](https://github.com/eliottcassidy2000/math/blob/12a0f699dc8163d374f57e394e1a52a1ceda64c5/05-knowledge/results/fermat_factor_seven_depth_farey_20261209/README.md) supplies the independent valuation bound. The peer [primitive Fermat packet cube](https://github.com/eliottcassidy2000/each-problem/commit/6b6142ecc86f8fa6b3a2e3261fd2b754bc6ac20e) motivates distinguishing the full divisor tree from the unitary slice. The next useful question: can a finite-state run grammar characterize exactly which long Farey words hit pure dyadic dot marks? No proof of all later Fermat composites, Legendre or Pollock is asserted.

## Exact replay

All S≤2000: 16379 nodes including root, 16378 divisor checks, 5592 exact gcd seam checks and 5168 unitary marks.

```js
const cap=2000,counts=Array(cap+1).fill(0),norms=Array.from({length:cap+1},()=>[]),stack=[[1,0,0,1]];let nodes=0,seams=0;const gg=(a,b)=>b?gg(b,a%b):Math.abs(a);
while(stack.length){let [a,b,c,d]=stack.pop(),S=a*c+b*d;if(S>cap)continue;nodes++;counts[S]++;norms[S].push(a*a+b*b);if(S>0&&S%2===0){let x=a*c-b*d,y=-(a*d+b*c),D=a*a+b*b,E=c*c+d*d;if(gg(S*x+y,S*y-x)!==D||gg(S*x-y,S*y+x)!==E||gg(x,y)!==gg(D,E))throw Error('seam');seams++;}stack.push([a,b,c+a,d+b],[a+c,b+d,c,d]);}
let checks=0,unitary=0;
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let S=1;S<=cap;S++){let n=S*S+1,v=n,fs=[];for(let p=2;p*p<=v;p++)if(v%p===0){let e=0;while(v%p===0){e++;v/=p;}fs.push([p,e]);}if(v>1)fs.push([v,1]);let divisors=[1];for(const [p,e] of fs){let old=divisors.slice();for(let k=1;k<=e;k++)divisors.push(...old.map(x=>x*p**k));}let a=norms[S].sort((x,y)=>x-y);divisors.sort((x,y)=>x-y);if(JSON.stringify(a)!==JSON.stringify(divisors))throw Error(S);checks+=a.length; if(S%2===0){let g=a.filter(d=>gcd(d,n/d)===1);if(g.length!==2**fs.length)throw Error("unitary");unitary+=g.length;}}
return {nodes,checks,unitary,seams,examples:[1,2,3,4,7,8,16,32,64,128,256,512,1024].map(s=>[s,norms[s]])};
```
