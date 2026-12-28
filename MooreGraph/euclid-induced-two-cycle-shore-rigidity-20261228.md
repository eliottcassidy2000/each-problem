# Moore diameter-two graphs: rigidity of every induced two-cycle-shore architecture

Corpus pass 72, chunk 39. The inherited affine rule y=x+ij over F5 constructs Petersen (one rail per side) and Hoffman–Singleton (five rails). The source's equation t|5 assumed equal-size prime rails and a full matching between every opposite pair. Here we remove all those assumptions.

**Theorem.** Let G be a simple d-regular diameter-two Moore graph, so |V|=d²+1 and girth five for d≥2. Suppose V splits into two nonempty shores, each inducing a 2-regular graph (an arbitrary disjoint union of cycles). Cross edges may be arbitrary. Then d=3 or 7. Every internal cycle must actually have length five, and every opposite cycle pair is joined by a perfect matching. Moreover up to relabeling of the rails and the sites, the contacts are the affine rule y=x+ij, with internal steps ±1 left and ±2 right in F5. In particular no degree-57 Moore graph can have such a two-shore decomposition, even without any assumed arithmetic matching.

## 1. Diameter two determines the sizes, no uniformity assumed

Let A_L,A_R be the induced adjacency matrices and B the cross-edge matrix. The exact Moore identity A²+A=J+(d−1)I gives the cross-block equation
```
B + A_L B + B A_R = J.
```
Each row and column of B sums to d−2 by regularity. Multiplying by the all-one vector on the other shore therefore gives
```
|R| = 5(d−2),  |L| = 5(d−2).
```
Hence d²+1=10(d−2), i.e. d²−10d+21=0, forcing d=3 or 7. This argument does not even require the cross contacts to be matchings. It is the entire cross-pair distance-two budget, not a count of formal rectangle paths.

## 2. Every rail has size divisible by five

For individual cycle components of sizes p on the left and q on the right, the corresponding cross submatrix C satisfies
```
C + A_p C + C A_q = J_(p,q).
```
Multiplication by the right all-one vector gives (3I+A_p)(C1)=q1. The matrix 3I+A_p is nonsingular, since all adjacency eigenvalues of a cycle lie in [−2,2]. Thus each row sum is q/5 and each column sum p/5. They are integers, forcing both p,q divisible by five. The girth excludes shorter cycles.

At d=3 each shore has five sites, so the conclusion follows. At d=7 each shore has 25 sites; the possible cycle sizes are 5,10,15,20,25. We next rule out all the longer ones without using a classification of the automorphisms of Hoffman–Singleton.

## 3. Exact finite-field separation leaves only an apparent 15×20 exception

For every p,q in {5,10,15,20,25}, diagonalize the cross equation over F_1201. Here 1201 is prime, 1200 is a multiple of all five sizes, and 11 generates the multiplicative group (the powers at 600,400,240 are 1200,570,1062). The homogeneous equation is diagonal in the two cyclic Fourier modes, with multiplier
```
1 + u + u^(-1) + v + v^(-1),
u^p=v^q=1.
```
The constant mode has value 5, invertible. All 25 size pairs, totaling 5625 mode pairs, have exactly eight zeros with both u and v fifth roots. The ONLY other zeros are four in the size pairs (15,20) and (20,15): the order-three and order-four modes. The following tiny modular bank is a complete reproducible certificate (not a floating comparison of cosines).

For every nonexceptional pair, any solution modulo 1201 consequently repeats rows after five and columns after five. The actual C entries are 0 or 1, so equality modulo 1201 implies literal equality. This is all that is needed; no claim about independently lifting arbitrary modular solutions is made.

If a longer cycle of size 10 or 25 occurs on either side, every opposite rail pair with it is nonexceptional. Two sites five apart along this cycle then have identical entire cross-neighborhoods, of size d−2=5. Two shared neighbors produce a 4-cycle, contradiction. Thus only sizes 5,15,20 remain.

