# The 42 crossing is unique, but its Bernoulli denominator fiber contains infinite Boolean cubes
Transfer 797/5413, raw 534, [Opus S90bk script and results](https://github.com/eliottcassidy2000/math/commit/f423e3489f5b7151fe0c28b4036b2caa006edd74). This audits the numerical echoes without assuming that equal cardinality means identical symmetry.

## 1. All-size crossings, not growth-rate extrapolation

Write p(n) for ordinary partitions and C_n=binom(2n,n)/(n+1). For positive n the exact solutions are:

* C_n=p(n)(p(n)-1): n=2,5 (the archived list itself includes n=2).
* C_n=(n+1)p(n): n=5.
* C_n=p(2n): n=5.

Proof with one finite certificate. For t>0, Euler's product gives p(n)<=exp(nt+sum_{k>=1}1/[k(e^(kt)-1)])<exp(nt+2/t), by e^u-1>u and sum k^-2<2. Taking t=sqrt(2/n) proves p(n)<exp(2sqrt(2n))<exp(3sqrt(n)). The central binomial is the largest of 2n+1 terms summing to 4^n, so C_n>=4^n/[(2n+1)(n+1)]>=2^n for n>=8 (the latter holds at8 and propagates since the polynomial grows by a factor <2). For n>=100, p(n)^2<exp(6sqrt(n))<=exp(.6n)<2^n, and the identical bound dominates p(2n) since 3sqrt(2n)<6sqrt(n). Also p(n)>=n+1 for n>=4: the n partitions (n-k,1^k), k=0..n-1, plus (n-2,2). Thus (n+1)p(n)<=p(n)^2. All remaining n<=99 are checked by integer partition DP and Catalan recurrence below. This is a proof of the complete positive-index classification, not a numerical inference from the asymptotics.

## 2. A symmetry obstruction at the crossing

The 42 noncrossing partitions of five named cyclic sites admit the natural dihedral action D5. Rotation fixes exactly two (all singleton, one block), and reflection fixes ten. Compare them with the 42 ordered distinct pairs from *any* seven-object set X, taking the induced diagonal action on X×X minus the diagonal. Under a reflection involution, the number of fixed pairs is f(f-1), where f=1,3,5,7 is the number of fixed elements of X. The menu is 0,6,20,42, not ten. Consequently NO action of D5 on seven objects induces a D5-equivariant bijection from these pairs to NC(5). Rotation alone does not detect it: one orbit of size5 and two singleton labels yields two fixed pairs and eight 5-orbits, just like NC(5).

The reflection count is certified by generating all 52 set partitions in restricted-growth form, testing the four-index crossing obstruction, and comparing with the reflection i->-i mod5; replay checks the same action through n=9. It gives (n, fixed reflection)=(2,2),(3,3),(4,6),(5,10),(6,20),(7,35),(8,70),(9,126). The finite count at5 suffices for the theorem. This makes the 3->5 symmetry transition precise in the sense of comparing marked actions rather than a scalar number, not assigning a hidden symmetry to integer partitions.

## 3. An arbitrary finite Bernoulli denominator palette lives on an infinite cube

For each positive EVEN index n set
    D(n)=prod_{p prime, p-1|n} p.
By von Staudt-Clausen this is the reduced denominator of B_n. The following closure law is exact. A finite squarefree target D is realized at an even index iff it contains 2 and 3 and
    D(lcm_{p|D}(p-1))=D.
Indeed any realizing index is divisible by that lcm and the denominator map is monotone for divisibility. Conversely the lcm itself realizes it. This gives the unique minimal realizing index in the divisibility order.

**Theorem.** For every finite collection of positive even indices n_1,...,n_s, there are infinitely many pairwise distinct primes q_1,q_2,... coprime to their product such that, for every finite S,
    D(n_i prod_{j in S} q_j)=D(n_i) for all i.
In particular every realized denominator has cube faces of arbitrarily large dimension, and indices with that denominator have unbounded numbers of distinct prime factors.

Proof: first take finitely many current indices M_i. List the distinct even divisors d of any M_i. Assign to each d a separate odd guard prime r_d>max M_i. CRT chooses a unit class q mod prod r_d with d q+1=0 mod r_d. By [Dirichlet's progression theorem (original proof translated)](https://arxiv.org/abs/0808.1408), choose a prime q in this class larger than every r_d and M_i. All new divisors of M_i q are d q for d|M_i because q is coprime. For odd d the candidate d q+1 is even and >2; for even d it is a proper multiple of r_d. Thus no new prime can enter D, giving D(M_i q)=D(M_i). To iterate, take M_i=n_i times the product of all previously chosen q's. Divisibility monotonicity then sandwiches the denominator for EVERY subset between D(n_i) and D(M_i q), both equal. This constructs the infinite Boolean cube and permits arbitrarily large gaps between the chosen q_j. No conjectural prime-tuple asymptotic is used. The von Staudt-Clausen formula is also formalized in [Isabelle AFP, Bernoulli FPS](https://devel.isa-afp.org/browser_info/current/AFP/Dedekind_Sums/Bernoulli/Bernoulli_FPS.html).

Concrete 42 example: D(6)=42. Primes q=(19,31,109,211) give 16 subset indices with exactly this denominator; the largest is 81,278,466. A simple one-axis family is primes q=22 mod35: then 2q+1 divisible by5 and 6q+1 by7, so D(6q)=42 for q>7. This implies infinitely many such indices, not that B_n=1/42 or that these indices have positive density. The *numerator* is entirely unaccounted for. This is a structural contrast with the exact finite Catalan/partition crossing and the preceding finite prime-torus Mobius sign: unbounded factor-space dimension may be invisible to a denominator chart.

## 4. Source corrections and direct replay

C_n counts noncrossing partitions of n sites, not n+1 (binary trees with n internal nodes have n+1 leaves). |A5|=60; the full icosahedral symmetry group has order120. Four-vertex tournaments have six arcs, not12. The Binet error is F_n phi - F_(n+1)=-(-phi)^(-n). The ordinary Dirichlet series of tournament isomorphism counts diverges everywhere because count>=2^binom(n,2)/n!, but this does not rule out other normalized generating functions. The 42 numerical echoes do not prove Chan-Pak, nor identify Catalan and tournament symmetries.

```js
let p=Array(201).fill(0n);p[0]=1n;
for(let k=1;k<=200;k++)for(let n=k;n<=200;n++)p[n]+=p[n-k];
let c=1n,a=[],b=[],d=[];
for(let n=1;n<=100;n++){c=c*BigInt(4*n-2)/BigInt(n+1);
 if(c===p[n]*(p[n]-1n))a.push(n);
 if(c===p[2*n])b.push(n);
 if(c===BigInt(n+1)*p[n])d.push(n);}
if(String(a)!=="2,5"||String(b)!=="5"||String(d)!=="5")throw Error("crossings");
function parts(n){let out=[];function rec(a,k){if(a.length===n){out.push(a);return}for(let x=0;x<=k+1;x++)rec([...a,x],Math.max(k,x))}rec([0],0);return out}
function norm(a){let m=new Map;return a.map(x=>{if(!m.has(x))m.set(x,m.size);return m.get(x)}).join(",")}
function nc(a){let n=a.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)if(a[i]===a[k]&&a[j]===a[l]&&a[i]!==a[j])return false;return true}
let rows=[];for(let n=2;n<=9;n++){let ps=parts(n),ns=ps.filter(nc);rows.push([n,ps.length,ns.length,ns.filter(a=>norm(a)===norm(a.map((_,i)=>a[(i+1)%n]))).length,ns.filter(a=>norm(a)===norm(a.map((_,i)=>a[(n-i)%n]))).length])}
if(String(rows[3])!=="5,52,42,2,10")throw Error("dihedral");
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}
function den(n){let s=1n;for(let d=1;d*d<=n;d++)if(n%d===0){if(prime(d+1))s*=BigInt(d+1);let e=n/d;if(e!==d&&prime(e+1))s*=BigInt(e+1)}return s}
let qs=[19,31,109,211];for(let k=0;k<16;k++){let x=6;for(let j=0;j<4;j++)if(k>>j&1)x*=qs[j];if(den(x)!==42n)throw Error("cube")}
```

300 exact crossing tests, 26,441 set partitions through order9 (2+5+15+52+203+877+4140+21147=26441); 16 named denominator checks. Direct auxiliary even-index scan through 10,000 found 141 indices with D=42, first 6,114,186,258,354,402,426,474. This auxiliary scan is not the infinite proof.

Archive lenses: [signed Catalan 14/42 poset archive](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/signed_children_14_42_poset_20261207/ARCHIVE.md) separates the denominator update from signed sums; [three tensor-shore ballot quotient](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/weil-crypto121-three-tensor-shore-catalan-quotient.md) keeps the named ballot basis; [Paley cluster pure Mobius](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/04-computation/paley_cluster_pure_moebius_monad.py) distinguishes cancellation from cardinality. Compare the peer's [staircase parity transfer](https://github.com/eliottcassidy2000/each-problem/commit/bdf940cfbfef436ac1f01ea5e5e19f28cf47921e): a separate parity polynomial survives only in the exceptional boundary case. Here rotation cannot separate the 42-carriers, but reflection does. A next problem: which other exact cardinality coincidences among finite graph/tournament carriers admit a rotational equivalence but fail a reflection test?
