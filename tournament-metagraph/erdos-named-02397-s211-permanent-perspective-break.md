# S211 — The A000568 perspective equality breaks permanently, with exact successor weight

[Source S211](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46094) observes U(6)=56 vs P(5)=48 after the early 2→4→12 matches. Here U(n) is the number of ordinary tournament isomorphism classes; P(n) counts all vertex perspectives, namely pairs (T, vertex orbit under Aut(T)) over those classes. **The equality U(n+1)=P(n) holds exactly n=1,2,3,4 and NEVER again.** We give an exact weighted successor formula and a termwise reason that no extra neighborhood depth can restore the scalar equality.

## Burnside perspective and exact successor formula

Let λ range over partitions of n into odd cycle lengths l_1,…,l_c. Write s=m_1(λ), z_λ=∏_j j^{m_j}m_j!, and
o(λ)=∑_i(l_i−1)/2+∑_{i<j}gcd(l_i,l_j), w(λ)=2^{o(λ)}/z_λ.
An automorphism of a tournament cannot have an even cycle (a power reverses an opposite edge). For odd cycle lengths, unordered edge orbits never reverse; each has two independent orientation choices. Within an odd cycle there are (l−1)/2 orbits; between two cycles there are gcd(l_i,l_j). Thus Burnside gives
U(n)=∑w(λ), P(n)=∑s w(λ).
The latter follows by acting simultaneously on labeled tournaments and named vertices: only fixed vertices contribute.

Add ONE fixed point to an admissible permutation type. Its new weight is precisely
w(λ⊔1)= **2^c/(s+1)** ·w(λ).
The new vertex has one independent arc bit per old permutation cycle; the denominator factor is the enlarged fixed-point factorial. All target types with at least one singleton occur exactly once in this construction. Denote by R(n+1) the sum of weights of target partitions with no singleton. The exact successor identity is
U(n+1)=∑_{λ of n} [2^c/(s+1)] w(λ)+R(n+1).
This is a cycle-type weighted observer, not a metric on unrooted graph distance. It answers what extra register is required: keep BOTH total cycle count c and fixed-vertex count s, and keep the rootless slice separately. Counting rooted perspectives alone discards c and rootless permutations. For higher ordered k-root perspectives, the same weight is multiplied by (s)_k; these factorial moments recover the fixed-point distribution but not directly the joint cycle count c. Equivalently the nonrootless successor sum is ∫₀¹∑_λ w(λ)2^c x^s dx; the power 2^c prices the binary incident-word degrees of freedom exactly.

## Permanent strict inequality

Subtract P(n):
D(n)=R(n+1)+∑w(λ)[2^c/(s+1)−s].
The sign of each summand is the sign of 2^(s+t)−s(s+1), where t=c−s is the number of nontrivial cycles.
For n≥5, if t=0 then s=n≥5 and 2^s>s(s+1). If t≥1:
* s=0 is strictly positive, s=1 gives 2^(s+t)≥4>2;
* s=2,3,4 gives respectively ≥8,16,32, greater than 6,12,20;
* s≥5 follows from 2^s>s(s+1).
So EVERY admissible old cycle type contributes strictly positive, even before the rootless slice. This proves permanent break. The four early equalities follow directly from the same finite formula. Furthermore for n≥6, each s≥1 term has 2^c/[s(s+1)]≥4/3: for t≥1 the smallest factor occurs at s=2 or3, and for the identity s=n≥6 it is larger. Hence U(n+1)≥(4/3)P(n) for all n≥6.

At the exact first break n5, the three old-type signed contributions are 128/45 (1^5),16/9 (3·1²),8/5 (5). Their sum is 56/9=6.222…, while the rootless 3+3 target type contributes 32/18=16/9. Total8. **Rootlessness explains only 2/9 of the first deficit**, not all eight. The remainder is the changed orbit weight of ordinary fixed-point types.

## Asymptotic mismatch

