# S261 — prime-cycle perspective monodromy and the first nonmodule defect

[Archived S261](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43606) identifies the shifted rooted count break P(5)=48 < U(6)=56 and asks for controlled forgetting at non-node carriers. Here a genuinely cyclic mark has a precise failure of forgetting: its rotation can extend to the outside without the marked set being a module.

## Definitions

Let p be an odd prime. A marked directed p-cycle is an ordered list of p distinct vertices whose consecutive arcs (including closure) point forward, modulo cyclic rotation, not reflection. Chords of this marked cycle are arbitrary. Count isomorphism classes of the entire tournament plus this mark. Let R_p(n) count those marked objects where the chosen one-step cyclic rotation extends to an automorphism of the tournament. Since p is prime, the image of the mark stabilizer in C_p is either trivial or full. Let M_p(n) count the rotatable objects where the marked p-set is a module (all external vertices have uniform orientation to it).

An ordered cycle perspective count O and cyclic-order perspective count C satisfy C=(O+(p−1)R_p)/p: each freely marked object gives p ordered perspectives, each rotatable object gives one. R_p is the **exact correction**, not a raw count of cyclic p-faces.

## All-order theorem

Put m=n−p. For an odd partition λ=(l_1,...,l_k) of m, define a_j=multiplicity of j, z_λ=product j^{a_j} a_j!, and

```
e(λ)=sum_i (l_i−1)/2 + sum_{i<j} gcd(l_i,l_j)
R_p(n)=2^((p−3)/2) sum_{λ odd partition m} 2^(e(λ)+sum_i gcd(p,l_i))/z_λ.
M_p(n)=2^((p−3)/2) sum_{λ odd partition m} 2^(e(λ)+k)/z_λ.
```

Proof: fix an ordered directed cycle 0,1,...,p−1. Isomorphism classes of completions with this ordered mark are orbits under S_m. Rotation on the distinguished p vertices commutes with S_m. The number of S_m-orbits fixed by that rotation equals (1/m!) times the sum over σ in S_m of the number of labelled completions fixed by the combined rotation and σ (twisted Burnside, or count pairs (completion,σ) and divide by orbit size). Only odd cycles in σ can occur: an even permutation cycle would eventually swap some pair of vertices in the purported tournament automorphism. For odd λ the internal rim arc orbits number e(λ); between distinguished cycle and a cycle l_i there are gcd(p,l_i) orbits. Each has two independent directions. On the distinguished p-cycle, there are (p−1)/2 unoriented difference pairs, with the unit difference fixed by the directed polygon, leaving (p−3)/2 binary choices. This proves R. For a module the same argument gives only one exterior orientation bit per cycle l_i. Alternately contract the marked module to a root, obtaining M=2^((p−3)/2)P_node(n−p+1), with internal rotational chord pattern retained. An external relabelling cannot alter that pattern. Thus both formulas count actual marked tournament objects.

## Exact first failure and next entire block

The first nonmodule rotation occurs at n=2p, because gcd(p,l_i)=1 for all l_i<p. At first failure, λ=(p) is the only nontrivial summand in the difference. Set

```
D_p=R_p(2p)−M_p(2p)=2^(p−2)(2^p−2)/p.
```

At p=3,5,7,11 the first losses are 4,48,576,95232. This is a literal 3→5→7 transition: the first nonmodule cyclic perspective debt at p=5 is 48, the same number as the size-five node-perspective count, but the roles are different (two marked cycle clocks at n=10, vs all rooted types at n=5).

For 0≤r<p, there is exactly one p-divisible cycle in every contributing partition of p+r: λ=(p,μ). Its interactions with every μ part contribute one each, and the remaining marked cycle contributes another one each. Hence

```
R_p(2p+r)−M_p(2p+r)
 =D_p Σ_{μ odd partition r} 2^(e(μ)+2 length(μ))/z_μ
 =D_p * P_ordered-pair(r+2)/2.
```

Here P_ordered-pair(t) is the number of tournament isotypes with two distinct ordered marked vertices: their mutual edge contributes the factor two. The quotient is integral since I can choose the direction of that fixed edge independently. Universally, the first block of the failure ladder scales by **the same two-owner perspective sequence**, not the new prime's own clock. Multipliers r=0,1,2,3 are 1,4,16,88 when admissible (r<p). At r=p additional simultaneous p-clocks appear and change the formula (p3 at n9 gives448 rather than352). This is exactly the kind of operation-dependent forgetting defect sought by S261.

