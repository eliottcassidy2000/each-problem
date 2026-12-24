# S219 — The duodecimal defect through actual twin-clone collapse and converse branch

[Source S219](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45601) notes 56=48+12−4. We give TWO precise object-level decompositions of the number eight: the natural rooted twin-clone extension has 26 missing sinks and18 extra fibers; within the self-converse branch exactly4 of12 have no adjacent twins, hence8 are twin-reducible. These identities are finite at size6; the exact inverse cycle-index calculus below is all-order.

## Adjacent twin runs and unique skeleton

In a tournament call vertices u,v adjacent twins if every other vertex sees u and v identically; orient their existing arc u→v. Consider the graph of these twin edges. If u and w are both twins of v, their triple is transitive and v must be the middle vertex: equality of exterior contacts forces u→v iff u→w iff v→w (or all reverse). Thus each vertex has at most one incoming and one outgoing twin edge; a connected twin component is a directed path or singleton. No cycle can occur, since along a twin path every earlier vertex beats every later vertex by repeated exterior equality. The entire path is transitive, and outside vertices see it uniformly. Contract every maximal twin run to one vertex, giving a uniquely defined **twin-free skeleton**. If two contracted vertices became twins, the last vertex of the preceding run and first of the later run would already be twins in the original tournament, contradiction. Conversely any transitive inflation of a twin-free skeleton into nonempty ordered blocks has exactly those maximal twin runs. This is a literal unique decomposition; it is not general homogeneous module decomposition (blocks here must be transitive with actual consecutive twins).

The natural map from a rooted (n−1)-perspective to an unrooted n-type is clone the root into an adjacent twin pair, then forget the root. Its image is exactly the twin-reducible types, NOT all U(n). The preimage fiber at T equals Aut(T)-orbits of adjacent twin pairs. Proof: collapsing such pair yields a smaller tournament with named surviving position, and cloning gives back the marked pair and board. The direction of the twin pair canonically orders the two endpoints, removing ambiguity. Inside a maximal run of k vertices there are k−1 adjacent positions, and no automorphism reverses the transitive run; across runs automorphisms are precisely those of the skeleton preserving block sizes. Thus for each orbit of skeleton blocks of common size k the contribution to rooted preimages is k−1. Total preimages over children is P(n−1). This gives a combinatorial explanation of the many-to-one unrooting step of S216 without arbitrary incident-word choices.

## Exact small arithmetic

At n6, twin-pair fiber histogram:
0→26 ordinary types,1→18,2→8,3→3,5→1.
Thus rooted 5-perspectives number 18+16+9+5=48; only30 distinct sinks occur;18 extra rooted states from collisions. Difference U6−P5=26−18=8. At n5, histogram0→5,1→4,2→2,4→1 gives12 rooted preimages and12 ordinary types even though the clone map misses five and duplicates five. So early equality does NOT imply this natural map is a bijection. No such unrooting shortcut persists.

Within the twelve self-converse size6 types, exactly four are twin-free, canonical masks83,87,154,1332 (same edge-bit numbering as S218). The other eight are twin-reducible. Hence U6−P5=8=SC6−SC_twinfree6=12−4. The four is an actual subclass of the converse branch; cardinality happens to equal U4 but no claim it is an unmarked size4 object. The self-converse twin-reducible eight are inside the clone image, not the omitted26; thus no false inclusion between these two distinct decompositions. At n7 the deficit is160 while SC−SC_twinfree=88−69=19; the numerical coincidence is local.