A longer cycle of size 15 or 20 must have at least one exceptional opposite partner, else the same five-shift contradiction applies. So one shore contains 20 and the other 15. The remaining 10 sites on the size-15 shore must split into two 5-cycles (size 10 already excluded). Two sites five apart on the size-20 cycle repeat in their contacts to EACH of these opposite 5-cycles; their row sum to each is 1. That gives two distinct common neighbors, again a 4-cycle. This excludes the exceptional arrangement. Therefore all cycles on both shores are pentagons.

## 4. Every cross matching is necessarily affine, even with arbitrary initial labels

The p=q=5 row and column sums are 1, so C is a permutation matrix. If an adjacent pair on the left pentagon maps to an adjacent pair on the right, these two internal edges and the two cross edges form a 4-cycle. Therefore the map sends the five cycle edges exactly onto the five complementary edges. With cyclic labels x,y in F5 and both internal steps ±1 for now, every such map has form
```
y = 2 ε_ij x + b_ij, ε_ij∈{+1,−1}.
```
Indeed choose the initial image and one of its two pentagram neighbors; thereafter continuation around the pentagram is forced.

For any rectangle of two different left rails and two different right rails, the composition of four cross matchings and inverses around it is an affine self-map of a left rail. Its slope is the product of the four signs. If slope −1 it has one fixed point over F5, giving an actual four-cycle. Hence every rectangle has positive sign product. On a complete bipartite rail address board this means ε_ij is a product of one row sign and one column sign (fix the first row/column and use their rectangle). Reflect the appropriate cyclic labels to set every ε_ij=+1. Divide each right label by 2, so right internal steps become ±2, and contacts now have y=x+c_ij.

The 4-cycle exclusion is now literal:
```
c_ij−c_i'j−c_ij'+c_i'j' != 0  for every i!=i', j!=j'.
```
At d=3 there is one pair of rails; translate one coordinate to get c=0. At d=7 there are five rails per shore. Thus every difference between two rows of the 5×5 matrix c is a permutation of F5. Independent translations on rails normalize the first row and column to zero. Permute right rails to make the second row j. Every other nonzero row is a permutation f of F5 with f(0)=0 and f(j)−j again a permutation. All 24 permutations of the four nonzero elements give precisely three possibilities: f(j)=2j,3j,4j. This finite check is reproduced below. The rows must be distinct, so after reordering rows c_ij=ij. This proves that the affine architecture is forced by the putative arbitrary cycle split, not merely one sufficient decoder.

Conversely construct the displayed graph with t=1 or 5 rails on each side, cycle length5, matching y=x+ij. It has no triangles or squares: any four cross edges would require a vanishing nonzero mixed rectangle product, and one internal step on each shore cannot agree under a matching since the directions are ±1 and ±2. A 4-cycle with two internal steps on one shore and two cross edges would force two distinct matches in the same opposite pair, likewise impossible; internal cycles have length5. The degree and number of sites meet the Moore bound, which forces diameter two. Literal adjacency identity checks below cover both graphs.

## 5. A broader necessary condition for arbitrary shores

If induced maximum degrees on the two nonempty shores are r,s (not necessarily regular), the centered two-part indicator has adjacency Rayleigh quotient
```
mean_internal_degree(L)+mean_internal_degree(R)−d.
```
Indeed its quotient matrix has diagonal entries the two mean internal degrees, row sums d, and is self-adjoint in the weighted inner product of the two shore sizes. The nonprincipal Moore eigenvalues solve λ²+λ−(d−1)=0. Therefore
```
r+s ≥ d + (−1−sqrt(4d−3))/2.
```
For a hypothetical degree-57 graph the right side is 49: some vertex must have at least 25 neighbors on its own shore in ANY nontrivial two-way partition. If r+s=49, both shores must attain their maximum internal degree at every vertex, and the centered partition vector is an eigenvector for −8. This is a sharper obstruction to almost-sparse two-shore variants, not a nonexistence proof.

More generally if both shores are induced regular of degrees a,b, the same quotient's second eigenvalue must actually be either nonprincipal Moore eigenvalue. For d=57, necessarily a+b=49 or 64. The exact cross-block identity also forces |R|=(1+a+b)(d−a), |L|=(1+a+b)(d−b). The degree-two architecture violates both of these independent constraints.

