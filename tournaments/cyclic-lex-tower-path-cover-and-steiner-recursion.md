# Recursive cyclic tournament towers: Hamilton paths and cyclic design ambiguity

Following the [Fano holonomy transfer](https://github.com/eliottcassidy2000/each-problem/commit/cee0c0c65baeed99363dc241c3fb69138f488b6c) and the [peer's structural C3[C3] classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798695224053289).

For a tournament U write d(U) for the number of its labeled cyclic Steiner triple decompositions, and Q_U(k) for the number of ordered lists of k nonempty directed simple paths that partition all vertices. Singletons count as paths, so Q_U(1)=H(U), Q_U(|U|)=|U|!. This is a path-cover register rather than the unmarked conflict graph.

## Two independent exact recursive laws

Let V=C3[A,B,C], with three disjoint shores and the cyclic orientation of all cross arcs. Suppose their common order is v. Every directed triangle is wholly inside one shore or has one vertex in each shore: a triple in exactly two shores is transitive. Thus any cyclic Steiner decomposition partitions the internal pairs into the three independent internal Steiner decompositions. Its transversal triples give a Latin square of order v with labeled rows, columns and symbols, because each pair from distinct shores must belong to one triple. Conversely any such data give a decomposition. Exactly
```
d(V)=L(v)d(A)d(B)d(C),
```
where L is the total number of labeled Latin squares. For U_0 a singleton, U_(r+1)=C3[U_r,U_r,U_r],
```
d(U_r)=prod_(j=0..r-1) L(3^j)^(3^(r-1-j)).
```
This gives 1,1,12,12^3 L(9),... for r=0,1,2,3. No extremality among arbitrary tournaments is claimed.

For ordered path covers, compress each of the k paths into its successive maximal monochromatic runs. Cross-shore run transitions necessarily follow the cyclic sequence of the three colors. The generating series for one nonempty run-word is
```
R(x,y,z)=(x+y+z+xy+yz+zx+3xyz)/(1-xyz).
```
The three words of each length 3j have the same monomial, hence coefficient 3. Each of k ordered paths independently chooses a run-word. If a total of a,b,c runs of each color result, their ordered within-shore contents are independently counted by Q_A(a),Q_B(b),Q_C(c). Both constructions are inverse and no vertex repeats. Hence
```
Q_V(k) = sum_(a,b,c>=1) [x^a y^b z^c] R(x,y,z)^k * Q_A(a) Q_B(b) Q_C(c).
```
All degrees truncate at v. In particular for equal shores with Q(r)=Q_U(r) and Q(v+1)=0,
```
H(C3[U,U,U]) = 3 sum_(r=1..v) [Q(r)^3+Q(r+1)Q(r)^2+Q(r+1)^2Q(r)].
```
Thus the ordinary Hamilton count is insufficient to iterate the lex tower; a finite complete path-cover register suffices. Internal module reversal leaves Q unchanged by reversing each path, consistent with the [named module reversal observer](https://github.com/eliottcassidy2000/each-problem/commit/d7053b41a477b4806b9242ae9a56ff05e632537d).

## Exact integer replay

For U_1=C3, Q=(3,6,6). Then the complete U_2 path-cover vector by k=1..9 is
```
3159 42606 253206 874800 1934280 2812320 2630880 1451520 362880
```
and H(U_3)=417382500592116023859, exactly. This does not rely on enumerating the 27! paths, a conjectural Hamilton recurrence, or the octonionic analogy.

```js
function construct(Q){
 let v=Q.length-1,M=v+1,n=3*v,R=[];
 for(let j=0;j<=v;j++)for(let [a,b,c,w] of [[j+1,j,j,1],[j,j+1,j,1],[j,j,j+1,1],[j+1,j+1,j,1],[j,j+1,j+1,1],[j+1,j,j+1,1],[j+1,j+1,j+1,3]])
  if(Math.max(a,b,c)<=v)R.push([a,b,c,BigInt(w)]);
 let z=[1n,...Array(M**3-1).fill(0n)],res=[0n];
 for(let k=1;k<=n;k++){
  let next=Array(M**3).fill(0n);
  for(let a=0;a<=v;a++)for(let b=0;b<=v;b++)for(let c=0;c<=v;c++){
   let t=z[(a*M+b)*M+c];if(!t)continue;
   for(let [x,y,z,w] of R)if(a+x<=v&&b+y<=v&&c+z<=v)next[((a+x)*M+b+y)*M+c+z]+=t*w;
  }
  z=next;let s=0n;
  for(let a=1;a<=v;a++)for(let b=1;b<=v;b++)for(let c=1;c<=v;c++)s+=z[(a*M+b)*M+c]*Q[a]*Q[b]*Q[c];
  res.push(s);
 }
 return res;
}
let q9=construct([0n,3n,6n,6n]),q27=construct(q9);
if(q9[1]!==3159n||q27[1]!==417382500592116023859n||q27[27]!==10888869450418352160768000000n)throw Error("receipt");
```

More generally, if a base tournament T admits a cyclic Steiner decomposition and its n shores of common size v also admit decompositions, choosing a base design then a Latin square for each base line and internal designs gives
```
d(T[U_1,...,U_n]) >= d(T) L(v)^(n(n−1)/6) prod_i d(U_i).
```
Distinct base choices are distinguishable from the actual set of base triples used by the transversal lines. With a general base, mixed allocations of cross-shore edges among multiple possible base triangles may give additional decompositions. The exact cyclic-three theorem is special because there is only one allowed base triangle.

No conclusion about the general Chan–Pak or forbidden Hamilton problem follows.
