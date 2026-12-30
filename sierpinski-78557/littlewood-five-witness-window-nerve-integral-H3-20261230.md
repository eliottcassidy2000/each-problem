# The five Sierpiński witness window nerve has an integral H3 interval [15,22)

This is a topological extension of the [exact diameter-22 theorem](https://github.com/eliottcassidy2000/each-problem/commit/d4003911d112c0d95740b7a3915ced0bf061a839), with no claim that any of the five unresolved multipliers actually has a prime term. We use the same 360-clock bank of eleven actual primes 3,5,7,11,13,17,19,31,37,73,331.

Let a,b,c,d,e be the five smaller candidates 21181,22699,24737,55459,67607. Write U_v⊂Z/360 for the residues of the exponent at which the term for named multiplier v avoids all eleven primes. For integer D≥0 define

    X_D = { S⊆{a,b,c,d,e} : ∃ m mod 360, ∀v∈S,
                               ∃n∈[m,m+D] mod 360, n∈U_v }.

The choices of n need not coincide; the left endpoint m must be common. Equivalently X_D is the nerve of V_v(D)=U_v+{-D,...,0} in the common residue circle. Growing D gives literal simplicial inclusions.

**Exact theorem.** X_D has four contractible components at D=0, three at D=1, two at D=2; it is a connected cone for 3≤D≤14. For 15≤D≤21 it is exactly the boundary of an abstract 4-simplex. At D≥22 it is the full 4-simplex. Thus

    reduced H_3(X_D; Z) = Z for 15≤D≤21, and 0 otherwise,
    all other positive-degree integral homology vanishes.

The inclusion maps throughout 15≤D≤21 are identities, so there is one integral persistent H3 class with birth at 15, death at 22. In particular no field dependence or torsion is concealed by the calculation.

## Finite facet proof

The table lists every change of maximal faces. Between listed integer thresholds the complex is unchanged.

| D | maximal faces |
|---:|---|
|0| a, c, bd, e |
|1| a, c, bd, de |
|2| abd, c, de |
|3| abd, cd, de |
|4| abd, cde |
|7| abd, ade, cde |
|9| abd, bcd, ade, cde |
|11| abcd, abde, acde |
|13| abcd, abde, acde, bcde |
|15| abcd, abce, abde, acde, bcde |
|22| abcde |

For D=0,1,2 the components are plainly contractible (at D=2 a simplex with a single leaf edge, plus the isolated c). At every threshold from 3 to 13 all maximal faces contain d=55459, so X_D is a cone on this *same named* vertex. At 15 the previously missing facet abce enters; the five maximal faces are exactly the five facets of a 4-simplex. The integral cycle is the ordinary oriented boundary of the named oriented 4-simplex:

    z = [bcde] - [acde] + [abde] - [abce] + [abcd].

Its boundary is zero by opposite signs on every ridge. The standard simplex-boundary calculation gives H3=Z generated primitively by z, with all lower reduced homology zero. At 22 the simplex itself enters and z becomes a boundary. Removing **any** one of the five vertices at a D in [15,21] leaves a full tetrahedron and hence kills the class. This is a different deletion behavior from the strong tournament path-H3 examples; here the carrier is a simplicial nerve, not a directed path complex.

## Exact Helly and pairwise failure

For 15≤D≤21 every proper subfamily of the five physical avoidance sets V_v(D) has a common circular start, but the entire family does not. The exact Helly obstruction has size five. The pairwise graph already becomes complete at width 11, and its flag complex would add the full simplex at width 11, eleven steps before the true simplex enters. Even keeping all fourfold intersections does not determine the missing fivefold incidence. The former arithmetic witness nerve of individual congruence classes is flag by generalized CRT; the complementary, dilated avoidance sets used here are unions of residues and do not retain that property.

This provides a finite arity transition in an actual bank of prime-divisor tests. It is not evidence that the family of actual prime witnesses realizes these avoidance-set complexes. Indeed the direct sieve in the preceding note leaves only two minimal-diameter windows up to one larger clock, and one is killed by a proper divisor. The other survives all prime factors up to 50,000,000, so the bound 22 is sharp among arbitrary divisor banks bounded by 50,000,000, but remains only a necessary condition for actual primes.

## Reproducible integer replay

```js
const K=[21181,22699,24737,55459,67607],
 P=[3,5,7,11,13,17,19,31,37,73,331],L=360;
function power(a,b,p){
 let y=1;for(;b;b=Math.floor(b/2),a=a*a%p)if(b%2)y=y*a%p;
 return y;
}
const U=K.map(k=>Array.from({length:L},(_,n)=>n)
 .filter(n=>P.every(p=>(k*power(2,n,p)+1)%p!==0)));
const birth=new Array(32).fill(Infinity);birth[0]=0;
for(let D=0;D<=22;D++){
 const sets=U.map(u=>new Set(u.flatMap(x=>Array.from({length:D+1},(_,j)=>(x-j+L)%L))));
 for(let m=0;m<L;m++){
  let S=0;for(let i=0;i<5;i++)if(sets[i].has(m))S|=1<<i;
  for(let T=S;T;T=(T-1)&S)birth[T]=Math.min(birth[T],D);
 }
}
const expected=[
 [0,[1,4,10,16]], [1,[1,4,10,24]], [2,[4,11,24]],
 [3,[11,12,24]], [4,[11,28]], [7,[11,25,28]], [9,[11,14,25,28]],
 [11,[15,27,29]], [13,[15,27,29,30]],
 [15,[15,23,27,29,30]], [22,[31]]
];
const actual=[];
for(let D=0;D<=22;D++){
 const F=Array.from({length:31},(_,i)=>i+1).filter(i=>birth[i]<=D);
 const max=F.filter(i=>!F.some(j=>j!==i&&(i&j)===i));
 if(!actual.length||max.join()!==actual.at(-1)[1].join())actual.push([D,max]);
}
if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error("facet table");
console.log(actual);
```

## Archive bridges

* [The prime-witness flag nerve and infinite clique extension](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/selfridge-witness-nerve-infinite-clique-profinite-address.md) keeps individual congruences. Passing to dilated complementary windows changes the nerve; it is no longer flag, even though the underlying clock residues are exact.
* [Named ten-vertex path-H3 deletion obstruction](https://github.com/eliottcassidy2000/each-problem/commit/05e6dc82fb1581015c21eb52f5ca0b23fdcc93a6) preserves H3 under all single vertex deletions. The present simplex boundary does the opposite, so it supplies a sharp elementary comparison between the carriers rather than conflating them.
* [The score-preserving triangle reversal changes triangle-disjointness perfection](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) also distinguishes a named higher-order obstacle from complete scalar summaries. Here the pairwise graph is literally complete eleven steps before the final coherence condition.
* The [marked Rule 90 phase atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/sierpinski-78557-covered-address-versus-cellular-clock.md) emphasizes why the physical residue register is necessary. Applying a flag closure after projection destroys the exact top-dimensional obstruction we just proved.

No unrestricted Sierpiński result follows without actual positive prime witnesses for all five candidates.