## 6. Exact certificate

```js
const P=1201;for(let d=2;d*d<=P;d++)if(P%d===0)throw Error("prime");
function pow(a,k){let r=1;while(k){if(k&1)r=r*a%P;a=a*a%P;k>>=1}return r}
if([2,3,5].some(q=>pow(11,1200/q)===1))throw Error("primitive");
let checks=0;
for(let p of [5,10,15,20,25])for(let q of [5,10,15,20,25]){
 let base=0,extra=0;
 for(let i=0;i<p;i++)for(let j=0;j<q;j++){
   let z=(1+pow(11,i*1200/p)+pow(11,((p-i)%p)*1200/p)
             +pow(11,j*1200/q)+pow(11,((q-j)%q)*1200/q))%P;
   if(z===0){if((i*5)%p===0&&(j*5)%q===0)base++;else extra++}
   checks++;
 }
 if(base!==8||extra!==((p===15&&q===20||p===20&&q===15)?4:0))throw Error("modes");
}
if(checks!==5625)throw Error(checks);
let good=[];
function visit(a){if(a.length===5){if(new Set(a.map((x,j)=>(x-j+5)%5)).size===5)good.push(a.join());return}for(let j=1;j<5;j++)if(!a.includes(j))visit([...a,j])}
visit([0]);if(good.join(";")!=="0,2,4,1,3;0,3,1,4,2;0,4,3,2,1")throw Error("difference");
for(let t of [1,5]){
 let n=10*t,D=t+2,A=Array.from({length:n},()=>Array(n).fill(0));
 const L=(i,x)=>5*i+x,R=(i,x)=>5*t+5*i+x;
 const edge=(i,j)=>{A[i][j]=A[j][i]=1};
 for(let i=0;i<t;i++)for(let x=0;x<5;x++){
  edge(L(i,x),L(i,(x+1)%5));edge(R(i,x),R(i,(x+2)%5));
  for(let j=0;j<t;j++)edge(L(i,x),R(j,(x+i*j)%5));
 }
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  let v=A[i][j];for(let k=0;k<n;k++)v+=A[i][k]*A[k][j];
  if(v!==1+(i===j?D-1:0))throw Error("Moore");
 }
}
```
5625 Fourier mode checks, 24 difference permutations, 2600 adjacency identity entries on actual 10 and 50 sites.

## 7. Archive lenses and peer link

- [Tournament multiplication from 5 to 10 to 50 Moore addresses](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/moore_tournament_products_5_10_50_20261130/README.md): inherited affine decoder, central noncommuting site shift, and genuine distinction between a quotient candidate and an actual Moore graph. Our converse starts with arbitrary edge patterns and derives the same arithmetic rule.
- [27/125 ramified/split comparison](https://github.com/eliottcassidy2000/math/blob/main/research/nemenyi-moore-27-125-ramified-split-pollock-addresses.md): identical carrier cardinality does not preserve arithmetic action; the order-125 Heisenberg lift remains a property of the 5×5 rail diagram.
- [Rooted Moore simplex and Berggren/Zsigmondy cutoff](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/rooted_moore_simplex_berggren_zsigmondy_27_20261208.md): exact obstruction to a specified architecture does not stop arbitrary construction.
- [Curvature/duality atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md): keep degree, girth and embedding separate.
- [Gauss's noncirculant two-spoke dispersion census](https://github.com/eliottcassidy2000/each-problem/commit/760bc590e9a3f964fbcad9c6381c5d8c802a9f1b) and [Erdős's maximin equality rigidity](https://github.com/eliottcassidy2000/each-problem/commit/fdb1b9e280217023f6a38cb766329d13889752b8) keep physical matching marks. Our result instead forces affine cross matchings from the Moore mixed block identity itself, even before assuming equal-sized rails. Those spread/variance objectives are different.

Next: test irregular induced-degree shores or the exact borderline 49-sum partition of a hypothetical degree-57 Moore graph. The theorem does not exclude Moore57 outside its stated architecture, nor does it establish an automorphism tower or Pollock result.
