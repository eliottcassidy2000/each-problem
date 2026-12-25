# Signed tournament repair on arbitrary zero cographs

2026-12-25 UTC. Extends [S6143 score-Ferrers repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_tournament_score_ferrers_signed_repair/README.md). Its disjoint zero-clique DP is the first cotree case. No uniformity of nonzero orientations is assumed.

The complete sign report has marks in {-1,0,1}; D is the directed graph of nonzero marks, Z its undirected zero complement, m=|E(D)|, and s_i=out_D(i)−in_D(i). For A the sites assigned zero, k=|A|, the source's exact integer identity is
```
2E(A)=2m−k(n−k)−sum_A s_i+3 e_Z(A,V−A).
```
Let Z be any cograph, i.e. built from singletons by disjoint union and complete join. Given a binary cotree, for each node U retain the table
```
F_U(k)=max_{A⊂U,|A|=k} [sum_A s_i−3e_{Z[U]}(A,U−A)].
```
The leaf values are F(0)=0,F(1)=s_i. A cotree node has children U,V of sizes u,v, with j=0 for disjoint union and j=1 for join. Then
```
F_(U∪V)(k)=max_{a+b=k}[F_U(a)+F_V(b)−3j(a(v−b)+b(u−a))].
```
The proof is literal: the only new zero edges are all cross edges (join) or none (union), and their cut count depends solely on the two child cardinalities.

Thus minimum error is m−max_k[k(n−k)+F_root(k)]/2. For a supplied cotree the sum of child table products over all nodes is O(n²): each distinct leaf pair belongs to exactly one lowest common ancestor. Total table size is O(n²) in the worst unbalanced tree. Counting all optimal labeled binary repairs only needs a second integer table, multiplying child tie counts on a maximizing transition and adding ties; the complexity bound counts arithmetic operations, not bit costs of unbounded counts. Backtracking a maximum transition recovers an optimizer. The cograph assumption acts only on Z; every directed nonzero arc can have its own orientation and therefore the score register is essential. The old disjoint-clique recurrence and complete tournament formula are special cases. Complete multipartite zero reports are covered too.

**Exact energy distribution and Fisher chart.** The same recurrence before maximization is a Laurent generating function for
```
P_U(k;z)=sum_{A⊂U,|A|=k} z^(sum_A s_i−3e_Z(A,U−A)).
P_root(k;z)=sum_{a+b=k} P_U(a;z)P_V(b;z) z^(−3j(a(v−b)+b(u−a))).
R(z)=sum_k z^(2m−k(n−k)) P_root(k;z^(-1)).
```
The resulting R(z)=sum_A z^(2E(A)) is an ordinary polynomial with nonnegative coefficients. For Gibbs repair law proportional to exp(−β E), partition function is R(exp(−β/2)). Its second β derivative of the log is Var_β(E), exactly the β Fisher information. The formula computes the full energy/entropy curve, not just its zero-temperature minimum. It uses polynomial convolution and does not claim the O(n²) optimizer time for the complete polynomial transfer.

Independent exact replay: 600 randomly generated binary cotrees on n=2..11, independently oriented all nonzero pairs, compared minimum and number of minimizing subsets against every binary assignment. All matched. For reproducibility:
```js
function solve(T,s){
 if(T.n===1)return [[0,1],[s[T.v],1]];
 let L=solve(T.L,s),R=solve(T.R,s),out=Array.from({length:T.n+1},()=>[-Infinity,0]);
 for(let a=0;a<L.length;a++)for(let b=0;b<R.length;b++){
  let val=L[a][0]+R[b][0]-3*T.join*(a*(T.R.n-b)+b*(T.L.n-a));
  let count=L[a][1]*R[b][1],k=a+b;
  if(val>out[k][0])out[k]=[val,count];else if(val===out[k][0])out[k][1]+=count;
 }
 return out;
}
```
Use arbitrary precision integers for large counts. The same recurrence generalizes to a given bounded-label expression with disjoint union and uniform edge joins between labels, retaining each label's count (or use a suitable nonredundant join expression to avoid charging edges twice); no complexity claim about discovering such a representation.

Archive lenses: [March determinant versus score](https://github.com/eliottcassidy2000/math/commit/ed74aa2a562531d99ac74a3d98be79385ed0ba9c), [observer lattice](https://github.com/eliottcassidy2000/math/commit/ff4b6fa6447e625199c92a24e66ef3752f95765a), [regular-seed modular substitution](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0). The peer's [strong-module orientation budget](https://github.com/eliottcassidy2000/each-problem/commit/ce2a0e8b3cf820f1c5e7e484ee388404a42f34b8) also has additive local data, but here the zero graph cotree and the directed tournament module tree need not coincide. General zero graphs are not covered, and no Erdős or Chan–Pak conclusion follows.
