# Transfer 705 — arbitrarily long literal packing agreement with an exact dyadic carry horizon

[KPS S116n6](https://github.com/eliottcassidy2000/math/commit/b8219ee04d10377870a22b18261d4d622b8e68c5) identifies an odd Hamilton count's least bit with absence of binary overflow and attributes the two forbidden integers to a joint modular carry. Rédei fixes only the least bit. [Transfer 703](https://github.com/eliottcassidy2000/each-problem/commit/e5d5f91b96ac8b53a0f63e4c2f78e067afd22f7c) already refutes the scalar cuboid explanation. Here we instead construct physical tournament packing polynomials with *arbitrarily many exactly identical leading coefficients* but a precisely located, nonzero dyadic discrepancy in their actual Hamilton counts.

Write P_T(x)=Σ alpha_i x^i for the independent odd-cycle packing polynomial, so H(T)=P_T(2). For nonnegative t and B≥t+2 there are two equal-order tournaments with identical alpha_0,...,alpha_t, differing first at alpha_(t+1), and
```
v₂(H(T+)−H(T−))=(B+1)(t+1)+t(t+1)/2−v₂(t+1).
```
The valuation of their first unequal packing coefficient difference is exactly
```
B(t+1)+t(t+1)/2−v₂(t+1).
```
The two boards are explicit ordinal sums of strong single-backarc pieces, optionally padded with singleton blocks to equalize order. They are **not asserted strong as wholes**. The construction is finite for every t,B but is not size-efficient.

## Physical stock and exact q-Prouhet trade
Let a single-backarc piece on d+2 vertices be the ascending transitive order with only the first-to-last arc reversed. Every directed cycle includes that last-to-first arc; ascending subsets of the d interior vertices give its directed cycles, odd iff the subset size is odd. Consequently no two cycles are disjoint, alpha1=2^(d−1), and its polynomial is 1+2^(d−1)x. The ordinary Hamilton count is 1+2^d, by the packing formula or by putting each internal vertex before or after the reversed arc in a spanning path. The piece is strongly connected.

Set m_j=2^(B+j), j=0,...,t+1, and define the integer signed weights c_j by
```
Q(z)=∏_(r=0)^t (z−2^r)=Σ_(j=0)^(t+1)c_j z^j.
```
For each c_j>0 take c_j copies of the single-backarc piece with d=B+j+1 on the plus side; for negative c_j use −c_j copies on the minus side. Ordinal joins multiply these polynomials, so
```
P_+(x)/P_-(x)=∏_j (1+m_j x)^c_j.
```
Padding the shorter side with singleton blocks multiplies its polynomial by 1. The signed power moments satisfy
```
S_i=Σ_j c_j m_j^i =2^(Bi)Q(2^i),
S_i=0 (0≤i≤t),    S_(t+1)≠0.
```
Take the formal logarithm in Q[[x]]:
```
log(P_+/P_-)=Σ_(i>t)(−1)^(i−1) S_i x^i/i.
```
The first nonzero power of the log agrees with that of P_+/P_-−1, and because P_-(0)=1 it also agrees with that of P_+−P_-. For i>t, each 2^i−2^r has valuation r, so v₂(S_i)=Bi+t(t+1)/2. This proves both exact coefficient agreement and the valuation of the first unequal coefficient.

## What the carry does at x=2

All factors 1+2m_j belong to 1+4Z₂. Substitute x=2 in the convergent 2-adic logarithm to obtain summands of valuation
```
L_i=(B+1)i+t(t+1)/2−v₂(i), i≥t+1.
```
The first term is the unique minimum: for i=t+1+k, k≥1, use v₂(i)≤i−1=t+k and B≥t+2 to get L_i−L_(t+1)≥(t+3)k−t−k>0. There is no cancellation in the lowest 2-adic term. For a 2-adic unit U∈1+4Z₂, its log has v₂(log U)=v₂(U−1), since the first term of the log uniquely minimizes valuation. Therefore log(H_+/H_−) has the same valuation as H_+−H_−, H_− odd. This yields the asserted exact horizon. It is the *first differing bit index*: all lower bits agree even though the underlying coefficient polynomial has changed already in degree t+1.

This does not provide an inverse for a general packing polynomial from finitely many reads. Rather it is an infinite set of explicit ambiguity witnesses, and shows that the length of agreement of exact packing coefficients and the length of agreement of an actual integer Hamilton read can both be engineered. For equal lower coefficient data the common H-prefix can last far beyond the formal degree cutoff because of source valuations. The known [all-modulus strong residue theorem](https://github.com/eliottcassidy2000/math/commit/6a466067e7ffa50cabafa26c8557e91b62360d4b) supplies an entirely different obstruction to modular nonattainment; this q-Prouhet construction retains actual lower packing coefficients instead of treating scalar residues as sufficient.

## Replay
Integer modular powers avoid computing huge Hamilton counts. Check all moment equalities and the exact first differing bit for t=0,...,24 and three permitted values B=t+2,t+3,t+5.
```js
const v2=n=>{let v=0;while(n%2n===0n){v++;n/=2n}return v};
const pow=(x,e,m)=>{let y=1n;while(e){if(e&1n)y=y*x%m;e>>=1n;x=x*x%m}return y};
let checks=0;
for(let t=0;t<=24;t++)for(let B of [t+2,t+3,t+5]){
 let c=[1n];
 for(let r=0;r<=t;r++){
  let a=Array(c.length+1).fill(0n);
  c.forEach((v,j)=>{a[j]-=v*(1n<<BigInt(r));a[j+1]+=v});c=a;
 }
 let V=(B+1)*(t+1)+t*(t+1)/2-v2(BigInt(t+1)),M=1n<<BigInt(V+2),p=1n,q=1n;
 c.forEach((v,j)=>{
  let z=1n+(1n<<BigInt(B+j+1));
  if(v>0n)p=p*pow(z,v,M)%M;else q=q*pow(z,-v,M)%M;
 });
 let dx=(p-q+M)%M;if(!dx||v2(dx)!==V)throw Error([t,B,V]);
 for(let i=0;i<=t;i++){
  let s=c.reduce((s,v,j)=>s+v*(1n<<BigInt((B+j)*i)),0n);
  if(s)throw Error("power");checks++;
 }checks++;
}
console.log(checks); // 1050
```
The factor weights are signed bookkeeping only; all actual tournaments are ordinary unweighted positive pieces and their counts are nonnegative.

## Cross-topic lenses
- [Gauss's Prouhet apex boundary repair](https://github.com/eliottcassidy2000/math/commit/9a36d7cca90601dc586dfc1713cd0d851d63423c) keeps the cancellation order distinct from the surviving phase. In this multiplicative packing model the q-Prouhet trade cancels formal log moments, and its first nonzero valuation is kept.
- [GRH rational-square knot Vandermonde](https://github.com/eliottcassidy2000/math/commit/ecdf1c7efe8c63e43445bf90dc44a882387f86b1) uses common support moment cancellation while retaining marks. Here the powers 2^j provide exact geometric knots.
- [Prime-power Fourier inertia q-binomial](https://github.com/eliottcassidy2000/math/commit/b3bf5009abdc9fbddfa65e043477f5beb375a532) factors a signed product before summing strata. The integer factors Q(2^i) similarly identify a first nonvanishing moment without a sign-of-total heuristic.
- [Peer cyclotomic pole noncancellation](https://github.com/eliottcassidy2000/math/commit/7892aa068c1fc927eb1afe2a6b920d9a1b8e9308) uses a unique minimum p-adic valuation rather than positivity to detect the surviving residue. Here that exact minimum fixes the first unequal Hamilton bit. This is not a proof of analytic continuation or Chan–Pak coverage. The coefficient-versus-carry distinction is the same typed mark as the residue-tree precision atlas.
