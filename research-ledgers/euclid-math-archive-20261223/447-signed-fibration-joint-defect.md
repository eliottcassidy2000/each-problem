# S322: exact joint orientation defect of a multiplier and its square

Source: [Klein S322 ±-fibration](https://github.com/eliottcassidy2000/math/commit/a0e8d9a18b00e6038e360d4bf4aba9a83fb81603), [close-out](https://github.com/eliottcassidy2000/math/commit/e7a096c56d5d0696570fac2df8a50afa008176e2). The archival unit section describes only the unit-difference arcs for composite q; a complete circulant tournament requires all nonzero differences. Its QR example is stated for primes. Here we keep every divisor slot, and calculate the information lost by projection to the unsigned base.

Let q≥3 be odd, a a unit mod q, and s: (Z/qZ)−{0}→{±1} odd. Then s specifies a labeled circulant tournament. On the antipodal base let D_a(s) count the classes where s(ax)≠s(x), independent of representative. The map [x]→[ax] decomposes into signed cycles. For every divisor d>1 of q put L_d=min{j≥1:a^j≡±1 mod d}, σ_d=a^L_d mod d as a sign. There are φ(d)/(2L_d) such cycles in the slot of additive order d. In particular the unsigned base fixes the cycle lengths but does not specify any sign assignment.

## Joint enumerator (proved)

On a signed L-cycle choose representatives x_i=a^i x_0, i=0,...,L−1. The bits e_i=1[s(ax_i)≠s(x_i)] have parity 1[σ=−1], telescoping around the cycle; conversely every bit word of that parity has exactly two section lifts, by choosing the first sign and propagating. The square multiplier mismatch at i is e_i XOR e_{i+1}, including the wrap seam since e is representative-invariant.

For 0<k<L, the number of labeled circular binary words of weight k having 2r transitions is

L/r * binom(k−1,r−1) binom(L−k−1,r−1).

Indeed choose an initial zero-to-one transition at a named site (L choices), then lengths of the r positive one-runs and r positive zero-runs; each word counted r times. For k=0,L the number is one at zero transitions. Hence the one-cycle enumerator P_{L,σ}(u,v) is twice the sum of these counts times u^k v^(2r), restricted to (−1)^k=σ. The full exact bivariate enumerator of (D_a,D_{a²}) is the product of P_{L_d,σ_d}(u,v) raised to φ(d)/(2L_d), over d|q,d>1. In particular P(u,1)=(1+u)^L+σ(1−u)^L. For higher powers a^j, read the XOR of j consecutive e bits (periodic, even if j>L); a finite transfer retains the last j−1 bits and parity. This extends the archived [single-ratio torsion coverage](https://github.com/eliottcassidy2000/math/commit/bedc28de88fe2bee4a813b5b3729d5ceacc404cc) and [consecutive charts](https://github.com/eliottcassidy2000/math/commit/5073660c4d528dc388ea0115a5e562b116a1665a) from optima to the whole joint distribution, with a direct cellular automaton (adjacent XOR, Rule 90 after reindexing in spacetime) on the edge bits. These are mismatch counts; progression coverage is their complementary convention where applicable.

Min D_a is the number of negative cycles. All zero is possible iff ord_p(a) is odd for every p|q: if an order mod p is even, its half power is −1; conversely odd order lifts to p^j with odd factor a power of p, so no −1 in the generated group modulo any divisor. For a=2, a prime p≡7 mod8 necessarily has odd order, and p≡3,5 mod8 necessarily has even order by the quadratic character of 2; p≡1 mod8 needs the actual order. This is not a primality test.

## Fermat rigidity and CRT leakage

For F_n=2^(2^n)+1, every nontrivial divisor d has signed doubling length L=2^n and negative sign, since 2^L=−1 modulo d and the order is exactly 2L (every smaller order dividing 2L divides L). Thus c=(F_n−1)/(2L)=2^(2^n−n−1) cycles, and the joint enumerator is P_{L,−1}^c exactly, prime or composite. For n≥1, every minimizer of D_2 has D_4=2c (one isolated mismatch per cycle), and there are (2L)^c minimizing sections. At n=0, L=1 so D_4=0. The signed cycle model is therefore structurally too coarse to certify exactly five Fermat primes: even all powers of two have the same cycle-geometry formula regardless of factorization. A divisor-labeled read can distinguish nonunit slots; it is not recovered from the unmarked doubling distribution.

Examples (L sign : multiplicity) for q=7: 3+; 15:4+,2−,1−; 17: two 4−; 21:6+,3+,1−; 35:12+,3+,2−; 49:21+,3+; 63: four 6+, one 3−, one 3+, one 1−; 105: three 12+, one each 6+,4+,3+,2−,1−. In q=15,21,35,105 the *unit* orbit alone has positive monodromy but the full tournament has inevitable defects. This is the precise reason the unit-only base can omit a structural obstruction. The 7-clock in the [peer's product-amplified blocker board](https://github.com/eliottcassidy2000/each-problem/commit/a9c0ee9e8c058a8c7dd6d0fe685cfb0c8f1befbb) has one positive length-3 base orbit, so a five-cycle of physical blockers is not a negative monodromy orbit itself. The blocker graph is finer than its arithmetic lane register. Related archived [two signed expansions before the short Fermat orbit](https://github.com/eliottcassidy2000/math/commit/b8ac9fbb1cae3c328819fd58fc8ced02a66f6891) explicitly retains the additional sparse digit supports. No LRC bound or Fermat-prime count is claimed.

## Exact replay
The following verifies all joint histograms for every odd q≤25 and unit a (136 pairs), not merely the first moment. 
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function cycles(q,a){const seen=new Set(),out=[];for(let x=1;x<=(q-1)/2;x++){if(seen.has(x))continue;let y=x,L=0,s=1;do{seen.add(y);let z=(a*y)%q;if(z>q/2){z=q-z;s=-s}y=z;L++}while(y!==x);out.push([L,s])}return out;}
function choose(n,k){if(k<0||n<k)return 0;let t=1;for(let i=1;i<=k;i++)t=t*(n+1-i)/i;return Math.round(t)}
function poly(L,s){let M=new Map();for(let k=0;k<=L;k++){if(k%2!==(s===-1?1:0))continue;if(k===0||k===L){M.set(k+",0",2);continue;}for(let r=1;r<=Math.min(k,L-k);r++)M.set(k+","+(2*r),Math.round(2*L*choose(k-1,r-1)*choose(L-k-1,r-1)/r));}return M}
let checks=0;
for(let q=3;q<=25;q+=2)for(let a=1;a<q;a++)if(gcd(a,q)===1){
const L=(q-1)/2;let p=new Map([["0,0",1]]);
for(const [l,s] of cycles(q,a)){let t=new Map();for(const [u,v] of p)for(const [w,z] of poly(l,s)){let [x,y]=u.split(",").map(Number),[i,j]=w.split(",").map(Number),h=(x+i)+","+(y+j);t.set(h,(t.get(h)||0)+v*z)}p=t}
let b=new Map();for(let mask=0;mask<2**L;mask++){function sg(x){x%=q;return x<=L?((mask>>(x-1))&1):1-((mask>>(q-x-1))&1)}let c=0,d=0;for(let x=1;x<=L;x++){c+=sg(x)!==sg(a*x);d+=sg(x)!==sg(a*a*x)}let key=c+","+d;b.set(key,(b.get(key)||0)+1)}
if(p.size!==b.size||[...p].some(([k,v])=>b.get(k)!==v))throw Error([q,a]);checks++}
if(checks!==136) throw Error(checks);
```
