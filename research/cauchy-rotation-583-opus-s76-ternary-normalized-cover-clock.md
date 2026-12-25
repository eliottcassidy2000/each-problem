# Transfer 583 — a ternary run detector for the first extra 3-adic Hamilton digit

Source: [opus S76](https://github.com/eliottcassidy2000/math/commit/4becf74b96ee944bc443456df7da13775be8937f). The March session asked for the hierarchy's growth rate and listed incomplete cycle coefficients. The [October ternary-tower theorem](https://github.com/eliottcassidy2000/math/commit/26967fe4cb106d34c489cc5279c11103d1080739) already computed H through level 6 and the limiting determinant. We give a different **normalized modular** recursion and an exact run statistic, without computing large Hamilton numbers.

## All-level theorem
Set T_0=singleton, T_(l+1)=C3[T_l,T_l,T_l], n_l=3^l. Let C_l(k) count ordered covers by k nonempty directed paths and set
```
g_l=3^((3^l-1)/2), D_l(k)=C_l(k)/g_l.
```
The natural iterated cyclic child permutations form a group of order g_l (g_(l+1)=3g_l³), acting freely on ordered covers: a stabilizer fixes each vertex in the ordered tuple of lists. Hence D_l(k) is integral and D_0=(0,1).

Write R=(u+v+w+uv+vw+wu+3uvw)/(1-uvw), the series of nonempty words of child colors following the directed quotient triangle. Let Q_k(i,j,h)=[u^iv^jw^h]R^k. Maximal same-color runs of each of k global paths give a k-tuple of legal nonempty words, with ordered local covers distributed into those run slots. Thus
```
D_(l+1)(k) = (1/3) sum_(i,j,h) Q_k(i,j,h) D_l(i)D_l(j)D_l(h).
```
This quotient is integral as a polynomial in arbitrary integer child-cover counts: rotate the colors simultaneously in the k-tuple of words. There is no fixed word tuple (at least one letter), giving orbits of size three. Equivalently collect terms by rotated content triples; non-diagonal triples rotate freely, and diagonal coefficients are multiples of three. Consequently, for any integer modulus M>=2, to compute D_(l+1) mod M it is sufficient to know D_l mod M and Q_k mod 3M; dividing by three loses no precision. There is no need to compute g_l or the enormous C_l exactly.

For k=1, group word lengths into 3r,3r+1,3r+2. This gives
```
D_(l+1)(1) = sum_(r>=1)(D_l(r)^3 + D_l(r)^2 D_l(r+1) + D_l(r)D_l(r+1)^2)
```
with zero entries outside the range. Now read each D_l(r) modulo 3 as 0,1,2. Cubing is identity. Adjacent nonzero symbols of opposite signs (1,2) contribute zero to the cross term; equal symbols a contribute 2a³=-a. Therefore
```
D_(l+1)(1) ≡ number of maximal 1-runs − number of maximal 2-runs (mod 3).
```
Zeros separate runs, and a change from 1 to 2 starts a new run. This is an all-level if-and-only-if test for the exact minimal 3-adic valuation of H(T_(l+1)): it equals (3^(l+1)-1)/2 precisely when the two run counts differ modulo three. It does NOT yet establish the archived conjecture that l=2 is the sole extra valuation. In particular one must retain all normalized cover digits, not the Hamilton scalar or the unnormalized mod-3 Eulerian pattern.

## Clock and reproducible replay
For rectangular index grid 0<=i,j,h<=m=n_l, Q_0=delta_(0,0,0). Multiplying by 1-uvw yields a seven-shift recurrence: Q_(k+1)(i,j,h) is Q_(k+1)(i−1,j−1,h−1) plus the six single/double backward shifts of Q_k and 3Q_k(i−1,j−1,h−1). All invalid indices are zero. Use two (m+1)^3 arrays and O(m^4) modular arithmetic for every k<=3m. The residue quotient is exact by the orbit argument.

```js
function next3(D){let m=D.length-1,L=m+1,M=L**3,B=L*L,
 Q=new Uint8Array(M),P=new Uint8Array(M),W=new Uint8Array(M);Q[0]=1;let out=[0];
 for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let h=0;h<L;h++)W[(i*L+j)*L+h]=D[i]*D[j]*D[h]%9;
 for(let k=1;k<=3*m;k++){let sum=0;
 for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let h=0;h<L;h++){
 let a=(i*L+j)*L+h,v=0;if(i)v+=Q[a-B];if(j)v+=Q[a-L];if(h)v+=Q[a-1];
 if(i&&j)v+=Q[a-B-L];if(i&&h)v+=Q[a-B-1];if(j&&h)v+=Q[a-L-1];
 if(i&&j&&h)v+=3*Q[a-B-L-1]+P[a-B-L-1];P[a]=v%9;sum+=P[a]*W[a]}
 let z=sum%9;if(z%3)throw Error('orbit');out.push(z/3);[Q,P]=[P,Q]}return out}
function runs(D){let R=[0,0,0];for(let i=1;i<D.length;i++)if(D[i]&&D[i]!==D[i-1])R[D[i]]++;return R}
let D=[0,1],H=[];
for(let l=1;l<=5;l++){let r=runs(D),E=next3(D);if((r[1]+2*r[2])%3!==E[1])throw Error('run');H.push(E[1]);D=E}
let r=runs(D);H.push((r[1]+2*r[2])%3);
if(H.join(',')!=='1,0,2,1,2,2'||r.join(',')!=='0,44,51')throw Error('replay');
console.log(H,r)
```

The normalized units at levels 1..6 are (1,0,2,1,2,2); at level five (243 sites) the digit register has 44 maximal 1-runs and 51 maximal 2-runs, hence the level-six unit is -7≡2. Independent exact integer cover-vector recurrence at levels 1..4 verified every normalized digit. At level 2, H=3159=3^5*13, exactly one additional 3; at level 3 H=417382500592116023859 as independently recomputed. These agree with October; this is a modular shortcut rather than a new 729-site count.

## Corrected March cycle polynomial and limit
The actual lexicographic 9-tournament has odd directed-cycle counts (30,162,486,207) at lengths (3,5,7,9), respectively, found by anchoring each cycle at its least vertex and enumerating ordered paths without repeated sites. Its literal independent packing polynomial is 1+885x+273x²+37x³, giving H=3159 and I(-1)=-648. The March triple (30,111,37) does not give its quoted H. S75's universal Euler inequality is separately false by [the nine-site ordinal witness](https://github.com/eliottcassidy2000/each-problem/commit/a43a962e92614ab9ac6b7d87e8c47aa87598f333).

The limiting product from October is now justified for the **actual** normalized Hamilton count by [the regular determinant at t=1](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6), using Divoux–Wang's proposition as stated there. The lexicographic spectrum gives 3^i pairs with squared normalized eigenvalue 3^(-2i-1), for 0<=i<l. Thus H 2^(n-1)/n! tends to the product Π_i ((3^(2i+1)+1)/(3^(2i+1)-1))^(3^i), about 2.7915098882. This is a deduction from the cited asymptotic and the archived eigenvalue calculation, not a new extremal theorem or a proved O(1/n) remainder.

## Archive crosswalk
- [Exact path-cover quotient-word compiler](https://github.com/eliottcassidy2000/math/commit/dfa36bb2cc52803625a5b4087db9a721299d1edf): use whole ordered cover profile instead of multiplying Hamilton counts.
- [Ternary tower product and valuation conjecture](https://github.com/eliottcassidy2000/math/commit/26967fe4cb106d34c489cc5279c11103d1080739): group-order valuations are now read by the next-layer run imbalance.
- [Universal forward-step mod-3 identity](https://github.com/eliottcassidy2000/math/commit/a7d2e23c065b1678acd5c20e1b63f00c1164740a): the unnormalized register vanishes at every positive tower level, while the present free-orbit quotient keeps the first unit.

Next: prove that the run imbalance never vanishes after l=1, or find a later exception, preferably via a digit-level recursion that avoids the full cubic grid. No Collatz, Gilbreath, or general Hamilton-spectrum proof.
