# Signed-order proof of the exact wall-witness ambiguity correction, with diamond inventory

Independent signed-order derivation of the same correction concurrently obtained in the seminar (see [peer's audit and backward inventory](https://github.com/eliottcassidy2000/each-problem/commit/5b656594865c6ff807659980c7c322dad5568cb5)). Extends the [cyclic witness EGF theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/3311a8a4c9e92b41e443ba7f4e7755b4f10d6014) and its two-nontrivial-component uniqueness result. We distinguish a fixed total order on labels from an unmarked wall realization. A successful switch (up to global complement), with SCCs in linear order, is identified with its cyclic rotations, as in that proof. Let P_n count cyclic witness classes and A_n count distinct ordered boards. Then for EVERY n>=1:
```
P_n-A_n = 2^(n-1) - n + 2 binom(n,4).
A(z) = -1/2 log(1-B(z)) - (exp(2z)-1)/2 + z exp(z) - z^4 exp(z)/12,
B(z)=exp(2z)-1-2z exp(z)+2z.
```
In particular this gives an exact formula, not just an asymptotic. The result concerns prescribed tie order and unrestricted positions, not prescribed physical speeds.

## Complete ambiguous-board classification

A transitive T has one all-singleton cyclic witness class. Switching a total order by a binary word with at most two runs gives a rotated total order; with at least three runs the switched board is strong (three consecutive alternating runs form a strong directed three-block blowup and overlap). Therefore only the globally ascending T, with all ties compatible with the prescribed label order, admits additional all-vertex strong SCC witnesses. It has exactly 2^(n-1)-n additional cyclic classes. Any nontransitive switch-transitive board has only its all-singleton class, by the same argument normalized to one switched transitive order.

By the source uniqueness theorem, any other board with multiple cyclic witnesses has exactly one nontrivial SCC in each witness. If it has two such distinct strong blocks A,B, they are proper, originally ascending, and neither is contained in the other: any original switched triangle in the smaller strong block plus an outside member in the larger is a diamond, whereas all four inside an ascending block is forbidden. They are not disjoint either. In the first switched board U, each directed triangle P in A plus any site outside A is a diamond. In the second witness U', take y in B-A. Its unique nontrivial block is B, so every P must have exactly two vertices in B (the diamond colors are 3+1). Thus every directed triangle of U[A] has two vertices in Z=A∩B and one in X=A-B. The same diamond test forces EVERY outside vertex of A into B, since with any such triangle P an outside-B singleton would give 2+1+1. Therefore A∪B=V. Put Y=B-A, so X,Y,Z partition the labels, X and Y nonempty, Z has at least two sites.

Every original arc other than those between X and Y is ascending, since it lies inside A or B. Let s_i,t_i in {±1} be the two switch signs so U_ij=T_ij s_i s_j and U'_ij=T_ij t_i t_j (skew sign convention). Since A is a component of U, all its vertices have the same contact to each y outside A. Since B is a component of U', all its vertices have the same contact to each x outside B. Combining, there is a sign C independent of x,y,z such that
```
T(x,y)=C s_x t_y,
T(x,z)=C s_x t_z,
T(y,z)=−C t_y s_z,
       (x in X, y in Y, z in Z).
```
For example U'(x,z)=U'(x,y) implies T(x,z)t_z=T(x,y)t_y=U(A,y)s_x s_y t_y, and the scalar U(A,y)s_y t_y must be the same for every y; call it C. The third identity follows symmetrically using skew signs.

Write epsilon(a,b)=+1 if a<b in the fixed label order, −1 otherwise. The second and third equations are epsilon(x,z)=C s_x t_z and epsilon(y,z)=−C t_y s_z. Thus as x varies in X, its sign-vector of ascending contacts to Z changes only by a common sign. Such a vector is a step word along the ordered Z. Two step words are equal if they describe the same gap of Z; negated step words can agree only for the two extreme gaps (before and after all Z). Therefore X occupies a single gap of the CYCLICALLY ordered Z. Similarly Y occupies a single cyclic gap of Z.

Fix x,y. The third equation says s_z for z in Z changes precisely at y in the original linear order. Consequently U[Z] is transitive with order obtained by starting just after y in the circular label order and wrapping to y. And U(x,z)=−T(x,y)epsilon(x,z)epsilon(y,z). For the whole component A=X∪Z to be strong, X must beat the first Z site and lose to the last Z site in that switched order: otherwise the first Z site is a source or last a sink, because all X see any given Z uniformly (the sign identities). These conditions require nonempty Z portions in BOTH open circular arcs from y to x and x to y. If x>y, the prefix of Z from y to x has epsilon(x,z)epsilon(y,z)=−1, so T(x,y)=+1; if x<y, that prefix wraps and has product +1, so T(x,y)=−1. In either case T(x,y)=−epsilon(x,y): all and only edges between X and Y are reversed from the fixed ascending order.

In particular X and Y lie in DISTINCT cyclic Z-gaps (otherwise one of the arcs contains no Z). Thus the cyclic label word has exactly four nonempty consecutive runs
```
X, Z1, Y, Z2,
```
with the global cut allowed to split the first/last run. The only reversed arcs in T are ALL pairs across opposite runs X,Y.

## Converse and uniqueness of the two classes

Given such a four-run cyclic partition with chosen opposite runs X,Y, orient every pair ascending except reverse every X-Y pair. Put A=X∪Z1∪Z2 and choose a vertex y0 in Y. Each T(v,y), v∈A, as y varies across the contiguous cyclic gap Y, agrees with T(v,y0) up to a common sign (the ordinary ascending contacts have this property, and negating the rows X does not change it). Thus the A-Y cross matrix has rank one. Assign switch signs s_v=T(v,y0) on A, and s_y to make every switched arc from A to Y forward. Within Y the signs have at most two runs (if Y wraps label zero), so its switched tournament is transitive. Within A, Z in switched order starts immediately after Y, followed by the other Z run. The two groups Z1,Z2 are nonempty; the sign reversal across X-Y ensures X beats the first Z group, which beats the second, which beats X. The group X sees each Z site uniformly because it is one cyclic Z-gap. Hence A is strong, even if X itself is internally split. Since T[A] is originally ascending, this gives a valid one-strong-block cyclic witness class. Exchanging X and Y gives a second.

No third distinct strong component C is possible. Applying the proved necessity to two distinct blocks forces their complements disjoint and says the reversed edge set is the full bipartite set between those complements. For A,B the complements are Y,X. If C were different from each, its nonempty complement W would be disjoint from both X and Y, while the pair A,C would say exactly Y-W pairs are inverted, contradicting the actual X-Y inversion set. Thus exactly two cyclic classes.

These boards are nontransitive: in an ordered triple containing x,y and a z in the ordinary interval between them, reversing x-y creates a cycle (such a z exists since there is Z in both circular arcs). They also contain a diamond under a successful switch (a directed triangle in the proper strong block plus an outside vertex), so there is no all-singleton cyclic class.

## Count and EGF

Choose four distinct boundaries in the n-circle of labels, splitting it into four nonempty cyclic intervals. Choose one of the two unordered opposite pairs to play X,Y. There are 2 binom(n,4) choices. They are distinct ordered boards since the set of reversed edges is a nonempty complete bipartite graph with endpoints X∪Y and uniquely determined bipartition (up to swap). Each contributes exactly one excess cyclic class. Together with the ascending-board excess this proves the formula.

As formal EGFs,
```
sum_{n>=1}(2^(n−1)−n) z^n/n! = (exp(2z)−1)/2−z exp(z),
sum_n 2 binom(n,4) z^n/n! = z^4 exp(z)/12.
```
Subtract these from the source's exact cyclic-witness EGF. Its leading singularity and the earlier asymptotic are unchanged.

## Independent finite check of the exceptional family

Enumerate the one-strong-component cyclic classes directly, placing their unique strong block first and dividing the global sign complement by fixing its first site sign. For the block require at least three runs. Order the remaining singleton sites arbitrarily. Undo the switch and count repeated boards excluding the all-ascending board. This is a direct chart enumeration, not a fit to the total A_n data. Through n=8 it gives 2,10,30,70,140 ambiguous nonascending boards at n4..8, each exactly twice; the forms are precisely the cyclic four-run pattern proved above. The code below recovers those counts and checks every inversion set:
```js
function census(n){
 let idx=Array.from({length:n},()=>Array(n)),t=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)idx[i][j]=idx[j][i]=t++;
 let ALL=(1<<n)-1,full=(1<<t)-1,mp=new Map();
 function perm(list,fn,p=[]){if(!list.length)return fn(p);for(let i=0;i<list.length;i++)perm(list.filter((_,j)=>i!==j),fn,[...p,list[i]])}
 for(let S=1;S<=ALL;S++){
  let A=[],D=[];for(let i=0;i<n;i++)(S>>i&1?A:D).push(i);if(A.length<3)continue;
  for(let s=0;s<1<<n;s++)if(!(s>>A[0]&1)){
   let runs=1;for(let i=1;i<A.length;i++)if((s>>A[i]&1)!==(s>>A[i-1]&1))runs++;if(runs<3)continue;
   perm(D,p=>{
    let order=[...A,...p],pos=[];order.forEach((a,i)=>pos[a]=i);let m=0;
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
     let x=(S>>i&1)&&(S>>j&1)?true:(pos[i]<pos[j])!==((s>>i&1)!==(s>>j&1));
     if(x)m|=1<<idx[i][j]
    }
    let old=mp.get(m);if(!old)mp.set(m,[S]);else old.push(S);
   })
  }
 }
 let amb=0;
 for(let [m,o] of mp)if(m!==full&&o.length>1){
  if(o.length!==2)throw Error("multiplicity");
  let X=o[0]&~o[1],Y=o[1]&~o[0],Z=o[0]&o[1];
  if((X|Y|Z)!==ALL)throw Error("cover");
  let word=[];for(let i=0;i<n;i++)word.push(X>>i&1?1:Y>>i&1?2:0);
  let runs=0;for(let i=0;i<n;i++)if(word[i]!==word[(i+1)%n])runs++;
  if(runs!==4)throw Error("runs");
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let opposite=(word[i]===1&&word[j]===2)||(word[i]===2&&word[j]===1);
   if(!(m>>idx[i][j]&1)!==opposite)throw Error("inversion");
  }
  amb++;
 }
 if(amb!==n*(n-1)*(n-2)*(n-3)/12)throw Error("count");
 return amb
}
for(let n=4;n<=8;n++)console.log(n,census(n));
```

No unmarked or fixed-speed classification is inferred from this prescribed-order enumeration.

## New refinement: the exact diamond register of ambiguous boards

For an ambiguous nonascending ordered board write the four circular run lengths as r,m,s,h (X,Z1,Y,Z2). Their reversed-edge mass is E=rs, as in the peer's weighted audit. In the first successful switched chart U, strong block A is C3[X,Z1,Z2] with transitive internal groups, and every Y site outside is singleton in its ordered condensation. The groups are transitive because their original ties were ascending and the switch restricted to each group is constant or consists of the two extreme runs, which merely rotates the order. The only directed triangles are therefore exactly one vertex from each of X,Z1,Z2: r m h triangles. None of these triangles with an additional same-block vertex can form a diamond; the additional vertex has nonuniform contact to the other two groups. Every outside Y vertex does form a diamond with each triangle. Since diamonds are invariant under switching, the number in the original board is precisely
```
D = r m s h.
```
This quantity measures a switching-invariant structural obstruction rather than only the Hamming reversal mass.

Consequently the exact bivariate polynomial of ambiguous nonascending boards is
```
Aamb_n(x,y) = (n/2) sum_{r,m,s,h>=1; r+m+s+h=n} x^(rs) y^(rmsh).
```
The n choices of an oriented starting boundary and the two indistinguishable choices of error shore produce the n/2 factor (equivalently every ambiguous board has two named error shores). In particular
```
E[D] = binom(n+3,7)/binom(n-1,3) = n(n+1)(n+2)(n+3)/840.
E[E D] = [binom(n+5,9)+2 binom(n+4,9)+binom(n+3,9)]/binom(n-1,3).
```
These follow from generating functions for positive lengths: sum_{r>=1} r z^r=z/(1-z)^2, sum r²z^r=z(1+z)/(1-z)^3. With the peer's E[E]=n(n+1)/20, the covariance has positive leading term n^6/151200. Under uniform ambiguous ordered board sampling, the vector of normalized run lengths converges to uniform Dirichlet(1,1,1,1) up to the harmless shore rotation. Hence (E/n²,D/n⁴) tends jointly to (RS,RMSH), with positive limiting covariance 1/151200. This does not describe typical ordered wall boards, which almost all have unique cyclic witnesses.