The identity type gives weight I_n=2^binom(n,2)/n!. A nonidentity admissible permutation moving a vertices has at most a/3 nontrivial cycles. Between moved and fixed vertices the orbit loss is at least 2a(n−a)/3; within the moved support every edge orbit has length ≥3 (no fixed unordered edge, all orders odd), losing at least (2/3)binom(a,2). Total loss≥a(2n−a−1)/3≥a(n−1)/3. At most n^a permutations have support a. Summing a≥3 gives relative nonidentity mass O(n³2^(−n)) by the geometric bound n·2^(-(n−1)/3). Thus U(n)=I_n(1+O(n³2^(−n))) and P(n)=nI_n(1+O(n³2^(−n))) (because s≤n). Consequently
U(n+1)/P(n) = [2^n/(n(n+1))](1+O(n³2^(−n))).
The mismatch grows exponentially modulo the polynomial factor. It does not arise from an arbitrarily deep vertex-neighborhood failure; it is the growing weight of incident orientation strings versus their rooted orbit count.

## Exact controls

[
  {
    "n": 1,
    "U": "1",
    "P": "1",
    "nextU": "1",
    "D": "0"
  },
  {
    "n": 2,
    "U": "1",
    "P": "2",
    "nextU": "2",
    "D": "0"
  },
  {
    "n": 3,
    "U": "2",
    "P": "4",
    "nextU": "4",
    "D": "0"
  },
  {
    "n": 4,
    "U": "4",
    "P": "12",
    "nextU": "12",
    "D": "0"
  },
  {
    "n": 5,
    "U": "12",
    "P": "48",
    "nextU": "56",
    "D": "8"
  },
  {
    "n": 6,
    "U": "56",
    "P": "296",
    "nextU": "456",
    "D": "160"
  },
  {
    "n": 7,
    "U": "456",
    "P": "3040",
    "nextU": "6880",
    "D": "3840"
  },
  {
    "n": 8,
    "U": "6880",
    "P": "54256",
    "nextU": "191536",
    "D": "137280"
  },
  {
    "n": 9,
    "U": "191536",
    "P": "1716608",
    "nextU": "9733056",
    "D": "8016448"
  },
  {
    "n": 10,
    "U": "9733056",
    "P": "97213472",
    "nextU": "903753248",
    "D": "806539776"
  },
  {
    "n": 11,
    "U": "903753248",
    "P": "9937755904",
    "nextU": "154108311168",
    "D": "144170555264"
  },
  {
    "n": 12,
    "U": "154108311168",
    "P": "1849103423168",
    "nextU": "48542114686912",
    "D": "46693011263744"
  }
]

[Literal Burnside replay]
```js
function parts(n,lo=1){if(!n)return[[]];let R=[];for(let j=lo;j<=n;j+=2)for(let t of parts(n-j,j))R.push([j,...t]);return R}
let gcd=(a,b)=>b?gcd(b,a%b):a,fac=n=>{let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x};
function count(n){let F=fac(n),u=0n,p=0n;for(let L of parts(n)){let c=L.length,s=L.filter(x=>x===1).length,or=L.reduce((sum,x)=>sum+(x-1)/2,0),M=new Map;for(let i=0;i<c;i++){M.set(L[i],(M.get(L[i])||0)+1);for(let j=i+1;j<c;j++)or+=gcd(L[i],L[j])}let z=1n;for(let [l,k] of M)z*=BigInt(l)**BigInt(k)*fac(k);let val=(F/z)*(1n<<BigInt(or));u+=val;p+=BigInt(s)*val}return{U:u/F,P:p/F}}
for(let n=1;n<=12;n++){let a=count(n),b=count(n+1);console.log(n,a.P,b.U,b.U-a.P)}
```

## Transfer to historical insights

[S210 signed-Pfaffian SCC necklace](https://github.com/eliottcassidy2000/each-problem/commit/d7ee9bc7768d22738b08c6f5220f504d93812731) supplies a different exact quotient with cyclic instead of ordered composition. S48 antipodal winding Burnside, S57 named observer inversion, and S38 natural cut-cycle section illustrate retaining the missing cycle/vertex register. Noether S271's identity-tilted Burnside mass is directly relevant to the asymptotic bound, while Shannon S81's gauge-orbit inventory is the local generalization of counting incident binary bits by cycle orbits. This result establishes the permanent comparison of rooted and unrooted counts; no proof of a successor-only graph distance or Chan–Pak identity. Next compute mixed cycle perspective inventories that reconstruct joint (s,c), and ask when a physically defined metagraph tiling statistic realizes those weights rather than only matching totals.
