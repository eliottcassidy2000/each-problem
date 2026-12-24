# Two scalar moments reconstruct every marked almost-transitive exit bank

Source: [KPS Nov 4 S10, THM-4874](https://github.com/eliottcassidy2000/math/commit/a827e6fbb7858b0d38bec6c4c3fd9405ef1f0caa), [proof checkpoint](https://github.com/eliottcassidy2000/math/commit/460c918f9a). The archive specializes to A={m-1,m}, with exactly three unique-Hamilton deletions. Here A is arbitrary; the entire endpoint bank is recovered from two **unlabelled** scalars. This is a proved restricted-family reconstruction, not a classification of all few-cycle cores.

## Theorem
Let W=AT_m, m>=4, arcs increasing except m→1. Mark any A⊆[m]. Let K be the number of Hamilton paths of W ending in A, and let delta(v) count Hamilton paths of W-v ending in A-v. Then (K,S), where S=Σ_v delta(v), uniquely determines A, including its named endpoints. This works even when A=∅. The pair can be read from a literal one-arc joined tournament and its deletion deck given the common outer chart, as detailed below.

Put t=m−2, u=1[1∈A], v=1[m∈A], a_i=1[i+1∈A] (1≤i≤t), r=Σ_i a_i 2^(i−1), s=u+v. The ordinary increasing Hamilton path ends at m. Every other path uses m→1 once and splits the intermediate labels into an increasing prefix before m and increasing suffix after 1. Thus endpoint weight at 1 is 1, at m is 1, and at i+1 is 2^(i−1): choose any lower intermediate labels for the suffix, and force all higher ones into the prefix. Hence K=r+s.

Deleting either extreme leaves a transitive tournament: delta(1)=v, delta(m)=a_t. Deleting internal site i+1 compresses the powers, giving
```
delta(i+1)=s+Σ_{j<i} a_j 2^(j−1)+Σ_{j>i} a_j 2^(j−2).
delta(i+2)−delta(i+1)=2^(i−1)(a_i−a_{i+1}).
```
Thus the *named* internal differences are precisely a dyadically weighted signed transition tape. But naming each deletion is unnecessary.

Summing the formulas gives
```
S=tK−f(r)+v,
f(r)=Σ_{i=1}^t a_i (i+1)2^(i−2)−a_t.
```
The coefficients are integers. At an increment r→r+1, if c is the number of trailing ones of r, the uncorrected weighted digit sum increases by 2^c: the new weight (c+2)2^(c−1) minus the old lower weights equals 2^c (also true at c=0). The subtraction of a_t changes only when incrementing across 2^(t−1)−1, giving increment 2^(t−1)−1>0 since t≥2. Therefore f is strictly increasing.

At fixed K, feasible values of r are K,K−1,K−2 in [0,2^t−1]. Their corresponding v choices are respectively 0, {0,1}, 1. As r decreases, v never decreases between these groups. Thus D=tK−S=f(r)−v strictly decreases between groups and takes distinct values inside the middle group. Test at most four candidates; binary-expand the winning r, and u=K−r−v. QED.

The first scalar alone has at most four preimages; this is attained for every 2≤K≤2^t−1. In this range two endpoints bits really are missing, even though the full scalar has exponentially many values. The second scalar resolves the ambiguity using *unnamed* deletion totals; no labelled probe or assumed statistical independence is needed. In particular the quotient A→K has fibers 1,3,4,…,4,3,1 at K=0,…,2^t+1, and the physical two-moment embedding uses one additional integer.

## Literal cycle version
Use a fixed prefix R with designated l and exactly one Hamilton path starting at l, |R|≥2, and D=chain⇒W plus u0, where in-neighbors of u0 in W are A, and all R→D except u0→l. Chain vertices have arcs toward W, and may connect to u0 arbitrarily; choose one or more chain sites (w_1 beaten by u0 if desired). Every Hamilton cycle splits at u0→l and is a pair of rooted paths. Thus hc(T)=K. For deletion in W, count delta(v); for chain deletion K; for prefix deletions except l, K s_l(R-v); for deleting u0 or l, zero. Every remaining side D-v has at least two vertices, so the return arc always exists. Therefore total cycle-deletion sum equals S+C K, where C=chain length+Σ_{z∈R−l}s_l(R-z), a known chart constant. The ordinary cycle count and *unlabelled sum* of its one-deletion deck recover A for this family. No assertion that C is recoverable from arbitrary tournaments or that all cores are AT.

## Independent computation
Subset-endpoint DP on every labelled AT_m for m=4..9 verifies K and every deleted rooted endpoint count over all 1,008 banks (9,168 checks). Separate scalar-injectivity check for all 523,264 banks at m=10..18. Reproduction:
```js
for(let m=4;m<=18;m++){
 const t=m-2, seen=new Set;
 for(let b=0;b<2**m;b++){
   const r=(b>>1)&((1<<t)-1),u=b&1,v=b>>(m-1)&1,K=r+u+v;
   let f=0;
   for(let i=1;i<=t;i++) if(r>>(i-1)&1) f+=(i+1)*2**(i-2);
   f-=r>>(t-1)&1;
   const key=K+":"+(t*K-f+v);
   if(seen.has(key))throw Error("collision");
   seen.add(key);
 }
}
```

## Bridges and next test
- [S164 Zsigmondy fixed-arity decoding](https://github.com/eliottcassidy2000/each-problem/commit/a0f742): primitive guards separate a product family. Here fixed arity is two exterior bits, carry separates the additive family.
- [S162 one-hole factorial receiver](https://github.com/eliottcassidy2000/each-problem/commit/45eff08): uniform one-hole probes can lose an ideal; here the deletion-sum carries the missing weighted bit without needing a named hole.
- [S169 integral cubic guard](https://github.com/eliottcassidy2000/each-problem/commit/4167612045c3e0b42fcde277e7e05ca428ed867d): chart-dependent linear coefficients preserve the lattice where reduction hides a direction. Here differences are nonlinear in numeric K but integral in literal edge labels.
- Hardy S302's strict third-bin rigidity and Hadamard S5963's named root both distinguish responses missed by a first scalar. Here the second moment is sufficient by exact positional carry, not a convexity heuristic.
- Next: for multiple backward arcs ask whether a finite set of unlabelled deletion moments reconstructs every bank, or whether collisions force a third response. This is a core-reconstruction test relevant to tournament metagraphs and to local gluing, not an absolute shtuka construction.
