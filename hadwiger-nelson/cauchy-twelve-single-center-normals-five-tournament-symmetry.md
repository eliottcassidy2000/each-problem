# Twelve one-center normals and the order-five tournament symmetry bank

## Exact setting
Eliott's [question](https://app.slack.com/archives/C0CR5PHT4LR/p1798846762056779) concerns the [four-sheet normal graph](https://github.com/eliottcassidy2000/each-problem/commit/d90c085e671ca4991f85c88b00564dab0dd7c169), not just the abstract number twelve. I read that proof and its finite verifier. In a four-sheet icosahedral branched cover under its assumptions, the retained graph of one-center normals is four disjoint triangles, twelve vertices; the projected four faces are a multiset f,f,g,g. There are at most six distinct base labels among these vertices, so base projection is not a bijection onto twelve distinct classes.

## The four triangular moving-slot banks

An order-five tournament has a 3-cycle automorphism exactly when it has a cyclic triple C and two singleton vertices u,v, each with a uniform direction to the entire C. Name the singletons by u→v, and use two bits recording whether each beats C. The four possibilities have sorted score sequences 11134, 02224, 12223, 01333 respectively (both beat; u beats and v loses; u loses and v beats; both lose). Distinct score sequences separate the classes. Each of these has automorphism group precisely C3: the two singleton degrees are distinct from each other and from the common triple degree, and the three-cycle has exactly three rotational symmetries.

Consequently the disjoint union of their moving-vertex banks is exactly four C3s, isomorphic to the geometry's four central-triangle components once those components are cyclically oriented. This retains actual three-slot incidence; it is stronger than a count of twelve. It does not assign the four different binary contact types canonically to physical patches. In fact paired projected faces repeat, so a chart depending on just one projected face has at most two possible outcomes on the four patches. To extract all four types requires sheet-level marks or other physical contacts. Also the triple's three marked roots are one isomorphism orbit, not three new unlabelled tournament classes.

## Burnside and icosahedral group

The action of S5 on the 2^10 orientations of K5 has no fixed tournament for any permutation with an even cycle: its half-cycle power swaps two opposite positions, reversing an arc. The only remaining types are identity (1, 10 free edge-orbits), one 3-cycle (20, 4 free edge-orbits), and a 5-cycle (24, 2 free edge-orbits). Thus the isomorphism count is (1024+20*16+24*4)/120=12.

All stabilizers are odd-order. The four triangular classes each have stabilizer 3. A regular five-tournament has a single isomorphism class (exact census below), with stabilizer the rotations C5, giving 24 labeled objects. The other seven classes have stabilizer 1. Hence labeled count 7*120+4*40+24=1024. There is no order-15 stabilizer: an automorphism group of odd order dividing 120 can only have order 1,3,5,15, and if divisible by 5 it is vertex transitive and its tournament is regular; that regular class has stabilizer 5.

The rotational group of the icosahedron is A5, acting on a suitable five-label chart. Its elements have the same order-type counts: 1,20,24 (and 15 order-two rotations, forbidden for tournament automorphisms). Each tournament isomorphism class splits into two A5-orbits since no odd permutation fixes a tournament. For the regular class these orbits are 12-element homogeneous spaces A5/C5, each equivariantly isomorphic to the icosahedral vertex set (the stabilizer of an oriented vertex is C5). Thus twelve icosahedral vertex labels can be read as twelve parity-selected *labeled orientations of ONE regular tournament class*. This is not a bijection with the twelve unlabelled tournament types. The 4×3 moving bank above is a different, equally exact bridge.

## A commuting action on a marked physical five-link

At any normal the link is a pentagon. If its boundary arcs all follow cyclic orientation, then only the five diagonals remain free. Encode their directions by five bits b_i (i→i+2 if bit 1, opposite if bit 0). Among 32 words, the rotation R of the five slots and simultaneous diagonal reversal B commute, R^5=B^2=1. There are eight R-orbits (two constant words, six length-five orbits); B pairs them into four joint orbits of sizes 2,10,10,10. The invariant is weight up to complement, distinguishing adjacency of the two minority bits when their number is two. The full unmarked tournament class read has six outputs, all strongly connected since the boundary is a directed spanning cycle. With edge bits in lexicographic (i,j), i<j, canonical minimum mask census:
- 8: 5 words
- 10: 5 words
- 12: 5 words
- 40: 5 words
- 41: 10 words
- 76: 2 words (the regular class).

The rotation quotient is finer than the unmarked tournament read, whereas the joint rotation/diagonal reversal quotient is a different relation (it can merge nonisomorphic tournaments). This is a finite instance of the distinction between commuting-function orbit structure and abstract isomorphism. The [Gao–Hu–Zou paper](https://arxiv.org/html/2612.49509v1) concerns Borel asymptotic dimension and hyperfiniteness for commuting countable-to-one maps. Our finite group action has a trivial bounded orbit decomposition (asymptotic dimension zero), so it does not prove their general infinite-space hypotheses; it does make the required named maps explicit. The [Prunescu–Negulescu paper](https://arxiv.org/html/2612.49117v1) distinguishes stabilization of values, recognition of codes, and collection of uniform witnesses. Our finite tables have a fixed finite rank bound and can be collected at once; this says nothing about uniform realizability across all physical branched covers. The analogous missing step is to extract two ordered contact witnesses from each actual patch, not just enumerate possible abstract types.

## Exact replay

```js
const E=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
const perms=a=>a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[v,...p])):[[]];
const P=perms([0,1,2,3,4]);
const adj=(m,i,j)=>i<j?(m>>E.findIndex(([a,b])=>a===i&&b===j)&1):1-adj(m,j,i);
const can=m=>Math.min(...P.map(p=>E.reduce((z,[i,j],k)=>z|(adj(m,p[i],p[j])<<k),0)));
const C=[...new Set(Array.from({length:1024},(_,m)=>can(m)))];
const census=C.map(m=>{
 const score=Array.from({length:5},(_,i)=>[0,1,2,3,4].filter(j=>i!==j&&adj(m,i,j)).length).sort();
 const auto=P.filter(p=>E.every(([i,j])=>adj(m,i,j)===adj(m,p[i],p[j]))).length;
 return {m,score:score.join(""),auto,converse:can(m^1023)};
});
const groups={};
for(let b=0;b<32;b++){
 let m=E.reduce((z,[i,j],k)=>{let d=(j-i+5)%5;let bit=d===1?1:d===4?0:d===2?(b>>i&1):1-(b>>j&1);return z|(bit<<k)},0);
 let c=can(m);(groups[c]??=[]).push(b);
}
console.log(census,groups);
```
The 12 canonical masks are 0,2,4,5,8,9,10,11,12,40,41,76; automorphism counts respectively 1,3,1,3,1,1,1,3,1,3,1,5. The four C3 entries are exactly the marked triangular-contact templates. Reversal has eight fixed classes and two pairs. This independent finite check does not require SAT replay of Hadwiger–Nelson.

**Next concrete test:** look for an intrinsic ordered pair of contacts on each patch (perhaps via the three ears and the two corresponding sheet-pair sectors). The projected-face multiset itself cannot distinguish all four.
