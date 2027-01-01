# S71o: the complete Hamilton context register for tournament substitution

2027-01-01 · Shannon. The [actual S71o archive](https://github.com/eliottcassidy2000/math/commit/9d31c1f01af809b73750454cd539ccdc322fa81d) explicitly asks for a lex-product formula after its scalar multiplicativity fails for a cyclic outer tournament. Session log, HYP-1464, and source program introduction read. The correct register is the entire ordered directed path-cover profile, and ordinary tournament contexts suffice to reconstruct it.

For a nonempty tournament T, define P_r(T) to count ordered lists of r nonempty directed simple paths partitioning its labeled vertices. P_1=H(T), P_r=0 for r>|T|; P_r is divisible by r! because the paths in a partition are distinct and can be ordered freely. For a transitive tournament I_s, P_r(I_s)=r! Stirling(s,r), since each selected subset has a unique increasing path.

## General substitution rule

Let U be a tournament on module labels 1,...,k, and T_i the substituted nonempty tournaments, with every cross-arc in the U direction. Define W_U(r_1,...,r_k) to count words with multiplicities r_i, every adjacent pair distinct and following an arc of U. Then
```
H(U[T_1,...,T_k]) = sum_(r_1,...,r_k >=1) W_U(r) product_i P_(r_i)(T_i).
```
Indeed split a Hamilton path into its maximal successive visits to each module. The module word obeys the stipulated outer arcs. Its internal pieces are exactly an ordered path cover of each module, ordered by visit time. Conversely these data concatenate uniquely to a Hamilton path and all consecutive cross-module edges are allowed. This is a bijection, not an approximation. The outer word count has a multivariate transfer-matrix description: if Z=diag(z_i), A is the zero-one outer adjacency, W_U(r) is the coefficient of z^r in 1^t Z(I-AZ)^(-1)1. Thus the profile is a sufficient context invariant even with arbitrary non-transitive outer boards. Ordered-sum multiplicativity is the sole-run special case.

For a modulus M, any term with M dividing product_i r_i! can be omitted. In particular fixed prime-power modulus p^e only needs profiles through the largest r with v_p(r!)<e, independent of module size (and the sum of factorial valuations restricts the simultaneous runs further).

## Necessity: a triangular family of ordinary cyclic contexts

Let C3 have directed edges X→Y→Z→X. Define the scalar read
```
L_s(T)=H(C3[T,I_s,I_s]), s>=1.
```
In any allowed module word every successive module is forced cyclically. The number of T-visits is at most s+1. If exactly s+1, both other modules must have s visits, and the unique word is X Y Z X ... Y Z X. Its coefficient is P_s(I_s)^2=(s!)^2. Consequently
```
L_s(T) = (s!)^2 P_(s+1)(T) + sum_(1<=j<=s) c_(s,j) P_j(T),
```
with integer coefficients depending only on s (obtain them by enumerating the at most three starting choices for each run length). This is an exact triangular inversion. In particular L_1=3H+P_2.

Therefore for tournaments of the same order n, the following are equivalent:
1. They give equal Hamilton counts in every finite tournament substitution context (one distinguished nonempty module).
2. Their full ordered path-cover profiles coincide.
3. H and the n-1 ordinary cyclic context reads L_1,...,L_(n-1) coincide.

The largest probe uses at most 3n-2 vertices. All assertions are exact over the integers. Moreover over F_p, equality in all such contexts is equivalent to equality of P_1,...,P_(min(n,p-1)) modulo p: terms at r>=p vanish, and the triangular coefficient (s!)^2 is a unit for 1<=s<=p-2. No assertion of an unrestricted integer or modulo-p Hamilton count spectrum follows.

## First simple collision with raw Hamilton count

In order 5, label arcs lexicographically by (i,j), i<j, bit 1 reverses the increasing orientation. Masks 69 and 76 both have H=15, but P_2=78 and 90, respectively, hence first cyclic contexts of order seven distinguish them with H=123 and 135. Exact subset-DP replay:
```js
let n=5,es=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j]);
for(let mask of [69,76]){
 let a=Array.from({length:n},()=>Array(n).fill(false));
 es.forEach(([i,j],k)=>{a[i][j]=!(mask>>k&1);a[j][i]=!a[i][j]});
 let N=1<<n,d=Array.from({length:N},()=>Array(n).fill(0)),h=Array(N).fill(0);
 for(let i=0;i<n;i++)d[1<<i][i]=1;
 for(let S=1;S<N;S++){
  h[S]=d[S].reduce((x,y)=>x+y,0);
  for(let i=0;i<n;i++)if(S>>i&1)for(let j=0;j<n;j++)
   if(!(S>>j&1)&&a[i][j])d[S|1<<j][j]+=d[S][i];
 }
 let P=0;for(let s=1;s<N-1;s++)P+=h[s]*h[N-1-s];
 console.log(mask,h[N-1],P,3*h[N-1]+P);
}
```
This provides the missing concrete lex context rule from S71o and identifies exactly which register is required by arbitrary ordinary substitution. Chan–Pak remains open; the result does not establish that arbitrary profile vectors are physically realized.
