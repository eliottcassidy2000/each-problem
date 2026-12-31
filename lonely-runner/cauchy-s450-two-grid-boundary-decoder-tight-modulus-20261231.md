# S450: exact two-grid decoder for the anti-Bohr boundary

**PROVED** for the multiplier-coloring / forbidden-interval model, not unrestricted LRC. This transfers [S450 analogy atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-analogy-atlas-s450.md), [HYP-1901](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1901-lrc-anti-bohr-boundary-universality.md), and [the actual interval code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_analogy_atlas_s450.py). Source codex:2026-05-31:S450.

Fix nonzero integer speeds, use absolute values, threshold 1/N with N≥2. Let G be their closed good set on the circle, and K=N·lcm(v). All forbidden endpoints belong to the grid K^(-1)Z/Z. In particular each open grid cell is wholly good or wholly bad. The geometric difference between an isolated unit witness and a positive gap is retained by a *single extra parity digit* of the finite multiplier color chart.

Define binary arrays

    A_j = 1[j/K∈G],
    B_j = 1[(2j+1)/(2K)∈G],  j mod K.

Set C=Σ_j A_j, O=Σ_j B_j and I=Σ_j A_j(1−B_(j−1))(1−B_j). Every entry is a simultaneous divisibility/residue comparison; equivalently a regular circular coloring of the distance graph.

## Exact decoder

    good measure = O/K;
    connected components = C−O;
    isolated witnesses = I;
    distinct unprotected endpoints D = 2(C−O)−I.

If G is empty, these expressions are all zero. 0 is always forbidden so G is never the full circle. The closedness of G implies a good open cell has both endpoints good. Thus G is the finite union of the good elementary closed intervals together with the isolated good grid points. This is a subgraph of the cycle grid without a cycle, with C vertices and O edges; Euler characteristic gives the number of components. The isolated vertices are exactly the I statistic. Every good point where some speed has distance exactly 1/N is a boundary point: for threshold <1/2 the corresponding distance crosses the threshold with nonzero slope, so one adjacent side is bad; at threshold 1/2 the equality is an isolated maximum. Conversely a boundary point must have a tight speed. So D counts two edges of each positive component and each singleton once. The longest cyclic consecutive run of B=1 divided by K is the largest good interval. This is an exact topology/length transfer, not an implication from mere coloring-number data.

At all integer dilations r≥1 of the grid K, let C_r count good sites. Then

    C_r = C+(r−1)O = rK μ + c,

with μ=good measure and c=number of components. In particular C_2−C_1=O, 2C_1−C_2=c. Counting "good multipliers" at two precisions recovers measure and component count exactly, without an asymptotic approximation. In this last formula, however, **scalar counts do not resolve isolated components versus positive intervals**; the marked parity adjacency I and B are the requisite additional observables. This gives a sharp repair of the source's boundary-factorization proposal.

## Tight-case denominator sieve (named cut)

Assume N≥3, and the maximum clearance is exactly 1/N. Every good t is isolated (all positive-length components would require a nonzero interval on which f(t)=1/N, impossible for finitely many nonconstant piecewise-linear distance functions). By the [S431 exact two-sided bracket](https://github.com/eliottcassidy2000/each-problem/commit/8c5715a149cf617537306fafb7845721c52ab9ee), there are positive speeds a,b attaining the threshold on opposite sides. Write t=s/q reduced. A tight equality forces q=Nd, d≥1, and both a,b have gcd(a,q)=gcd(b,q)=d, with

    (a/d)s ≡ 1 mod N,    (b/d)s ≡ −1 mod N.

Their actual sum is divisible by q. Thus every tight maximizing denominator is a multiple of N no greater than 2 max v, and divides a pair sum with the named common gcd condition. Conversely any such pair and s unit modulo q gives a strict local max at 1/N *if and only if* every remaining speed passes the exact residue safety check. This is a finite arithmetic candidate bank with physical port labels. A prime-denominator-only coloring search can miss all such witnesses for composite N, as shown already by the initial segment.

The boundary denominator filter is stronger than testing every grid q≤2 max v, but no existence or tight-locus classification is claimed.

## Exact replay

All 385 supports of sizes 1..4 from [1,10], constructing all grid-point and midcell bits. Compare the D decoder to the independently enumerated physical endpoint bank and check C_2=C+O. Of these supports 364 at their corresponding threshold have positive-length good set. Isolated denominator divisibility checked literally.

```js
let checks=0,good=0;
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function test(S){
 let N=S.length+1,K=N*S.reduce(lcm,1);
 let ok=(a,b)=>S.every(v=>{let z=v*a%b;return N*Math.min(z,b-z)>=b});
 let C=0,O=0,I=0;
 for(let j=0;j<K;j++){
  let x=ok(j,K),l=ok((2*j-1+2*K)%(2*K),2*K),r=ok((2*j+1)%(2*K),2*K);
  C+=+x;O+=+r;
  if(x&&!l&&!r){I++;let d=K/gcd(j,K);if(d%N)throw Error("isolated denom")}
 }
 let ep=new Set;
 for(let v of S)for(let m=0;m<v;m++)for(let s of [-1,1]){
  let t=((N*m+s)*(K/(N*v))%K+K)%K;ep.add(t)
 }
 let D=[...ep].filter(j=>ok(j,K)).length;
 if(D!==2*(C-O)-I)throw Error("boundary");
 let C2=0;for(let j=0;j<2*K;j++)C2+=+ok(j,2*K);
 if(C2!==C+O)throw Error("grid");
 checks++;if(O>0)good++;
}
function rec(S,i){if(S.length)test(S);if(S.length===4)return;for(let j=i;j<=10;j++)rec([...S,j],j+1)}
rec([],1);console.log({checks,good});
```

Three archive joins: [the single-owner incidence universality S430](https://github.com/eliottcassidy2000/each-problem/commit/1cedd2b4cfaa01dba00eb47103120043a7b0e23e) cautions that arbitrary submatrix geometry alone is not integral; [the exact base fan S440](https://github.com/eliottcassidy2000/each-problem/commit/0267e81c2b3934d765e6dec79e52dfa3aab17b6a) gives forced rows; [the Farey component deck S421](https://github.com/eliottcassidy2000/each-problem/commit/a3229ac2b00f239e6ed3cfe0b9baa07a6c52c057) keeps physical component widths. The [Erdős open-versus-closed mask theorem](https://github.com/eliottcassidy2000/each-problem/commit/2854c71e7c40e0d793fe82ebe2e78441039b67e6) likewise distinguishes positive mass from exceptional endpoints. The next arithmetic obligation is a uniform bound on actual paired residue witnesses, not a new coloring analogy.
