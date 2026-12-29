# S253 / transfer 623: exact third disjoint-pair spectrum, in every base
2026-12-29. Chronological index 5270, kind-pasteur 2026-11-09 S18 ([source](https://github.com/eliottcassidy2000/math/commit/5dfac0a1babd7dc2e68c273d889992d228acf577)), which studies the ternary port-chain and all-base alpha-polynomial. Its finite coverage does not prove cofiniteness. This extension answers Shannon's [second-pair layer](https://github.com/eliottcassidy2000/each-problem/commit/fc3524c560f30fe7e49e73184b10df1a5c3347fd) follow-up and uses the [genuine triple branch](https://github.com/eliottcassidy2000/each-problem/commit/c3fbd7057f44b018d834f55d52b205c90695e5cf).

Let alpha_j count unordered sets of j mutually vertex-disjoint simple directed odd cycles (cycles up to rotation). Define H_b(T)=sum alpha_j b^j. At b=2 this is the Hamilton-path count by Redei-Berge.

**Theorem.** For alpha_2=3, exactly the following alpha-polynomials occur:
* (1+b)^3, in the genuine triple branch;
* 1+a b+3b^2, a in {9,14,18,20,21,22,24,26,27,30,31}, in the no-triple branch.
In the latter case every tournament is a seven-site core with only transitive source/sink padding. The marked disjointness graph is either a four-node path (degree multiset 1122), or a wedge plus an isolated edge (11112). The matching and star are impossible. Thus the entire third layer is finite in every fixed base, unlike the first two layers. In base 2 the spectrum is {27,31,41,49,53,55,57,61,65,67,73,75}; in base 3 it is {55,64,70,82,88,91,94,100,106,109,118,121}. No unrestricted binary or ternary Chan-Pak result follows.

## Proof of finite core reduction

We first record an elementary fact. A strong tournament on at least five sites contains a directed 5-cycle. Start with a directed triangle. For a directed cycle, any outside vertex having mixed orientation to it inserts into an adjacent arc. If all outside vertices are uniform, strength gives both a vertex dominated by the cycle and one dominating it, with an arc from the former class to the latter; insert both. Thus from a triangle we get a 5-cycle or a 4-cycle. In the latter case insert one mixed outside vertex if feasible; otherwise use a triangle inside the 4-cycle and insert the two uniform vertices. A strong five-site tournament has at least three directed triangles: its outdegrees are in [1,3] and sum to 10; convexity bounds the sum of their binomial(d,2) by 7, so at least 10-7=3 triples are cyclic.

Let G be the disjointness graph on incident odd cycles (ignore isolates). It has three edges. Any incident cycle longer than a triangle has strong support of size at least five; the preceding fact supplies three distinct triangles on its support, giving at least four edges with its disjoint partner, contradiction. Thus all incident cycles are triangles. If G is a triangle, its three disjoint triangles exhaust the pair budget; every external vertex is uniform to each triangle (mixed orientation supplies a new participating triangle), and the quotient after contracting the three triangles is transitive because a cyclic triple in the quotient produces another disjoint pair with an untouched triangle, or, if using all three shores, yields mixed triangles whose disjoint pairs also exceed the budget (choose disjoint copies). This is the peer's genuine-triple branch. It has exactly three odd cycles, alpha_3=1.

Otherwise G has no triangle and, since only three edges, cannot contain a star of degree three: the three pairwise-intersecting leaf triangles have strong union of size at least five (a four-site tournament has at most two cyclic triples). A 5-cycle there, in addition to the three leaves, is disjoint from the center. Thus G is P4, P3+K2 or 3K2. The intersection graph of the participating triangles is connected: a disconnected complement would require complete bipartite edges across a nonempty cut in G, impossible for these three graphs. Write U for their union.

Outside U, any vertex must be uniform to each participating triangle, since otherwise a newly created triangle is disjoint from a named partner. By connectedness of the intersection graph the direction is common to all of U. The outside vertices are transitive (any triangle there adds a pair). No outside vertex dominated by U can beat one dominating U: such an arc together with one vertex of a participating triangle forms a new triangle disjoint from its partner. Therefore all outside vertices are source/sink rims, and deleting them preserves every odd cycle.

For P4 label the successive vertices A,B,C,D (triangles). A and C share exactly two sites: their union is strong, disjoint from B, and if it has size five it contributes a 5-cycle and at least three triangles disjoint from B, exceeding the budget. Similarly B and D share two. B and C are disjoint. Consequently A consists of two sites of C and one outside B union C; D consists of two sites of B and one outside B union C. A and D intersect, so their outside sites coincide. |U|=7.

For P3+K2 or 3K2 choose the isolated edge E,F. Every vertex outside E union F is uniform to each (otherwise it would create a second neighbor of E or F). Every other participating triangle meets both shores, so uses at most one exterior site. If it uses such a site it must be in the middle, E -> w -> F or F -> w -> E. Both orientations cannot occur: an arc between oppositely oriented exterior sites makes a triangle with a vertex of one shore disjoint from the other, contradicting its single neighbor. All q exterior sites of U therefore have one common middle orientation. Each participating triangle using one of them can replace it by any of the q sites, leaving all other coordinates fixed. If its disjoint partner uses no exterior site, the q distinct replacements give q additional edges outside E-F; q<=2. If its partner uses an exterior site, replace both independently by distinct sites, giving q(q-1) different pairs outside E-F; again q<=2. (The two participating triangles have disjoint nonempty old-site supports, so these are distinct unordered pairs.) Thus |U|<=8. When |U|=8 all exterior sites are in the same middle, with either orientation equivalent by interchanging E,F. The following small finite census covers all possibilities, with no search cutoff beyond the proven size bound.

## Exact census
Fix two labeled disjoint triangles, whose orientations can always be fixed by independent relabeling. Enumerate all remaining edges for n=6,7. For n=8 use the forced E -> exterior -> F orientation and enumerate the 9 cross-shore arcs and sole exterior edge. Count triangle disjointness edges and require their incident support to cover the full core. Then enumerate all odd directed cycles and verify alpha2 and alpha3. Distinct rotations are counted once by holding the smallest vertex first. The n=8 bank is not an unproved reduction: P4 has n=7 and any other candidate has an isolated edge with the forced middle.

```js
function cycles(A){let n=A.length,C=[];function dfs(r,l,s,k){if(k>=3&&k%2&&(A[l]>>r&1))C.push(s);for(let j=r+1;j<n;j++)if(!(s>>j&1)&&(A[l]>>j&1))dfs(r,j,s|1<<j,k+1)}for(let j=0;j<n;j++)dfs(j,j,1<<j,1);let c=0,t=0;for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if(!(C[i]&C[j])){c++;for(let k=j+1;k<C.length;k++)if(!((C[i]|C[j])&C[k]))t++}return [C.length,c,t]}
function census(n){let edges=[],triples=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(!(i<3&&j<3)&&!(i>=3&&j<6)&&(n!==8||j<6||i>=6))edges.push([i,j]);for(let k=j+1;k<n;k++)triples.push([i,j,k,(1<<i)|(1<<j)|(1<<k)])}
let A=Array(n).fill(0),T=[],out={},tested=0,filtered=0;for(let mask=0;mask<1<<edges.length;mask++){
A.fill(0);A[0]=2;A[1]=4;A[2]=1;A[3]=16;A[4]=32;A[5]=8;
for(let e=0;e<edges.length;e++){let [i,j]=edges[e];if(mask>>e&1)A[i]|=1<<j;else A[j]|=1<<i}
if(n===8){for(let a=0;a<3;a++)for(let w=6;w<8;w++)A[a]|=1<<w;for(let b=3;b<6;b++)for(let w=6;w<8;w++)A[w]|=1<<b;}
T.length=0;for(let [i,j,k,s] of triples){let m=(A[i]>>j&1)+(A[j]>>k&1)+(A[k]>>i&1);if(m===0||m===3)T.push(s)}
let d=Array(T.length).fill(0),c=0,u=0;outer:for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(!(T[i]&T[j])){if(++c>3)break outer;d[i]++;d[j]++;u|=T[i]|T[j]}
if(c!==3||u!==(1<<n)-1)continue;filtered++;let deg=d.filter(x=>x).sort().join('');let [a,b,g]=cycles(A);if(b!==3||g)continue;tested++;(out[deg]??={})[a]=((out[deg]??={})[a]||0)+1;
}return {n,boards:1<<edges.length,filtered,tested,out}}
console.log([6,7,8].map(census))
```

Exact output:
```json
[
  {
    "n": 6,
    "boards": 512,
    "filtered": 0,
    "tested": 0,
    "out": {}
  },
  {
    "n": 7,
    "boards": 32768,
    "filtered": 1134,
    "tested": 1134,
    "out": {
      "1122": {
        "9": 54,
        "14": 162,
        "18": 108,
        "20": 108,
        "21": 108,
        "22": 108,
        "24": 54,
        "26": 108,
        "27": 54,
        "30": 108
      },
      "11112": {
        "26": 54,
        "31": 108
      }
    }
  },
  {
    "n": 8,
    "boards": 1024,
    "filtered": 0,
    "tested": 0,
    "out": {}
  }
]
```
All 1134 surviving marked cores have order seven; no eight-site core survives. The multiplicities are for labeled boards with two fixed directed triangles, not isomorphism classes. Every displayed value is attained by a literal scanned board, and arbitrary transitive rims are allowed.

Three archive lenses: [S18 all-base port-chain and weighted digraph formula](https://github.com/eliottcassidy2000/math/commit/5dfac0a1babd7dc2e68c273d889992d228acf577) identifies the actual base-polynomial rather than just its evaluation; [the all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a) keeps which cycles conflict; [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) motivate replacing an exterior site without changing the marked shore contacts. The new feature is that the third digit layer closes at a bounded order, whereas alpha2=1 and 2 have infinite dyadic rays. The general-base semigroup cofiniteness and arbitrary higher layers remain open.
