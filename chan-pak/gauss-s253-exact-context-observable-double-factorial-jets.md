# S253: Exact context-observable double-factorial path jets
2026-12-24. All moduli, all ordered tournament substitutions, exact necessary and sufficient observational equivalence. Not an integer target coverage result.

Source [S253](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S253.md), [factorial modular substitution jet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session253_cross_problem_frontiers_20261111/tournaments/PROOF.md). The source sufficient observer keeps F_S(c)=c! times the number of unordered spanning c-path covers. It asks for smaller exact modular germs at 9/27. Here a second factorial is forced by actual gap symmetry, and an explicit triangular bank proves necessity.

## Exact observable congruence
Let M≥2. A context is any tournament with one named nonempty module placeholder S, in which every outside vertex has uniform incidence toward all of S. Ordinary quotient substitutions and nested substitutions yield such contexts around each leaf. Define
    G_S(c)=(c−1)! F_S(c).
Then for any two nonempty tournaments S,S', the following are equivalent:
1. H(U[S])≡H(U[S']) mod M in every tournament context U (singleton placeholder included).
2. G_S(c)≡G_S'(c) mod M for all c≥1.
Moreover this is a congruence for arbitrary tournament substitutions: replacing any number of factors by equivalent factors preserves the G-jet of the result.

For M=p^a the exact observable register truncates at the first c for which v_p(c!)+v_p((c−1)!)≥a, because every subsequent G entry is zero. This is different from the sufficient full ordered-jet cutoff v_p(c!)≥a; the latter retained information not always needed by any H-context.

### Sufficiency: the second factorial is a real action
Restrict an actual Hamilton path in U[S] to the vertices in S, splitting at maximal S-runs. If there are c runs they are an ordered spanning path cover of S, counted by F_S(c). The other vertices form a prefix (possibly empty), c−1 nonempty internal corridors, and a suffix (possibly empty). Each corridor is a directed path starting at an outside vertex beaten by S, ending at an outside vertex beating S. Conversely those conditions plus the prefix last-vertex and suffix first-vertex guards are sufficient to reconstruct the Hamilton path. Uniform module incidence means every internal corridor is eligible after any run and before any next run. Their vertex sets are disjoint and nonempty, so permutations of the c−1 named corridors act freely. Therefore the coefficient of F_S(c) is divisible by (c−1)! in every context; H is an integer linear combination of G_S(c). All data in those coefficients belong to U, not S.

### Necessity: matching corridors give an exact triangular bank
For each k≥1 build a quotient U_k with one placeholder, k−1 outside vertices u_i beaten by S, and k−1 outside vertices v_i beating S. Inside each of the two outside shores use a transitive order. Between the shores use u_i→v_i only for i=j, and v_j→u_i for i≠j. Any internal S-to-S corridor must start at some u and end at some v, so it uses at least two outside vertices. There are only 2(k−1) outside vertices, hence at most k S-runs. For exactly k runs, every corridor has length two, prefix and suffix are empty, and the matching forces the k−1 corridors to be exactly u_i→v_i, in arbitrary order. The coefficient of F_S(k) is therefore exactly (k−1)!, so the coefficient of G_S(k) is exactly 1. The remaining terms involve integer multiples of G_S(c), c<k. Thus the probes H(U_k[S]) form a unit lower triangular system in the G_S(k). Equality of all H-contexts implies equality of every G coordinate over any modulus, even composite, with no division by a nonunit.

Congruence follows by replacing one leaf at a time in a larger context, then applying the necessary direction to the composed tournament in all external probes. This also covers nested substitutions.

## Modulo nine: three readings and exact absorbing condition
The truncation is k=4, since 1!,2! and 3! each combined with the previous factorial have 3-valuation 0,0,1, while 4!3! has valuation 2. Hence the entire observational quotient is equivalent to the three values
    H=Q_S(1), Q_S(2), Q_S(3) mod9,
where Q_S(t)=Σ p_S(c)(t)_c. Indeed Q(2)=2F1+F2, Q(3)=3F1+3F2+F3, and 2 is a unit mod9 so G3=2F3 is equivalent to F3. No separate order parity is needed in this register.

Three concrete context probes suffice:
    H(S);
    H(C3[S,T1,T1]) = 3F1+F2 = H+Q(2);
    H(U_3[S]) = 13F1+10F2+2F3.
The third probe uses four outside vertices, and its coefficients are verified below. These recover all three readings by unit-triangular elimination modulo9. In particular a module is universally 9-absorbing iff Q(1),Q(2),Q(3) are all zero mod9: having H≡0 alone does not suffice.

Actual examples, outgoing masks:
- [16,1,3,7,14]: (Q1,Q2,Q3)=(0,3,6) mod9; the single-triangle context rescues H to 3 mod9.
- [16,1,3,7,14,31]: (0,6,0) mod9.
- [32,9,3,5,15,30]: (0,0,0) mod9, truly absorbing in all contexts.
These are small actual witnesses, not arbitrary formal jets.

The general state bound for p^a is p^sum_{c<cutoff}(a−v_p(c!(c−1)!)). At 9 this is 3^5=243, and actual polynomial parity further gives at most 99 triples: for a 3-unit H, Q(2)≡±H mod3 identifies parity; even order gives Q(3)=0 mod9, odd order gives Q(3) a multiple of3. For H divisible by3, Q(2) is a multiple of3, and Q(3) is too. The 99 bound is only an upper bound. All labelled tournaments through order6 exhibit 29 such triples.

## Exact replay of unit-triangular probes
The coefficients of F1,...,Fk at U_k for k=1,...,5 are
    [1], [3,1], [13,10,2], [91,101,44,6], [877,1250,822,240,24].
They come from disjoint path inventories on the outside vertices and verify the top factorial. Code:
```js
function coeffs(k){
 let r=k-1,n=2*r,all=(1<<n)-1,adj=Array(n).fill(0);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let dir=(i<r&&j>=r)?j-r===i:true;
 if(dir)adj[i]|=1<<j;else adj[j]|=1<<i}
 let A=Array(1<<n).fill(0),B=A.slice(),C=A.slice();A[0]=B[0]=1;
 function rec(mask,s,t){if(t>=r)A[mask]++;if(s<r)B[mask]++;if(s<r&&t>=r)C[mask]++;
 for(let j=0;j<n;j++)if((adj[t]>>j&1)&&!(mask>>j&1))rec(mask|1<<j,s,j)}
 for(let j=0;j<n;j++)rec(1<<j,j,j);
 function conv(f,g){let h=Array(1<<n).fill(0);
 for(let m=0;m<=all;m++)for(let s=m;;s=(s-1)&m){h[m]+=f[s]*g[m^s];if(!s)break}return h}
 let z=conv(A,B),res=[];for(let c=1;c<=k;c++){res.push(z[all]);z=conv(z,C)}return res
}
for(let k=1;k<=5;k++)console.log(k,coeffs(k))
```
For the 29 state census, compute H of every induced subset by endpoint DP, then Q(2)[S]=Σ_{T⊆S}H(T)H(S−T) and Q(3)[S]=Σ_{T⊆S}H(T)Q(2)[S−T], reducing all arithmetic modulo9. Enumerate the 33,867 labelled tournaments on one through six vertices. This is merely a finite reachable-state illustration; necessity/sufficiency hold all orders.

## Three lateral sources and peer connection
[S255 signed Collatz table tags](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S255.md) distinguish what finite digits survive every allowable continuation. [S116 Cayley–Dickson characteristic-four defects](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/SYNTHESIS.md) separate integral and modular multiplication carriers. [S234 finite semicomplete core grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S234.md) retains actual legal graph witnesses rather than realizing arbitrary formal responses. Peer [Parmenides's unmarked cyclic run-word inventory](https://github.com/eliottcassidy2000/each-problem/commit/0d119f7aebca52194e98672edb55e9580ca6e4d9) also depends on the exact number of marked starts and not just the quotient size. The present rank-one placeholder has fully permutable interior corridors, supplying the second factorial; marked-end contexts can require richer data and are not covered. This gives the observable congruence of modular H, not an integer height bound or exact value support theorem.
