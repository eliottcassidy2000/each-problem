# C039: exact mixed-time Rule 90/150 rank, period and observation budget

Read complete conversation lines 19001–19500 (source SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674), containing the even rectangular automaton frame, complementary sectors, and a prime-admissibility counterexample. This extends the [archived six-cell perimeter experiment](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/session126_primegame_symmetry_20261031/metagraph_ca/README.md), without asserting that physical cyclic shifts are unmarked tournament symmetries.

Let N=hm with h=2^r, m odd; R=F₂[X]/(X^N−1). Set A=X+X^(-1) (Rule 90), B=1+A (Rule 150), and let a,b≥0 be independent integer times.

## Whole mixed-time rank
```
rank(A^a B^b) = N − min(2a,h) − 2[3|m] min(b,h).
```
Indeed X^N−1=(X^m−1)^h, with X^m−1 squarefree. Only X+1 divides A and its multiplicity is two; only X²+X+1 divides B and its multiplicity is one, and that factor occurs exactly when 3|m. Each remaining primary factor is a unit for both, so the rank follows from the degree of the gcd (or the local primary dimensions).

At dyadic h, A^h+B^h=I, but these are complementary *idempotents* precisely when m=1 or 3. Otherwise there is a shared unit sector of dimension N−h−2[3|m]h. On it neither automaton projects onto a complementary kernel. To see the sharp converse compare A^(2h) and A^h using the generator Y=X^h of exact order m: their expressions are Y²+Y^(-2) and Y+Y^(-1). These cancel only for m=1,3. The equality of the two sector dimensions at length 24 is therefore a special property, not a universal two-sector decomposition.

## The precise dyadic period lift
Define P_A(m), P_B(m) to be the eventual periods on the odd ring, i.e. lcm of multiplicative orders of nonzero A(ζ), B(ζ) over m-th roots ζ in the algebraic closure. Empty lcm is 1. These are all odd. On the ring N=hm the exact maximal transient and eventual period of the sequence of operators A^t or B^t are:
```
A: transient ceil(h/2), period 1 if m=1, else h P_A(m).
B: transient h[3|m], period max(1,h/2) if m=1 or 3, else h P_B(m).
```
Proof: the nilpotent index on the relevant local primary components follows from the multiplicities above. On a nontrivial m-th root where A or B is a unit, the derivative of both symbols is 1+X^(-2), nonzero except at ζ=1. If d is the odd order of the residue, the polynomial (symbol)^d−1 has simple vanishing at that root, by the chain rule. Raising it to dyadic powers grows the multiplicity exactly by doubling, so lifting its order modulo the h-th power of that factor multiplies d by h. For B at the trivial root, the multiplicity of B−1=A is two, hence period max(1,h/2). A has a nontrivial-root unit as soon as m>1; B has one exactly when m>3. Taking lcm proves the formulas. The odd-clock periods at m=1,3,5,7,9,11,15 for both symbols are respectively 1,1,3,7,7,31,15, checked individually; no assertion they coincide for all odd m. Thus the six-ring identities A³=A and B³=B² conceal different dyadic period exponents, not just different ranks.

## A lossless joint observer, with exact allocation
For all a,b, the two histories x→(A^a x,B^b x) are jointly injective. The two symbols have disjoint zero loci and hence coprime powers; a Bézout identity gives a linear left inverse even over the nonreduced ring. Write d_A=min(2a,h), d_B=2[3|m]min(b,h). The two row spaces have dimensions N−d_A, N−d_B and intersection N−d_A−d_B. Exactly N scalar linear readouts are necessary and sufficient; if k come from A^a and N−k from B^b, the admissible allocations are precisely
```
d_B ≤ k ≤ N−d_A.
```
Necessity is the individual rank bound. Sufficiency: choose a shared basis of the intersection, extend separately to bases of the two row spaces, and distribute the shared basis between observers. The minimum is for arbitrary linear output probes, not necessarily coordinate probes or a quotient by tournament isomorphism.

For the cyclic Gilbreath difference D=1+X acting on parity, A=X^(-1)D² and 1+X³= X D B. Thus A^a is a shifted even-depth difference read and the three-stride difference is its other polynomial companion. The exact mixed budget recovers an entire latent binary tape if both histories are physically named. It does not recover absolute magnitudes, certify prime adjacency, or prove that Gilbreath's leading bit equals 1. This fits the [only scalar finite observation theorem](https://github.com/eliottcassidy2000/math/commit/5ff25d33fc5f2816caf212efb7a8b7eeb44f3580) and [overlapping dyadic component contraction](https://github.com/eliottcassidy2000/math/commit/b6348cefbc8375021195d55230a4c7850f8b5b40): naming common endpoints precedes forgetting them. It also complements the [octal cyclic-cover obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4d16ed753eb68157f09ce550aaeeb8740a9976a0), where a single cyclic clock's lift is more rigid than a product of independent phases.

## Exact replay
956 tests (900 explicit binary column-rank checks at N up to 200, and 56 operator orbit recurrence checks). The rank computation uses cyclic multiplication and Gaussian elimination, independently of the gcd proof.
```js
function mul(a,b,n){let m=(1n<<BigInt(n))-1n,r=0n;while(b){if(b&1n)r^=a;b>>=1n;a=((a<<1n)&m)^(a>>BigInt(n-1))}return r}
function power(a,e,n){let r=1n;while(e){if(e&1)r=mul(r,a,n);e>>=1;a=mul(a,a,n)}return r}
function rank(x,n){let b=[],r=0;for(let i=0;i<n;i++){let v=mul(x,1n<<BigInt(i),n);while(v){let j=v.toString(2).length-1;if(!b[j]){b[j]=v;r++;break}v^=b[j]}}return r}
let checks=0,periods=[];for(let m of [1,3,5,7,9,11,15,21,25])for(let r=0;r<=3;r++){const h=2**r,N=m*h,a=N===1?0n:2n^(1n<<BigInt(N-1)),b=a^1n;for(let i of [0,1,2,h,h+1])for(let j of [0,1,2,h,h+1]){let prod=mul(power(a,i,N),power(b,j,N),N),expect=N-Math.min(2*i,h)-(m%3===0?2*Math.min(j,h):0);if(rank(prod,N)!==expect)throw Error([m,r,i,j]);checks++}
if(m<=15){let small=[];for(let z of [a,b]){let v=1n,seen=new Map(),i=0;while(!seen.has(v)&&i<1000000){seen.set(v,i++);v=mul(v,z,N)}small.push([seen.get(v),i-seen.get(v)])}if(r===0)periods.push({m,base:small});let base=periods.find(z=>z.m===m).base;
let eA=Math.ceil(h/2),eB=m%3===0?h:0,pA=m===1?1:base[0][1]*h,pB=m<=3?Math.max(1,h/2):base[1][1]*h;if(JSON.stringify(small)!==JSON.stringify([[eA,pA],[eB,pB]]))throw Error("period");checks+=2}}console.log(checks,periods)
```
