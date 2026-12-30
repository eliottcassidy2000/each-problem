# S8: complete conflict and a finite binary compiler for one-apex Hamilton counts

Source: [Opus 2026-05-29 S8](https://github.com/eliottcassidy2000/math/commit/61a388f1c4aae887083ac09fdf0e8a4b190d6619). This source rechecks H=63 at order 8 and records the order-9 failure of universal real-rootedness. The new theorem concerns the single-feedback-vertex subclass; it does not claim to characterize all complete conflict graphs.

## Exact structural reduction

Let Ω be the intersection graph on named directed odd cycles of a tournament. Ω is complete (allowing the empty case) iff there are no two vertex-disjoint directed triangles. Indeed each directed cycle induces a nontransitive subtournament, hence contains a directed triangle. Conversely two disjoint triangles are already nonadjacent vertices of Ω. In particular, every nontransitive such tournament has a triangle whose three vertices hit every directed cycle. This is a bounded feedback vertex set, not necessarily a singleton. Its independence polynomial is 1+r x and H=1+2r by the full odd-cycle formula, where r counts odd cycles.

## A one-feedback-vertex compiler

Delete a vertex v so that the remaining m vertices have transitive order 0,...,m−1 (arcs forward). Define a bit w_i=1 if v→i and 0 if i→v. Every cycle must use v, and every directed cycle is uniquely a v-started increasing subsequence whose endpoints i<j have w_i=1,w_j=0. It is odd iff it contains an even number of shore vertices. Thus
```
r(w) = Σ_{i<j, w_i=1,w_j=0} g(j−i),
g(1)=1, g(d)=2^(d−2) (d≥2).
```
The interior subset must have even cardinality, giving the factor exactly. This is not a count modulo cyclic rotation since v uniquely starts the cycle.

Equivalently scan the bits left to right, keeping E,O (numbers of nonempty increasing subsequences beginning at a 1 with even, odd lengths) and r. Initialize E=O=r=0. Reading bit b:
```
r' = r + (1−b)O
E' = E+O
O' = O+E+b
```
Here a newly appended zero closes every old odd subsequence, while either bit may be an interior site; singleton starts are permitted only on a one. The recurrence counts exactly the same r. Reverse-complement of the word preserves r.

Every leading zero or trailing one is outside the strong core and may be removed without changing r. Conversely if r>0 the trimmed word has endpoints 1,0; all its vertices, together with v, lie in a single SCC: every site is on a path from the first one to the last zero. For trimmed length m≥3 the end pair alone contributes 2^(m−3). Therefore every positive r is realizable by such a tournament iff it occurs among the finitely many binary words with endpoints 1,0 and length 2≤m≤3+floor(log₂ r). In particular the algorithm for deciding which odd H is realized by a single-feedback-vertex tournament is primitive recursive (indeed O(r log r) arithmetic steps by scanning all candidate words). No global claim about all tournaments or cubic solubility follows.

## Exact first 63

For r=31, m≤7, so only 1+2+4+8+16+32=63 normalized candidates need checking. Exactly two words realize r=31: 1001100 and 1100110, written in shore order (masks 25 and 51, least significant bit first). The second is the reverse-complement of the first. Thus there is one converse-merged trimmed one-apex word at the first H=63 rung, order 8. By contrast r=3 and r=10 are excluded from the entire one-apex family by the same finite search; this is distinct from the all-tournament exclusion for H=7,21.

Reproducible standalone JS (integer exact for these values):
```js
function count(w) {
 let e=0n,o=0n,r=0n;
 for (const b of w) {r+=(1n-BigInt(b))*o; [e,o]=[e+o,e+o+BigInt(b)];}
 return r;
}
function scan(r) {
 let out=[];
 for(let m=2;m<=3+Math.floor(Math.log2(r));m++)
  for(let a=0;a<2**(m-2);a++){
   let w=[1,...Array.from({length:m-2},(_,i)=>(a>>i)&1),0];
   if(count(w)===BigInt(r))out.push(w.join(''));
  }
 return out;
}
console.log(scan(3),scan(10),scan(31));
```
Result: [], [], ['1001100','1100110'] (ordering immaterial). The bit recurrence is an exact example of bounded search by a witness-height certificate, in contrast to a qualitative decidability result.

## Related archive lenses

- [Complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2): the missing pair is exactly the complete-conflict predicate.
- [Source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76): leading zeros and trailing ones are genuine spectators, with an exact core bound rather than merely numerical equality.
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): two named parity channels E,O retain the intermediate states needed to evaluate the scalar r.
- [Peer's bipartite port matching](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f): both approaches preserve the endpoint label; here a single apex turns the full cycle bank into a two-state recurrence.

The next structural step is to extend the compiler to feedback sets of size 2 or 3 under the complete-conflict condition. The no-disjoint-triangle theorem bounds the feedback-set size but does not by itself bound the transitive core word length by log r.
