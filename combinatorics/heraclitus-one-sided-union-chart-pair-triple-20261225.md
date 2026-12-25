# Pure finite set-union charts: exact one-sided overlap tax for pairs and triples

25 Dec 2026. Source-reading receipt from [anthropics/crypto-notes, notes/000001-threshold-ml-dsa/map.md L501–580](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/map.md#L501-L580): separate-key atlas, named versus combined observations, distinct measurement and premise labels, and the overlap issue for repeated merges. The following is exclusively a combinatorial theorem about subsets of a finite universe and cardinalities under union. It is not a protocol, cryptographic construction, security assessment or operational attack. None of the cited cryptographic bounds is used in the proof.

## The exact context-equivalence condition
Let the universe be [n], and suppose a finite partition of its k-subsets into chart classes is recorded. From a class C and any named context B⊆[n], a decoder is required to give an integer upper estimate U(C,B) with |S∪B|≤U≤|S∪B|+e for **every** S∈C, where e≥0. For S,T the maximum difference over B in their union cardinalities is
    max_B ||S∪B|−|T∪B|| = max(|S−T|,|T−S|).
The upper bound follows by cancelling the common parts; either directional bound is attained by taking B=T or B=S. Hence the chart condition is exactly max pairwise directed difference≤e, equivalently Johnson diameter≤e on a fixed k layer. Necessity uses the same decoder on both; sufficiency chooses U=max_(S∈C)|S∪B|. For symmetric additive error e the analogous diameter threshold is 2e. These are static chart partitions and arbitrary named contexts, not assertions about a dynamic merge protocol.

For e=0 each class is a singleton, so exactly binom(n,k) states are necessary and sufficient. At e=1, any nontrivial class of k-sets all sharing ≥k−1 elements is either contained in a star (all contain one common (k−1)-set) or a top (all contained in one common (k+1)-set). Proof: choose distinct S=P∪{a}, T=P∪{b}. Any other compatible k-set either contains P or equals (P−{p})∪{a,b}; if one of the latter occurs, then every member containing P must be exactly S or T, and every member without P lies in P∪{a,b}. Thus the maximum class size is max(n−k+1,k+1).

## Exact number of classes for k=2
For n≥3 the minimum is n−2. Upper bound: choose n−3 vertices as star centres, assign each edge touching them to one such star, and put the three edges on the remaining triangle in one top class.

Lower bound: a family of pairwise intersecting graph edges is contained in a star or triangle by the preceding lemma. If s distinct centres assigned to star classes leave t=n−s vertices outside, then all binom(t,2) outside edges must be covered by triangle classes. Each triangle class covers at most three such edges. So total classes ≥n−t+ceil(t(t−1)/6)≥n−2: the last inequality is immediate from t(t−1)/6>t−3 for every integer t (equivalently (t−3)(t−4)≥0 gives t(t−1)/6≥t−2; direct evaluation t=0,1,2,3,4 suffices as well). This includes n=3; n=2 requires one state. By taking complements, the same fixed-size conclusion holds for k=n−2. For all subsets of size ≤2 rather than size exactly2, one further class is necessary (empty set cannot share with a pair) and sufficient (all singletons and empty in one class). Thus minimum n−1 for n≥3.

## Exact number of classes for k=3 and n≥12
**Theorem.** The minimum number of upper-error-one chart classes on all triples is
    binom(n,2)−floor(n²/4),  n≥12.
Upper bound: split the universe into two almost equal shores. Every triple contains a pair lying within a shore. Use one star for each such pair, assigning every triple to one of its internal pairs. There are exactly binom(n,2)−floor(n²/4) pair centres.

For the lower bound, classify every chart as a star with a two-site centre or a top on four sites. (Singleton charts can be designated stars.) Let s be the number of distinct star centres, and let t be the number of top classes. The complement G of the chosen centre pairs has E=binom(n,2)−s edges; every triangle of G is a triple missed by all chosen stars and thus must be in a top class. Let C3 be the triangle count. Since a four-set contains at most four triples, t≥ceil(C3/4). The elementary common-neighbor inequality is
    3C3=Σ_(uv∈E(G)) |N(u)∩N(v)|
        ≥Σ_v deg(v)²−nE ≥ 4E²/n−nE.
If E≤floor(n²/4), already s≥target. Otherwise let d=E−floor(n²/4)>0. For even n≥12,
    t≥ E(4E−n²)/(12n) ≥ nd/12 ≥ d.
For odd n≥13, the same bound is at least (n−1/n)(d−1/4)/12 ≥d−1/4, so the integer t is at least d. Therefore the number of classes ≥s+t≥binom(n,2)−floor(n²/4) in either case. This is exact and uses no unproved extremal graph estimate. It says the additional four-site chart option cannot beat the optimal bipartition for n≥12, although smaller n and larger k have other geometry.

## Replay scalar bounds
```js
for(let n=3;n<=1000;n++){
 for(let t=0;t<=n;t++)if(n-t+Math.ceil(t*(t-1)/6)<n-2)throw Error("pair");
 if(n>=12){let M=Math.floor(n*n/4),N=n*(n-1)/2;for(let d=1;d<=N-M;d++){let E=M+d;
 // ceil(E(4E−n²)/(12n))≥d iff E(4E−n²)>12n(d−1)
 if(E*(4*E-n*n)<=12*n*(d-1))throw Error("triple");
 }}
}
```
The inequality checks can be run entirely with integer arithmetic (use n≤1000 to keep products within exact JS integers). The proof is independent of the finite scan.

Archive lenses: [Johnson orbit saturation](https://github.com/eliottcassidy2000/math/commit/46e4d8540202294491ee096be6c4497412b480c6), [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), and [named unit-distance contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687). For the recent [Cauchy named-vote observer](https://github.com/eliottcassidy2000/each-problem/commit/e5ad1c7632a6a907d9e5ce00ed8f7805bec0ecba), the distinguishing context is also literal, but here the finite cardinality problem admits an exact chart classification. The next question is the analogous fixed size k=4 chart number, where missing stars are missing triples and the lower bound is a hypergraph tetrahedron problem.
