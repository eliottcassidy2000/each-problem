# Unlabelled scored Gallai fibers: exact recursion, first chiral collisions and exponential lower bound

Archive pass 916/index 652/raw 653, [Opus S92i](https://github.com/eliottcassidy2000/math/commit/da54869067143b33b33cb60748be3f714db05069). This corrects the source's claim that packing classes consist only of global converse pairs. The ordinary packing polynomial already fails to distinguish two different self-converse five-site classes, as the [S92g transfer](https://github.com/eliottcassidy2000/each-problem/commit/1220160686bb5150bb053ca32175b8e262f3ddfe) demonstrates. Scores also need not be converse-invariant (they transform d into n-1-d). Arc reversal invariance by itself is not a proof of Redei oddness or the asserted formal-group link.

Use the stronger scored observer of [pass 915](https://github.com/eliottcassidy2000/each-problem/commit/c5bd672d684d51f430aa633e7db42a8c35bc15bb): the entire named triangle table and labeled degree vector. By the classical [C3-structure theorem](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf) and the run reversal bijection, this also specifies all induced H, cycle support counts and adjacency/skew spectral cards. A fiber has 2^b labelled completions from its balanced prime quotients. Here we count its distinct *isomorphism classes*.

## 1. Exact recursive Burnside law

At each module-tree node X let F_i be the set of unlabelled child completion types compatible with the child's observer. Sets F_i and F_j are identical or disjoint: if two completions are isomorphic, that isomorphism carries their cyclic-triangle tables and named score vectors, and therefore transports the entire fiber. Let f_i=|F_i| and color each child by its observer type up to renaming, equivalently by which set F_i it has.

For quotient Q let G be its automorphism group preserving these colors. Define B by

    B=(1/|G|) sum_{g in G} product_{cycles c of g} f_{i(c)}.

Every group cycle has a constant color, so one representative i(c) suffices. This is precisely Burnside on the possible child assignments. For a fixed quotient direction, B counts isomorphism classes of the assembled board in that direction. Every isomorphism must preserve the canonical module tree, and its permutation of children preserves their colors: an isomorphic child comes from the same or disjoint fiber observation. Conversely any quotient automorphism connecting allowed child assignment types extends to an isomorphism via child isomorphisms. Hence there is no uncounted interaction between nodes.

* For a linear or unbalanced prime quotient, its direction is fixed; the count is B.
* For a balanced prime quotient, its direction has two choices. If Q admits a color-preserving anti-automorphism, the two direction slices are isomorphic as orbits, so count B. Otherwise the slices are disjoint, giving 2B. (An isomorphism between the two directions is exactly a color-preserving anti-automorphism of Q.) 

Linear G is trivial. All tournament automorphism groups have odd order, since an involution would reverse the edge connecting a swapped pair. Anti-automorphisms, when present, form the other coset of the automorphism subgroup. The formula removes exactly the local quotient reflections that survive child colors.

**Maximally ambiguous labelled fibers at n=3^h have just one unlabelled class.** Equality b=(n-1)/2 requires equality in the digit-carry sum at every node. At the root, ternary digit sum 1 requires a balanced quotient with sum child digit sums 3; so it is a triangle whose three child sizes are equal powers of three. Recursively each is a maximizer. The only tree is the complete ternary cyclic substitution tree. All children have the same unlabelled type and every triangle direction is removable by a child swap. Thus every one of the 2^[(3^h-1)/2] labelled orientations is isomorphic, a particularly sharp distinction between the two counts.

## 2. The first unlabelled ambiguity is at eleven; first beyond converse at twelve

Through seven, exact enumeration of all isomorphism classes and their canonical triangle-plus-named-score signatures gives respectively 2,4,12,56,456 distinct signatures at n=3..7, with no two different classes in a scored fiber. For n=8,9,10 use the weighted balance criterion instead of a full high-order tournament census.

An even-size balanced node has even child sizes, because 2*out_i=W-w_i. For W=8 there is no possibility: a balanced 3-quotient requires equal weights, 4 is not a prime quotient and 5 children of even positive weights would exceed 8. For W=10, the sole possible prime quotient is a regular five-tournament with all weights 2, and all five child types are the unique two-tournament. This quotient is self-converse, so no extra unlabelled choice. Unbalanced root directions are fixed, and smaller child types are unique by induction.

At W=9 weights are all odd. For a three-quotient they are all 3; there are only two types of three-tournaments, so a color-preserving transposition reverses the triangle. A five-quotient must have weights (5,1,1,1,1) or (3,3,1,1,1). The first is impossible by weight balance. In the second, if the first size-3 child beats the second, it must lose to all three singletons, while the second beats all three singletons. Thus the singleton triple is a module, contradicting prime quotient. A seven-quotient has weights (3,1,1,1,1,1,1): three singleton children beat the heavy child and must have one outgoing edge each among the other singletons; their internal triangle-sized subtournament already consumes three such edges, so they cannot beat any of the other three. This gives a nontrivial module, again contradicting primality. The only remaining prime quotient is nine equal singleton weights. Brendan McKay's [complete 15-class regular nine-tournament catalogue](https://users.cecs.anu.edu.au/~bdm/data/rt9.txt), described [here](https://users.cecs.anu.edu.au/~bdm/data/digraphs.html), consists entirely of self-converse boards: independently found an anti-isomorphism for each of the 15 supplied rows (certificate below). Hence at n9 even the regular prime quotient has no extra class.

At n=11 a balanced prime regular tournament can be chiral. For example rows

    [62,1208,122,496,1888,1984,899,789,1543,1039,205]

encode a prime regular eleven-board with no anti-isomorphism (exact backtracking below). It and its converse share all named scores and the C3-table but are nonisomorphic. Every child of any root at n11 has size<=10 and therefore unique unlabelled completion; the root introduces at most two classes. Thus the maximum is precisely 2 at 11.

**No nonconverse pair at 11.** At a balanced root W=11 the child sizes are odd. No child can have weight 7 or more (balance at another child would require W>2w). A weight-5 child cannot coexist with a child of weight>=3 since that child's available half-total is at most 4. If all six other children are singletons, balance at the heavy child requires three singleton in-neighbors. Each has used its entire outgoing weight 5 on that heavy child and cannot beat either of the other two, impossible. So all child sizes are 1 or 3. All such children are self-converse, even when they have different types. Any two distinct completions of the root are therefore global converses (there are at most two directions). Unbalanced root has no ambiguity.

At n12 use three different four-site blocks: transitive, the unique strong four-tournament, and a directed triangle with a source adjoined. They have distinct child observer types. Equal sizes make the C3 outer quotient balanced, but no reflection preserves the three distinct child colors. Reversing its direction gives two nonisomorphic strong boards with identical scored observer. They are not global converses, because global reversal changes the source-plus-triangle child to a sink-plus-triangle type which is absent. Thus 12 is the exact first nonconverse unlabelled ambiguity.

## 3. Improved exponential lower bound: 3n/22 bits up to logarithmic cost

Lagrange's [four-family construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798338305548719?thread_ts=1798068356.969559&cid=C0CR5PHT4LR) uses the four size-4 types as seeds to obtain exponent n/8-O(log n). Improve the seeds using four regular prime eleven-tournaments that are pairwise neither isomorphic nor converse and are each nonself-converse:

    [62,1208,122,496,1888,1984,899,789,1543,1039,205]
    [62,1208,618,496,1380,1984,899,789,1543,1051,205]
    [62,1208,618,496,1828,1984,403,789,1543,1099,205]
    [542,1208,618,496,1828,1473,403,789,1543,1130,205]

Each seed's complete scored observer has two nonisomorphic completions, itself and its converse. Their four observer types are distinct by the prime classification. The four lists were generated by successive directed triangle flips from the cyclic interval eleven-board, preserving exact regularity; the replay verifies each of the 4 prime tests, 4 self-converse exclusions, and 6 pairwise isomorphism and anti-isomorphism exclusions.

Construct recursively four types at height h: at the next level omit one of the four available types, and substitute one completion of each of the other three into a directed triangle. All child sizes match, so the outer direction is balanced; the distinct child colors forbid color-preserving antisymmetry and nontrivial cyclic rotations. The four omitted-type choices give four different new observer types; each produces exactly 2a_h^3 unlabelled completions, given a_h at height h. Starting a_0=2 at size 11, obtain

    a_h = 2^[(3^(h+1)-1)/2],  n_h=11*3^h.

For arbitrary sufficiently large n, set q=floor((n-2)/11). In an ordinal join take d_h copies of height-h blocks, one fixed observer type each, according to the ternary digits d_h of q. The ordered SCC decomposition distinguishes the sequence of choices; each block is strong. Pad with the remaining singleton sites and wrap the joined board in a directed triangle with two singleton shores. The wrapped board is strong, and the large module is identifiable by size. All the resulting orientations have the same named scored observer; isomorphism does not collapse distinct ordered block choices. Hence the maximum strong unlabelled fiber is at least

    2^[(3q-s_3(q))/2] = 2^[3n/22-O(log n)].

The unrestricted labelled ceiling remains 2^[v_3(n!)]; the sharp unlabelled exponential rate is not claimed. This improves the 1/8 rate to 3/22, through explicit chiral seeds rather than increasing the number of labels.

## 4. Replay details

The regular-nine anti-isomorphism certificates, in the line order of McKay's rt9.txt, are these permutations (zero indexed):
    0: 7,8,2,4,3,6,5,0,1
    1: 0,6,5,7,8,2,1,3,4
    2: 5,8,3,2,7,0,6,4,1
    3: 1,0,6,8,7,5,2,4,3
    4: 7,3,6,1,4,8,2,0,5
    5: 0,6,5,8,7,2,1,4,3
    6: 0,5,6,8,7,1,2,4,3
    7: 1,0,5,3,7,2,8,4,6
    8: 5,6,8,7,4,0,1,3,2
    9: 5,6,8,7,4,0,2,1,3
    10: 0,5,6,8,7,1,2,4,3
    11: 0,5,6,8,7,1,2,4,3
    12: 7,1,8,4,3,6,5,0,2
    13: 8,1,5,4,3,2,7,6,0
    14: 0,5,6,7,8,1,2,3,4

The following verification tests a row list's regularity, primality and all possible directed isomorphisms (anti=true tests converse). For the nine catalogue, parse each row into the upper triangle (1 means i->j); test its displayed permutation directly. For the first onset lower bound, the earlier pass's orbit census supplies every tournament through seven; for each score-compatible permutation compute the named cyclic-triangle bit list and take the least such list following the sorted score vector. Grouping by these keys gives the claimed counts.

```javascript
function validate(r) {
 let n=r.length,M=(1<<n)-1;
 if(r.some((a,i)=>a>>i&1))throw Error("loop");
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
   if((r[i]>>j&1)+(r[j]>>i&1)!==1)throw Error("orientation");
 let reg=r.every(a=>a.toString(2).replaceAll("0","").length===(n-1)/2);
 let prime=true;
 for(let s=1;s<M;s++)if(s&(s-1))
   if(!r.some((v,i)=>!(s>>i&1)&&(v&s)!==s&&(v&s)!==0))prime=false;
 return {reg,prime};
}
function iso(a,b,anti) {
 let n=a.length,p=[];
 function dfs(mask) {
   let k=p.length;if(k===n)return p.slice();
   for(let j=0;j<n;j++)if(!(mask>>j&1)&&
      p.every((v,i)=>((a[i]>>k&1)!==(b[v]>>j&1))===anti)){
      p.push(j);let q=dfs(mask|1<<j);if(q)return q;p.pop();
   }
   return null;
 }return dfs(0);
}
const seeds=[[62,1208,122,496,1888,1984,899,789,1543,1039,205],[62,1208,618,496,1380,1984,899,789,1543,1051,205],[62,1208,618,496,1828,1984,403,789,1543,1099,205],[542,1208,618,496,1828,1473,403,789,1543,1130,205]];
for(let i=0;i<4;i++){
 const v=validate(seeds[i]);if(!v.reg||!v.prime||iso(seeds[i],seeds[i],true))throw Error("seed");
 for(let j=0;j<i;j++)if(iso(seeds[i],seeds[j],false)||iso(seeds[i],seeds[j],true))throw Error("duplicate");
}
```

## 5. Cross-index

[Metagraph class adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) distinguishes a labeled move from an orbit. [Principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) retain a marked spine, and [the edit-cube atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/tournament-edit-cube/archive-notes.md) makes the orientation-bit accounting explicit. Here the literal anti-automorphism determines whether a bit survives the unlabelled quotient. The next quantitative question is the optimal exponent of this unlabelled family, not a complete invariant from unmarked cycle totals.
