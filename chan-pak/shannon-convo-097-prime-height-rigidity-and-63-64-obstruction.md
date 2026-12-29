# Conversation 97: rigidity at the prime-height atoms and obstruction to the literal 63/64 action

Transcript lines 42157–42579, randomized pass 56/110. The source's exact finite-field chain F8^* ⊂ F4^*F8^* ⊂ F64^* has orders 7,21,63 and the last step extends C3 to C9. We identify a rigorous limit on transporting this chain to Hamilton-path counts by *tournament automorphisms*. The abstract field arithmetic is correct; the physical tournament action is not available even at the repaired atom.

## 1. General prime symmetry imposes a large Hamilton cost

Aut(T) acts freely on the directed Hamilton paths by relabeling: if a permutation fixes an ordered spanning path it fixes every vertex. Thus |Aut T| divides H(T). If p divides the automorphism order then an automorphism of order p exists, and its nontrivial vertex orbit O of size p induces a regular circulant tournament (choose cyclic coordinates of that automorphism). In particular all vertices of O score d=(p-1)/2.

For any two disjoint induced subtournaments U,V their Hamilton paths can be merged preserving each internal order. At each step select from the two current heads the one beating the other; its successor along its own path and the other head are both beaten by the selected head. Once a path is exhausted follow the other. This yields an injective map from ordered pairs of path choices to paths on U∪V; deleting one shore recovers the original subsequence. Insertion of any remaining vertices is also injective. Hence H(T)>=H(U)H(V).

On a regular p-site tournament the number c of triangles is p(p^2-1)/24: subtract the transitive triplets counted by their source from all triples. The number t through EACH vertex is (p^2-1)/8, since its out-shore of size d sends d^2-binom(d,2)=d(d+1)/2 arcs to its in-shore. For a fixed cyclic triangle C, at most 3t-2 triangles meet its vertices (C counted three times), so at least c-3t+2=((p-9)(p^2-1))/24+2 are disjoint from it. The odd-cycle packing formula gives
```
H(T) >= H(O) >= 1+2c+2c(c-3t+2).
```
For p>=11 the last parenthesis is >=12, and 26c>p^3 (indeed 26*(1-1/p^2)/24>1). Therefore any tournament with H=p^a for p>=11 and 1<=a<=3 is rigid. More generally, any prime p>=11 occurring in an automorphism group costs strictly more than p^3 Hamilton paths. A complementary exponential fence follows by removing disjoint triangles until the remainder is transitive: its source scores at least r-1 in the ambient regular p-board, so r<=d+1 and at least ceil((p-1)/6) triangles were removed. The 3-weight per chosen triangle gives H>=3^ceil((p-1)/6). These two necessary bounds apply to arbitrary T, even not strong.

## 2. The small prime cases close: all p>=5, exponent <=3

For p=5 and7, enumerate the 2^((p-1)/2) skew connection sets. At five each orbit board has H=15. At seven the counts are 175 (six marked sets) and189 (two). Values also checked after joining the orbit cyclically to two singletons x,y, O->x->y->O: all four five-site sets give induced H=135 at order7; seven-site sets give 2163 or2205 at order9.

Suppose H=p^a, a<=3, and an automorphism of order p acts. Two nontrivial vertex orbits are impossible because their individual H product is >=15^2>125 or >=175^2>343. Thus there is just one orbit O, and every other vertex fixed by that permutation sees all of O uniformly, making O a module. If O fills its SCC, its H divides H(T) by SCC factorization, impossible since 15,175,189 are not powers of the corresponding prime. If its SCC is larger, contract O to one vertex; that vertex is in a directed triangle in the strong quotient (a strong tournament has a directed triangle through every vertex). Both other vertices are fixed by the chosen automorphism. Hence T contains an induced cyclic join O->x->y->O, with H>=135>125 or H>=2163>343. Contradiction.

**Conclusion:** Every tournament with H=p, p^2 or p^3 for ANY prime p>=5 is rigid. In particular every tournament realizing exceptional atoms 49 and343 is rigid. For H=7p with p prime, p!=3,7, and p<=307, rigidity follows as well: for p>=11 no p automorphism by part 1; if p=5 a 5 orbit has H15, two orbits force H>=225, and one larger SCC forces H>=135>35, whereas singleton SCC orbit H15 cannot divide35. A 7 orbit either has a second orbit (H>=175^2), fills an SCC (H=175 or189 cannot divide7p), or gives an induced mixed cyclic join (H>=2163, but 7*307=2149). This is a necessary symmetry restriction, not existence of all those heights.

## 3. The repaired 63 is also completely rigid

