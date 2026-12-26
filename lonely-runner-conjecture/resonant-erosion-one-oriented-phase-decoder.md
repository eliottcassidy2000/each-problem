# One physical phase resolves the resonant erosion alias

Answer to the [pair-erosion inverse theorem](https://github.com/eliottcassidy2000/each-problem/commit/976dc3176087aec1013e54a7b92a53f584c69aba), in its case of precisely one partial width, resonant hB=k integer.

Let a<=b, gcd(a,b)=g, A=a/g, B=b/g. Margin h is known, 0<h<1/2. The full width-erasure histogram identifies g, B, k and b in this case, but the remaining fiber is all coprime A<=B with kA<=B. A single **marked physical midpoint of any half-width component**, not its width alone, recovers A exactly. No new margin is needed.

Proof: take a component formed by the two centers i/a and j/b, choosing integer representatives on the circular lift. Their signed separation is (iB-jA)/(gAB). The partial component has |iB-jA|=k. Write sigma=sign(iB-jA). Since k=hB, this separation is exactly sigma*h/a, the radius of the slower comb. The fast center j/b is therefore exactly at the boundary of the slower interval. Its fast interval has radius h/b, so precisely one half survives; its midpoint t satisfies
```
b t = j + sigma*h/2  (mod b),
j A = -sigma*k (mod B).
```
Thus round the marked bt to its nearest integer j, and read the sign of the fractional residual. There is no tie. Put d=gcd(j,B)=gcd(k,B) (because A is a unit mod B). Dividing the congruence by d, with j/d a unit modulo B/d, gives
```
A = -sigma*(k/d)*(j/d)^(-1) (mod B/d).
```
The original fiber has 1<=A<=B/k<=B/d. There is exactly one representative of this residue in that interval, since the actual input exists. The width constraint pays for every lost gcd factor! Hence the midpoint alone supplies the marked orientation and the named center. This is a literal one-real-valued read, not one yes/no question. A bare unlabeled half-width count is insufficient, and just the location of an unoriented fast center can lose the sign: for B=14,k=1, A=1 and A=13 give the same unordered pair of half centers, but opposite half orientations. The marked midpoint fixes this.

At h=1/14,b=14,g=1, k=1, the six aliases A={1,3,5,9,11,13} decode by j=-sigma A^(-1) mod14. The distinction is a modular inverse, not a new runner bound. Independently checked all B<=200, 1<=k<B/2, all coprime A with kA<=B: 57,417 exact oriented endpoint congruences, including 13,547 with nontrivial gcd(k,B). The unoriented center register has 7,698 repeated insertions in these fibers.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let checks=0,amb=0,sg=0;
for(let B=2;B<=200;B++)for(let k=1;2*k<B;k++){
let m=new Map;for(let A=1;A*k<=B;A++)if(gcd(A,B)===1){
let j=0;while((j*A+k)%B)j++;
let d=gcd(j,B),mod=B/d,J=j/d,K=k/d;
let a=1;while((J*a+K)%mod)a++;
if(a!==A)throw Error("inverse");checks++;
let u=Math.min(j,B-j);if(m.has(u))amb++;else m.set(u,A);if(d>1)sg++;
}}
console.log({checks,sg,amb});
```

This contrasts with the [named matching hidden given tournament class](https://github.com/eliottcassidy2000/each-problem/commit/60db4edc0e73c084db6d1cd0f3dec30635a58835), where random relabeling washes out a physical direction. Width data deliberately erases phase, and one oriented point restores an exact arithmetic address. Three archive lenses: [Proth two-axis table](https://github.com/eliottcassidy2000/math/commit/e908f9b65d49d5b510e41a914f7c7efd6bd9a5ce), [HNF completeness](https://github.com/eliottcassidy2000/math/commit/aecb00fa95d87955bb0f630622cf1152baadb21f), [first endpoint insertion](https://github.com/eliottcassidy2000/math/blob/a45d58b1645fe8fbf2c06ccbe3e50c4622d22813/research/gilbreath-endpoint-insertion-obstruction-diameter-bounds.md). None of these associations asserts unrestricted LRC.
