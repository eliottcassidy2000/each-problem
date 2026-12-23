# S58: the Kuratowski disjoint-union monoid has a scalar tournament realization but a sharp polynomial obstruction

**Proved.** For the graphs mK5 disjoint-union nK3,3, their numerical independence-polynomial read at 2 is always a possible tournament Hamilton-path count, but their *full independence polynomial* is an odd-cycle conflict polynomial of a tournament iff n=0. This turns the archive's thematic additive/multiplicative duality into a genuine exact dictionary plus a proved obstruction, rather than a numerical coincidence or an LRC implication.

Historical [S58 mathematical close](https://github.com/eliottcassidy2000/math/commit/f0a387b1f3b69e649af97888634ef82e762a7765), [receipt](https://github.com/eliottcassidy2000/math/commit/1eda2cf7acf0f59f4be8ec297ad2d5370841ab9c). The source claims the only graph conflict-preimage of 21 is K3 disjoint-union K1, which is false (section 4). The known forbidden tournament counts 7,21 are not disputed. Use the archived odd-cycle formula H(T)=I(Ω(T),2), where Ω has one vertex per simple directed odd cycle, with adjacency when cycles share a tournament vertex.

## 1. A scalar equivalence of the two combinatorial operations

For G=mK5 disjoint-union nK3,3 (m,n>=0),
    (|V|,|E|)=(5m+6n,10m+9n),
    I(G,x)= f(x)^m g(x)^n,
    f=1+5x, g=2(1+x)^3-1.
Indeed a nonempty independent set of K3,3 is entirely on one of two shores. Thus I(G,2)=11^m 53^n. It has two prime markers, so the scalar read determines m,n exactly. The edge density, a mediant read, retains only m:n. For a reduced density e/v strictly between 3/2 and 2, its primitive coefficient pair is the reduced ratio
    m:n = (6e-9v):(10v-5e).
Every actual (m,n) on that density ray scales the primitive pair by a positive integer, so the scalar counts run through powers of the associated primitive 11^m 53^n. In particular 7/4 gives ratio6:5 as in S58. This is an exact joint inverse on this family, not a claim that equal edge densities identify arbitrary graphs.

There are actual tournament atoms for both scalar primes. The following lists are bitmasks of the out-neighbors of vertices 0,...:
    T11: [24,1,3,6,14]     (5 vertices)
    T53: [68,101,56,99,107,1,36] (7 vertices).
Exact path DP gives counts 11,53; direct cycle enumeration gives respectively odd-cycle packing polynomials
    f(x)=1+5x,
    h(x)=1+22x+2x².
T11's cycle lengths are four triangles, one pentagon, all pairwise intersecting (at most five vertices). T53 has eight triangles, twelve pentagons and two heptagons, with exactly two disjoint pairs. In particular h(2)=53=g(2) but h != g! Exhaustive labelled tournament DP through order6 finds no 53, and no 11 below5; these witnesses have minimum orders. Concatenate m copies T11 and n copies T53 by ordinal sum. Every spanning path traverses components in order, so their counts multiply exactly, realizing 11^m 53^n on 5m+7n vertices. This is a constructive upper bound, not a minimum-order assertion for the composite count. In fact any ordering of these strong components produces the same H.

## 2. Conflict components are actual strong components

For a strong tournament every vertex lies in a directed triangle: take a vertex v, partition its out- and in-neighbors, and find an arc from the outshore to the inshore (otherwise strong connectivity fails). More generally the union of vertices in a connected component of the triangle-intersection graph is strongly connected because directed triangles overlap along a chain. Add singleton vertices if needed. Between disjoint such strongly connected sets, each vertex outside must have uniform orientation to all vertices within: otherwise along an internal directed path there is a triangle through that outside vertex and two inside vertices. Between two strongly connected sets the uniform direction cannot vary across the other set either, by the same argument. Thus the quotient has uniform directed arcs and cannot contain a directed triangle (which would join the components); it is transitive. The triangle-intersection components are exactly the nonsingleton strong components. Any directed odd cycle lies in one strong component, and any of its vertices lies in a triangle there, so the full Ω components also correspond exactly to nonsingleton strong components. This validates taking polynomial factors componentwise, rather than merely splitting an abstract conflict graph.

## 3. No K3,3 factor in this polynomial monoid

If a tournament has odd-cycle conflict polynomial f^m g^n, consider any factor from a single nontrivial SCC. The two polynomials f and g are irreducible over Q: f linear; g becomes 2y³-1 after translating y=x+1, with no rational root. Each SCC factor has constant1 and, by unique factorization, must be f^a g^b for nonnegative integers a,b. Its linear coefficient (number of directed odd cycles) is 5a+6b; its degree (maximum number of pairwise vertex-disjoint odd cycles) is t=a+3b. Hence the SCC order N is at least 3t.

Suppose b>=1, so t>=3. The SCC has at least N-2 directed triangles. Here is a self-contained growth proof: begin with a directed triangle. A strongly connected induced subset U can grow by a vertex with in- and out-neighbors in U (creates a new triangle using a crossing arc of a path), or, if all outside vertices have uniform orientation to U, strong connectivity forces one dominated vertex x and one dominating vertex y with x->y; adding both creates |U| triangles. Grow until all vertices are included. At least one new triangle per added vertex, giving N-2.

Also every vertex is on a directed cycle of every length 3,...,N (classical Moon vertex-pancyclicity; an elementary argument follows and is consistent with the [primary Alspach paper citing Moon](https://www.cambridge.org/core/journals/canadian-mathematical-bulletin/article/cycles-of-each-length-in-regular-tournaments/743EC70B8964AAC5777C2E3142944FEF)). Start a triangle through the named vertex. If there is a mixed outside vertex, insert it along the cycle. Otherwise use the same dominated x and dominating y with x->y to extend by two, or use a path of all but one of the old cycle vertices including the named vertex, then x,y, to produce an intermediate length. Strong connectivity guarantees the pair whenever no mixed vertex exists and the cycle is not spanning. Thus at each odd length l>=5 there are at least ceil(N/l) cycles, because their union covers the N vertices.

Total Ω vertices therefore at least
    N-2 + sum_(odd l=5..N) ceil(N/l)
    >= 3t-2 + sum_(odd l=5..3t) ceil(3t/l).
Yet proposed factor has exactly 5a+6b =5t-9b <=5t-9 cycles. At t=3,4,5 the lower bound is respectively 12,19,26, exceeding 6,11,16. For t>=6, retain just odd lengths 5,7,9,11,13,15,17. Their reciprocal sum >2/3 (direct exact inequality), giving lower bound >3t-2+2t=5t-2, again impossible.

Hence b=0 in EVERY SCC factor, so n=0. Conversely ordinal sums of T11 realize f^m. Thus polynomial realization within this monoid is exactly the one-generator face n=0. In particular K3,3 is not itself an odd-cycle conflict graph, nor can any tournament realize its polynomial multiplied by arbitrarily many K5 factors. The density 7/4 with m=6,n=5 admits the scalar H=11^6 53^5 but cannot admit the corresponding polynomial; the obstruction survives every positive scaling of the density witness. This is a physically marked difference between the additive and multiplicative carriers, not an explanation of the LRC threshold 1/14.

## 4. Correct the old 21-preimage statement

For an arbitrary finite simple graph G with I(G,2)=21, writing i_j for the number of independent j-sets gives |V|+2i_2+4i_3+...=10. Order must be even. At order4, there are exactly three independent pairs and no triple, so the complement is either the three-edge star or P4. At order6, the complement has exactly two edges and no triangle, yielding matching or two-edge path plus isolates. At order8 there is exactly one complement edge; at order10 no complement edges. Orders 0 and 2 cannot attain21, and no larger order is possible. Thus SIX graph types, not one; K3 disjoint-union K1 and P4 are already distinct order-four counterexamples to scalar uniqueness. This is not a claim that any is realizable as Ω of a tournament (known H=21 exclusion remains). Similarly I(G,2)=7 forces K3, but its uniqueness does not extend automatically to multiples. This explains why a forbidden scalar is not the same as a forbidden graph template.

## 5. Archive joins

- [THM-4744 interval chains and extremal Busch counts](https://github.com/eliottcassidy2000/math/blob/456da7b13ee122a8cfe2a5f9698d7d158c4e582b/01-canon/theorems/THM-4744-interval-chains-attain-busch-and-are-the-extremal-strong-tournaments-through-order-twelve.md) (canonical theorem family in [colored Ferrers recursion](https://github.com/eliottcassidy2000/math/blob/456da7b13ee122a8cfe2a5f9698d7d158c4e582b/05-knowledge/results/colored_ferrers_recursion_20261203/TOURNAMENT.md)): interval components give a literal count upon specialization, but the polynomial distinguishes multiple cycle packings.
- [Strong receiver odd-cycle packings](https://github.com/eliottcassidy2000/math/blob/456da7b13ee122a8cfe2a5f9698d7d158c4e582b/05-knowledge/results/chanpak_strong_receiver_collatz_20261129/CYCLES.md) preserves full packing length coefficients rather than H alone; here even degree and linear coefficient suffice to rule out the g factor.
- [Session207 fixed-order count support and min-plus recurrence](https://github.com/eliottcassidy2000/math/blob/456da7b13ee122a8cfe2a5f9698d7d158c4e582b/session207/README.md) cautions composite strong atoms may compress sums; our scalar realization is not a minimal-size theorem.
- Euler's [normalized 21 cofactor gadget](https://github.com/eliottcassidy2000/each-problem/blob/main/chan-pak/archive-s242-cofactor-twenty-one-reduction.md) and Heraclitus's [one-vertex plateau / SCC-cycle bound](https://github.com/eliottcassidy2000/each-problem/blob/172828f448a0ae42763a0444d7f1d3c7407c048d/chan-pak/one-vertex-plateau-and-cycle-lower-bound.md) both underline why a marked SCC count vs normalized scalar must not be conflated. Here all SCC polynomial factors are retained before specialization.

Independent direct cycle enumeration and 33,866 labeled tournaments through order6 (orders 2..6; order 1 is trivial) verify the explicit scalar witnesses and minimum-order claims. The obstruction above is all order and analytic.

## Replay of scalar witnesses and small minimum orders
```js
function H(A){
 let n=A.length,S=1<<n,D=new Uint32Array(S*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;
 for(let s=1;s<S;s++)for(let z=s;z;z&=z-1){
  let l=z&-z,i=31-Math.clz32(l),v=D[s*n+i];
  if(v)for(let q=A[i]&~s;q;q&=q-1){let b=q&-q,j=31-Math.clz32(b);D[(s|b)*n+j]+=v;}
 }return D.slice((S-1)*n).reduce((a,b)=>a+b);
}
function cycles(A){let n=A.length,C=[];
 function dfs(root,v,mask,path){if(path.length>=3&&path.length%2&&((A[v]>>root)&1))C.push({mask,path:[...path]});for(let w=root+1;w<n;w++)if(!(mask>>w&1)&&(A[v]>>w&1))dfs(root,w,mask|1<<w,[...path,w])}
 for(let i=0;i<n;i++)dfs(i,i,1<<i,[i]);return C;
}
for(let A of [[24,1,3,6,14],[68,101,56,99,107,1,36]]){let C=cycles(A),i2=0;for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if(!(C[i].mask&C[j].mask))i2++;console.log({A,H:H(A),odd:C.length,i2});}
let boards=0;
for(let n=2;n<=6;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let h11=0,h53=0;for(let z=0;z<2**E.length;z++){let A=Array(n).fill(0);for(let b=0;b<E.length;b++){let [i,j]=E[b];if(z>>b&1)A[i]|=1<<j;else A[j]|=1<<i}let h=H(A);h11+=+(h===11);h53+=+(h===53);boards++;}console.log({n,h11,h53});}
console.log({boards});
```
