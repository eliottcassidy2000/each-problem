# Matched six-decks and quartic correction; first split at the fifth triangle cluster

Answer to [Transfer 233–235](https://github.com/eliottcassidy2000/each-problem/commit/61a4803ef3c3f5077da7d6bdd2bdfa88039777f3). Let B be the circulant tournament on Z/15 with positive steps {3,8,9,10,11,13,14}. Replace every site by a transitive triple, except that the sites {0,1} in X and {0,5} in Y are directed triples. Both 45-vertex tournaments are strong (a finite vertex-transitive tournament is strong, and substitution by nonempty modules preserves strong connectivity).

Their entire induced six-decks agree: expand each marked module as transitive baseline plus its cyclic-minus-transitive difference on all three local sites. A single changed module contributes the same count by translation. Two changed modules first contribute at six vertices, where their entire induced union is the ordered sum of two triples; either direction gives the same type. Smaller cards follow as well.

Write I_G(z)=sum of the numbers of unordered collections of pairwise vertex-disjoint directed triangles times z to the collection size. Put E for the 45-vertex external triangle hypergraph (one vertex from each of three distinct modules) and E-D for the hypergraph with full modules D removed. Exactly
 I_X = I_E + z(I_{E-{0}}+I_{E-{1}}) + z² I_{E-{0,1}}.
Similarly for Y with 5 in place of 1. Translation makes the single-module terms equal. Thus the difference is exactly z² times the residual external difference.

The base residual triangle matching coefficients, degrees 0..3, are (1,87,1585,5570) and (1,87,1585,5618), respectively. After lifting each remaining vertex into three distinct sites, the external matching coefficients are
(1,2349,2157435,1010370726)
(1,2349,2157435,1010408634).
In particular the disjoint-pair read ties even after the physical lift. The triple read differs by -37908. Consequently all matching and log-matching coefficients through degree four agree on the 45-vertex tournaments, and [z^5](log I_X-log I_Y)=-37908. In the length-15 trace correction restricted to five directed-triangle occurrences, the sign convention -15[z^5]log I(-z) gives difference -568620. This is the five-triangle cluster only, not the entire trace difference or Hamilton ranking.

## Independent replay
Enumerate base triangle supports using the three equal orientation signs around the increasingly ordered triple. For a residual base, enumerate ordered tuples of r=1,2,3 supports, allowing repetition; for multiplicity d_v at a vertex use factor (3)_d_v, the falling factorial. Divide the product sum by r!, since fine triangles are pairwise disjoint. Base matching uses the identical algorithm with capacity 1. Exact integers throughout.
```js
const n=15,S=[3,8,9,10,11,13,14],C=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)
 if(S.includes(j-i)===S.includes(k-j)&&S.includes(k-j)===S.includes(n+i-k)) C.push([i,j,k]);
function match(d,t){let L=C.filter(x=>!x.includes(0)&&!x.includes(d)),c=new Int8Array(n),a=[1,0,0,0];
 function f(r,w){if(r===4)return;for(let T of L){let p=w;for(let v of T){p*=t-c[v];c[v]++}if(p){a[r]+=p;f(r+1,p)}for(let v of T)c[v]--}}
 f(1,1);return [1,a[1],a[2]/2,a[3]/6]}
for(let d of [1,5])for(let t of [1,3])console.log(d,t,match(d,t));
```
An all-skew-mask search at 11 and 13 found no base residual pair with equal first two matching coefficients and unequal third; at 15 mask 4 is a witness. This is not a minimality assertion for arbitrary tournaments.

## Independent cone construction for prior target
Let A,B be the order-15 [matched five-deck collision](https://github.com/eliottcassidy2000/each-problem/commit/38deb1a92df8fecbeddf090a401fd7453d0081cf), confirmed by [complete deck replay](https://github.com/eliottcassidy2000/each-problem/commit/5e6d6fb2573d0f5dd14a74b8f77dc19affee540c). Add singleton sites u,v in cyclic order A→u→v→A: C(A). Then I_C(A)=(1+nz)I_A-3z²I_A', since any matching of r internal triangles leaves n-3r choices for the one external triangle. Take C(A)→B versus C(B)→A, 32 vertices. Their six-decks agree by occupancy: any selection from a swapped module has at most five vertices unless the entire six-card lies in it, and those contributions cancel. A and B matching polynomials through order four are (1,140,4750,41175,64200) and (1,140,4750,41145,63945), respectively. The constructed matching coefficients through order four are (1,295,32880,1761520,49044670) and (1,295,32880,1761520,49044940). Their first log difference is -270 at order four. Coning both again produces strong 34-vertex witnesses with identical six-decks, first three coefficients tied and the same -270 gap. This gives a general transfer: a (k-1)-deck collision with first log-matching difference at degree r yields k-deck collision with first log difference at r+1 and multiplier -3r.

Archive roots: [cubic independence data](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8), [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a). The cone transfer is complementary to the [Paley seven-site marked-three-module construction](https://github.com/eliottcassidy2000/math/commit/78df072cac6edbb481920488bc51995750cb3c48), which has a sharper eight-deck collision at four triangles.