Exact ordinary histogram controls through n7:
```json
[
  {
    "n": 2,
    "U": 1,
    "Pprev": 1,
    "hist": {
      "1": 1
    },
    "twinfree": 0,
    "sc": 1,
    "selfTwinfree": 0
  },
  {
    "n": 3,
    "U": 2,
    "Pprev": 2,
    "hist": {
      "0": 1,
      "2": 1
    },
    "twinfree": 1,
    "sc": 2,
    "selfTwinfree": 1
  },
  {
    "n": 4,
    "U": 4,
    "Pprev": 4,
    "hist": {
      "0": 2,
      "1": 1,
      "3": 1
    },
    "twinfree": 2,
    "sc": 2,
    "selfTwinfree": 0
  },
  {
    "n": 5,
    "U": 12,
    "Pprev": 12,
    "hist": {
      "0": 5,
      "1": 4,
      "2": 2,
      "4": 1
    },
    "twinfree": 5,
    "sc": 8,
    "selfTwinfree": 5
  },
  {
    "n": 6,
    "U": 56,
    "Pprev": 48,
    "hist": {
      "0": 26,
      "1": 18,
      "2": 8,
      "3": 3,
      "5": 1
    },
    "twinfree": 26,
    "sc": 12,
    "selfTwinfree": 4
  },
  {
    "n": 7,
    "U": 456,
    "Pprev": 296,
    "hist": {
      "0": 255,
      "1": 134,
      "2": 47,
      "3": 14,
      "4": 5,
      "6": 1
    },
    "twinfree": 255,
    "sc": 88,
    "selfTwinfree": 69
  }
]
```
Census by canonicalizing all labeled masks via actual permutations (orbit representatives only), computing twin edges via exterior orientation equality, and quotienting those edges by the ordinary automorphism group. Thus Pprev was independently recovered from real preimage fibers.

## All-order ordinary cycle-index inversion

Let Z_T(p_1,p_2,…) be ordinary tournament cycle index: sum over labeled tournaments and their automorphisms of product p_{cycle length}, divided by n!, summed over n≥0. Let Z_F be the corresponding twin-free skeleton cycle index. Aut of an inflation is exactly the weight-preserving subgroup of Aut skeleton (each transitive run is rigid). On a cycle of ℓ skeleton vertices of common block size k, the positional lift gives k permutation cycles of length ℓ. By the groupoid orbit sum, summing all invariant positive block sizes contributes p_ℓ/(1−p_ℓ) for that skeleton cycle. Hence
Z_T(p)=Z_F(p_l/(1−p_l) for all l),
Z_F(q)=Z_T(q_l/(1+q_l) for all l).
This is an exact formal inverse (each substitution has zero constant term), not a partition fit. Setting q_l=x^l yields ordinary twin-free OGF directly from the odd-partition Burnside backend of S211. On labeled EGF (only p1=z) it is T_F(z)=T(z/(1+z)), giving f_n=∑_{k=1}^n (-1)^(n-k) binom(n−1,k−1) n!/k! ·2^binom(k,2), f0=1.

## Anti-cycle-index inversion: the fixed singleton changes the substitution

Use twisted cycle index Z_T^−(p) with anti-automorphisms instead, whose coefficients are exact as in S216. An anti-automorphism sends a transitive block to an oppositely ordered block. On a skeleton anti-cycle of even length ℓ, positional reversal cancels over an even circuit, so size k contributes k cycles of length ℓ: p_l/(1−p_l) again. But the at most one fixed skeleton singleton can inflate to an internally reversed transitive block. Its contribution summed over all positive lengths is
(p1+p2)/(1−p2)
(odd size2j+1 gives p1 p2^j, even positive2j gives p2^j). The anti-map uniquely lifts after invariant sizes are chosen, and the same weighted orbit argument applies. Therefore Z_F^− is obtained from Z_T^− by inverse substitutions
p_{2l}=q_{2l}/(1+q_{2l}),
p1=(q1−q2)/(1+q2).
Set q_l=x^l to get the ordinary count of self-converse twin-free classes, including the empty object. The negative singleton term is indispensable: omitting it would wrongly count size2 as twin-free.