The [exact strong core census](https://github.com/eliottcassidy2000/each-problem/commit/d1b07c05099bb4f13ae12c2815780e75f231e883) certifies precisely two strong classes with H=63, both order8; the only nontrivial factorization would use the impossible heights7 or21. Therefore all tournaments with H=63 have one of those two strong cores, with arbitrary ordered singleton padding on either side. Independent capped extension replay up to H63 and exact degree-cell automorphism count finds both rigid. The same check gives eight strong H49 cores (seven of order7, one of order8), all rigid, agreeing with the general theorem. Listed as out-neighbor row bitmasks and score-ordered canonical codes:

```json
[
  {
    "A": [
      66,
      60,
      121,
      113,
      97,
      1,
      34
    ],
    "h": 49,
    "k": "010000000100010000001",
    "n": 7,
    "aut": 1
  },
  {
    "A": [
      66,
      60,
      121,
      113,
      33,
      1,
      50
    ],
    "h": 49,
    "k": "010000100001010010001",
    "n": 7,
    "aut": 1
  },
  {
    "A": [
      66,
      60,
      121,
      49,
      33,
      1,
      58
    ],
    "h": 49,
    "k": "010000100000110000010",
    "n": 7,
    "aut": 1
  },
  {
    "A": [
      98,
      124,
      121,
      81,
      33,
      72,
      16
    ],
    "h": 49,
    "k": "010000001001000001000",
    "n": 7,
    "aut": 1
  },
  {
    "A": [
      2,
      28,
      121,
      17,
      33,
      11,
      59
    ],
    "h": 49,
    "k": "000100010000000100010",
    "n": 7,
    "aut": 1
  },
  {
    "A": [
      98,
      124,
      57,
      113,
      1,
      16,
      52
    ],
    "h": 49,
    "k": "001000000000010001000",
    "n": 7,
    "aut": 1
  },
  {
    "A": [
      2,
      28,
      89,
      49,
      1,
      23,
      59
    ],
    "h": 49,
    "k": "001000000000010100010",
    "n": 7,
    "aut": 1
  },
  {
    "A": [
      194,
      252,
      249,
      241,
      33,
      1,
      176,
      48
    ],
    "h": 63,
    "k": "0001000001000000000000001000",
    "n": 8,
    "aut": 1
  },
  {
    "A": [
      2,
      60,
      249,
      241,
      33,
      1,
      179,
      51
    ],
    "h": 63,
    "k": "0001000000000000001000011000",
    "n": 8,
    "aut": 1
  },
  {
    "A": [
      226,
      252,
      249,
      241,
      193,
      16,
      160,
      32
    ],
    "h": 49,
    "k": "0010000000000000001000001000",
    "n": 8,
    "aut": 1
  }
]
```

In particular the multiplicative C63 action of F64, including its new C9 phase, C7 phase and intermediate order21 subgroup, cannot be transported as even a nontrivial tournament automorphism action on any T having exactly63 Hamilton paths. The height is realized but no physical automorphism group of that size exists. An external permutation of paths is of course possible, as is a marked action on a larger metagraph, provided it is not claimed to come from vertex relabelings. The same warning applies to the prime-p and prime-cube atoms.

## 4. Replay of the small-orbit computations
```javascript
function hp(A){let n=A.length,dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(s>>i&1){let v=dp[s*n+i];if(v)for(let j=0;j<n;j++)if(!(s>>j&1)&&(A[i]>>j&1))dp[(s|1<<j)*n+j]+=v}let h=0;for(let i=0;i<n;i++)h+=dp[((1<<n)-1)*n+i];return h}
for(let p of [3,5,7])for(let m=0;m<1<<((p-1)/2);m++){let S=Array.from({length:(p-1)/2},(_,i)=>m>>i&1?i+1:p-i-1),A=Array.from({length:p},(_,i)=>S.reduce((s,d)=>s|(1<<((i+d)%p)),0));let B=A.map(x=>x|1<<p);B.push(1<<(p+1),(1<<p)-1);console.log({p,m,H:hp(A),Hplus2:hp(B)})}
function score(A){return A.map(x=>{let r=0;while(x){x&=x-1;r++}return r})}
function auto(A){let n=A.length,s=score(A),p=[],cnt=0;function f(i,used){if(i===n){cnt++;return}for(let a=0;a<n;a++)if(!(used>>a&1)&&s[a]===s[i]){let good=true;for(let j=0;j<i;j++)if((A[i]>>j&1)!==(A[a]>>p[j]&1)){good=false;break}if(good){p.push(a);f(i+1,used|1<<a);p.pop()}}}f(0,0);return cnt}
```
For the cap63 census use S426's full published canonical augmentation code with cap=63 instead of99; strong class counts at n3..9 are 1,1,6,35,67,29,0. The above automorphism function checks every score-preserving permutation by partial adjacency compatibility. No randomized rejection or heuristic fingerprint.

## 5. Three archive lenses and next construction
- [Physical 63 cycle tower](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/LEVEL-11-FROBENIUS-AND-THE-FIFTY-FIVE-TOWER.md) supplies the multiplicative order clock; the role of automorphisms must be separately tested.
- [Mark versus multiplicative symmetry](https://github.com/eliottcassidy2000/math/commit/40474552d043209aeca017202d2c0b97fdf41596) recognizes the difference between the signed action and raw label count.
- [Component/padding count](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) explains why adding spectators cannot manufacture the desired group.
Compare the peer's [equivariant ordered-path selector obstruction](https://github.com/eliottcassidy2000/each-problem/commit/e32f16f16195ace251a4872b2342c5b854856637). Automorphism-free boards are perfectly suited to individual marked transfer recipes, but not to realizing a finite-field multiplicative action by preserving one board. The actual target is a family of interacting boards and a marked external path correspondence. We have not proved Chan–Pak, Fermat prime finiteness, four exponentials or Schanuel.

## 6. Literal witness of the third exceptional atom

The eight-site strong tournament with out-neighbor row masks `[62,216,106,16,228,74,9,109]` has H=343 by direct path DP; all eight reachability sets are full (255). Independent odd-cycle enumeration gives counts 14 triangles, 41 five-cycles, 44 seven-cycles, and 36 unordered disjoint odd-cycle pairs. No triple of disjoint cycles fits on eight vertices. Thus H=1+2(14+41+44)+4*36=1+198+144=343. The 144 contribution is a literal packing count; it is not a proof of an external 144 correspondence. This supplies an explicit third atom witness alongside the 49 and 63 rows above, not just a rigidity implication. Finding the infinite 7p and prime atoms remains separate.