## Data and independent checks

```json
[
  {
    "p": 3,
    "n": 3,
    "R": "1",
    "M": "1",
    "extra": "0"
  },
  {
    "p": 3,
    "n": 4,
    "R": "2",
    "M": "2",
    "extra": "0"
  },
  {
    "p": 3,
    "n": 5,
    "R": "4",
    "M": "4",
    "extra": "0"
  },
  {
    "p": 3,
    "n": 6,
    "R": "16",
    "M": "12",
    "extra": "4"
  },
  {
    "p": 3,
    "n": 7,
    "R": "64",
    "M": "48",
    "extra": "16"
  },
  {
    "p": 3,
    "n": 8,
    "R": "360",
    "M": "296",
    "extra": "64"
  },
  {
    "p": 3,
    "n": 9,
    "R": "3488",
    "M": "3040",
    "extra": "448"
  },
  {
    "p": 5,
    "n": 5,
    "R": "2",
    "M": "2",
    "extra": "0"
  },
  {
    "p": 5,
    "n": 6,
    "R": "4",
    "M": "4",
    "extra": "0"
  },
  {
    "p": 5,
    "n": 7,
    "R": "8",
    "M": "8",
    "extra": "0"
  },
  {
    "p": 5,
    "n": 8,
    "R": "24",
    "M": "24",
    "extra": "0"
  },
  {
    "p": 5,
    "n": 9,
    "R": "96",
    "M": "96",
    "extra": "0"
  },
  {
    "p": 5,
    "n": 10,
    "R": "640",
    "M": "592",
    "extra": "48"
  },
  {
    "p": 5,
    "n": 11,
    "R": "6272",
    "M": "6080",
    "extra": "192"
  },
  {
    "p": 5,
    "n": 12,
    "R": "109280",
    "M": "108512",
    "extra": "768"
  },
  {
    "p": 5,
    "n": 13,
    "R": "3437440",
    "M": "3433216",
    "extra": "4224"
  },
  {
    "p": 7,
    "n": 7,
    "R": "4",
    "M": "4",
    "extra": "0"
  },
  {
    "p": 7,
    "n": 8,
    "R": "8",
    "M": "8",
    "extra": "0"
  },
  {
    "p": 7,
    "n": 9,
    "R": "16",
    "M": "16",
    "extra": "0"
  },
  {
    "p": 7,
    "n": 10,
    "R": "48",
    "M": "48",
    "extra": "0"
  },
  {
    "p": 7,
    "n": 11,
    "R": "192",
    "M": "192",
    "extra": "0"
  },
  {
    "p": 7,
    "n": 12,
    "R": "1184",
    "M": "1184",
    "extra": "0"
  },
  {
    "p": 7,
    "n": 13,
    "R": "12160",
    "M": "12160",
    "extra": "0"
  },
  {
    "p": 7,
    "n": 14,
    "R": "217600",
    "M": "217024",
    "extra": "576"
  },
  {
    "p": 7,
    "n": 15,
    "R": "6868736",
    "M": "6866432",
    "extra": "2304"
  },
  {
    "p": 7,
    "n": 16,
    "R": "388863104",
    "M": "388853888",
    "extra": "9216"
  },
  {
    "p": 7,
    "n": 17,
    "R": "39751074304",
    "M": "39751023616",
    "extra": "50688"
  },
  {
    "p": 11,
    "n": 11,
    "R": "16",
    "M": "16",
    "extra": "0"
  },
  {
    "p": 11,
    "n": 12,
    "R": "32",
    "M": "32",
    "extra": "0"
  },
  {
    "p": 11,
    "n": 13,
    "R": "64",
    "M": "64",
    "extra": "0"
  },
  {
    "p": 11,
    "n": 14,
    "R": "192",
    "M": "192",
    "extra": "0"
  },
  {
    "p": 11,
    "n": 15,
    "R": "768",
    "M": "768",
    "extra": "0"
  },
  {
    "p": 11,
    "n": 16,
    "R": "4736",
    "M": "4736",
    "extra": "0"
  },
  {
    "p": 11,
    "n": 17,
    "R": "48640",
    "M": "48640",
    "extra": "0"
  },
  {
    "p": 11,
    "n": 18,
    "R": "868096",
    "M": "868096",
    "extra": "0"
  },
  {
    "p": 11,
    "n": 19,
    "R": "27465728",
    "M": "27465728",
    "extra": "0"
  },
  {
    "p": 11,
    "n": 20,
    "R": "1555415552",
    "M": "1555415552",
    "extra": "0"
  },
  {
    "p": 11,
    "n": 21,
    "R": "159004094464",
    "M": "159004094464",
    "extra": "0"
  },
  {
    "p": 11,
    "n": 22,
    "R": "29585654865920",
    "M": "29585654770688",
    "extra": "95232"
  },
  {
    "p": 11,
    "n": 23,
    "R": "10096440820199424",
    "M": "10096440819818496",
    "extra": "380928"
  },
  {
    "p": 11,
    "n": 24,
    "R": "6361859678638221312",
    "M": "6361859678636697600",
    "extra": "1523712"
  },
  {
    "p": 11,
    "n": 25,
    "R": "7445020318569835872256",
    "M": "7445020318569827491840",
    "extra": "8380416"
  }
]
```