Exact expansion from ordinary and anti odd-partition weights, through14:
```json
[
  {
    "n": 0,
    "tf": "1",
    "sc_tf": "1"
  },
  {
    "n": 1,
    "tf": "1",
    "sc_tf": "1"
  },
  {
    "n": 2,
    "tf": "0",
    "sc_tf": "0"
  },
  {
    "n": 3,
    "tf": "1",
    "sc_tf": "1"
  },
  {
    "n": 4,
    "tf": "2",
    "sc_tf": "0"
  },
  {
    "n": 5,
    "tf": "5",
    "sc_tf": "5"
  },
  {
    "n": 6,
    "tf": "26",
    "sc_tf": "4"
  },
  {
    "n": 7,
    "tf": "255",
    "sc_tf": "69"
  },
  {
    "n": 8,
    "tf": "4602",
    "sc_tf": "80"
  },
  {
    "n": 9,
    "tf": "147095",
    "sc_tf": "2449"
  },
  {
    "n": 10,
    "tf": "8228360",
    "sc_tf": "5704"
  },
  {
    "n": 11,
    "tf": "814376271",
    "sc_tf": "267057"
  },
  {
    "n": 12,
    "tf": "144675514036",
    "sc_tf": "1183068"
  },
  {
    "n": 13,
    "tf": "46750576790829",
    "sc_tf": "93819229"
  },
  {
    "n": 14,
    "tf": "27782162886369788",
    "sc_tf": "770045656"
  }
]
```
The formulas independently reproduce every directly enumerated ordinary and self-converse twin-free count through7. They allow arbitrary finite depth via partition and polynomial multiplication, without graph canonicalization. This is precisely the new signed sidecar missed by the ordinary clone OGF.

## Replay of inverse

```js
function part(n,lo=1){if(!n)return[[]];let R=[];for(let v=lo;v<=n;v+=2)for(let q of part(n-v,v))R.push([v,...q]);return R}
let gcd=(a,b)=>b?gcd(b,a%b):a,fac=n=>{let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x};
function weight(L){let M=new Map,o=L.reduce((s,v)=>s+(v-1)/2,0);for(let i=0;i<L.length;i++){M.set(L[i],(M.get(L[i])||0)+1);for(let j=0;j<i;j++)o+=gcd(L[i],L[j])}let z=1n;for(let [l,k]of M)z*=BigInt(l)**BigInt(k)*fac(k);return{o,z}}
let N=14,F=fac(N),ord=Array(N+1).fill(0n),sc=Array(N+1).fill(0n);function mul(a,b){let c=Array(N+1).fill(0n);for(let i=0;i<=N;i++)if(a[i])for(let j=0;j+i<=N;j++)if(b[j])c[i+j]+=a[i]*b[j];return c}let one=Array(N+1).fill(0n);one[0]=1n;
function q(l){let a=Array(N+1).fill(0n);for(let k=1;k*l<=N;k++)a[k*l]=k%2?1n:-1n;return a}
let q1=Array(N+1).fill(0n);for(let i=0;2*i+1<=N;i++){q1[2*i+1]+=i%2?-1n:1n;if(2*i+2<=N)q1[2*i+2]+=i%2?1n:-1n}
for(let n=0;n<=N;n++)for(let L of part(n)){let {o,z}=weight(L),a=one;for(let l of L)a=mul(a,q(l));let w=F/z*(1n<<BigInt(o));for(let i=0;i<=N;i++)ord[i]+=w*a[i]}
for(let m=0;2*m<=N;m++)for(let L of part(m)){let{o,z}=weight(L);for(let e=0;e<=1&&2*m+e<=N;e++){let a=one;for(let l of L)a=mul(a,q(2*l));if(e)a=mul(a,q1);let w=F/z*(1n<<BigInt(2*o+e*L.length));for(let i=0;i<=N;i++)sc[i]+=w*a[i]}}
console.log(ord.map((x,n)=>[n,String(x/F),String(sc[n]/F)]))
```

## Three historical roots and peer bridge

[S211 permanent perspective break](https://github.com/eliottcassidy2000/each-problem/commit/d2ce9a76bba09e5bd2cfacd0fc48790755584db8), [S216 exact anti-cycle weights](https://github.com/eliottcassidy2000/each-problem/commit/662e82a5a7f2a93dfcb8b6816c61949961fc0bad), [S218 physical deletion matching](https://github.com/eliottcassidy2000/each-problem/commit/8240c983b8e1bc3047f8fb4a3dd4c99cecb81568) now connect via the unique twin-free skeleton. KPS's twin-type resource barrier for bipartite domination and Germain's finite clone bank obstruction motivate retaining actual run sizes, while Lagrange's Paley twin-apex gap law highlights why two contacts can disclose information absent from single-root readout. This is a literal species/groupoid inverse for the tournament twin clone operation, not arbitrary twin-type compression in bipartite graphs, and not an unrestricted open-problem proof.