Independent direct enumeration: fix cyclic order 0..p−1, enumerate all remaining arc bits, quotient by C_p×S_(n−p), and test if one-step rotation has an extending σ. Then test literal module uniformity. Results:

```json
[
  {
    "n": 3,
    "p": 3,
    "rot": 1,
    "mod": 1,
    "boards": 1
  },
  {
    "n": 4,
    "p": 3,
    "rot": 2,
    "mod": 2,
    "boards": 8
  },
  {
    "n": 5,
    "p": 3,
    "rot": 4,
    "mod": 4,
    "boards": 128
  },
  {
    "n": 6,
    "p": 3,
    "rot": 16,
    "mod": 12,
    "boards": 4096
  },
  {
    "n": 7,
    "p": 3,
    "rot": 64,
    "mod": 48,
    "boards": 262144
  },
  {
    "n": 5,
    "p": 5,
    "rot": 2,
    "mod": 2,
    "boards": 32
  },
  {
    "n": 6,
    "p": 5,
    "rot": 4,
    "mod": 4,
    "boards": 1024
  },
  {
    "n": 7,
    "p": 5,
    "rot": 8,
    "mod": 8,
    "boards": 65536
  }
]
```

The formula and direct enumeration agree across these 332,969 completions (see exact counts per row). The formula gives unbounded n, not only the small enumeration.

## Cross-archive use

* [First-42 node/converse Burnside atlas](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/research/first-42-tournament-sizing-root-converse-burnside.md) supplies ordinary/converse cycle counts. The distinguished clock changes the gcd exponent, so root-only perspective cannot stand in for it.
* [Single moving support theorem](https://github.com/eliottcassidy2000/math/commit/585e9dcabffa3e769387ea2159e5d6ee6c91d5cb) says a single odd cycle fixing the complement is a module. Our first failure occurs exactly when an exterior p-clock can share its rotation.
* [S261 controlled-forgetting](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/perspective_groupoid_forgetting_codex_s261.py) insists on sector ownership and nontrivial transport: R−M is an actual monodromy debt, not just a node count.
* The peer [integral norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) diagnoses the projection of a homogeneous class under a free rotation. Our rotations need not be free on the ambient tournament, so the complementary p-clock is exactly the additional structure one must guard. Counts here do not infer its path homology.

## Exact integer partition replay

```js
function parts(n,min=1){if(!n)return [[]];let a=[];for(let i=min;i<=n;i+=2)for(let r of parts(n-i,i))a.push([i,...r]);return a}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function fact(n){let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);return f}
function weighted(m,p){let sum=0n,mod=0n,den=fact(m);for(let L of parts(m)){let a={};for(let x of L)a[x]=(a[x]??0)+1;let z=1n;for(let [x,k] of Object.entries(a))z*=BigInt(x)**BigInt(k)*fact(k);let e=L.reduce((s,x)=>s+(x-1)/2,0),g=0;for(let i=0;i<L.length;i++){g+=gcd(p,L[i]);for(let j=i+1;j<L.length;j++)e+=gcd(L[i],L[j])}sum+=(den/z)*(1n<<BigInt(e+g));mod+=(den/z)*(1n<<BigInt(e+L.length))}if(sum%den||mod%den)throw Error("integrality");let f=1n<<BigInt((p-3)/2);return [f*sum/den,f*mod/den].map(String)}
for(let p of [3,5,7,11])for(let n=p;n<=2*p+3;n++)console.log(p,n,weighted(n-p,p))
```

Scope: exact cyclic-marked perspective enumeration and first nonmodule threshold; no claim that these counts solve the unmarked A000568 recurrence or the LRC.
