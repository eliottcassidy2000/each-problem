# The circular tournament converse split, stabilizer-resolved necklace count and marked repair (S591)

Source [archived S591](https://github.com/eliottcassidy2000/math/commit/a32dfacf3bdfa694ffd894dab23fda03f58ca3c7) compares the additive half-turn beat with Paley/QR beats. Classical input: Brouwer's [1980 enumeration of locally transitive tournaments](https://ir.cwi.nl/pub/6805) establishes the complemented cyclic shift-register correspondence. The switching interpretation is also established in [Babai and Cameron, 2000](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v7i1r38). We recover the known total formula, derive the exact converse split resolved by automorphism order, and give a short marked repair bound. No novelty claim for the classical enumeration.

## 1. Geometric and switching characterizations

A tournament is local (both the out- and in-neighborhood of every vertex are transitive) iff it contains neither W4 nor L4 (a directed triple with a common dominating or dominated vertex). For a 4-card with skew adjacency signs S, put
    Pf(S)=S12 S34−S13 S24+S14 S23.
The absolute value is 3 on W4,L4 and 1 on the other two 4-vertex types, as direct evaluation shows. Switching any cut multiplies Pf by the product of the four switching signs and preserves its absolute value; hence locality is switching-invariant.

Given a local tournament and root r, switch the set of its in-neighbors; this makes r a source. The remaining tournament must be transitive (a cyclic triple with r a source would be W4). Thus every local tournament is a cut switch of a linear order. Conversely a switched transitive tournament is local. It is realizable by n projective angles 0≤θ1<...<θn<π, with lifts θi+π wi for w in {0,1}^n, and arcs directed along the positive half-turn: for i<j, i beats j exactly when wi=wj. Any half-turn realization is local.

This gives the all-order Paley exclusion: for prime p≡3 mod4,p≥7, multiplication by quadratic residues acts regularly on the out-neighbors of zero, so the induced tournament is vertex-transitive and regular, with odd size (p−1)/2≥3. It cannot be transitive. In contrast a regular local tournament of order 2m+1 must in its circular order beat its next m vertices and is the unique interval carousel. Thus the archived Paley-vs-interval split holds at every such prime, not only the finite tests.

## 2. Classical complemented necklaces, then a converse refinement

Define T on n-bit words by left rotation and complementing the old first bit moved to the end. T^n complements all bits; T^(2n)=identity. The unlabelled local tournaments are exactly its orbits. Here is a direct proof of why no other identification is needed. The root-specific operation of switching its in-neighbors gives a unique linear order with that root first. That sequence is the projective cyclic order starting at the chosen root: after switching, all chosen lifts lie in the root's half-circle. Changing the root cyclically shifts this order, complementing precisely the bits whose chart crosses the old projective cut. Therefore every isomorphism respects this *oriented* projective cyclic order, and the only changes of the lifted word are T powers, including global complement. Conversely all T powers encode the same tournament by chart rotation.

For 0≤k<2n, let g=gcd(n,k), with gcd(n,0)=n. T^k fixes no words if k/g is odd; otherwise it fixes 2^g, since each coordinate orbit imposes one consistent binary constraint. Grouping by d=n/g, admissible k/g occur exactly when d odd, and there are phi(d) of them. Brouwer's total is consequently
    L(n)=(1/(2n)) sum_{d|n, d odd} phi(d) 2^(n/d).
The labelled count is (n−1)! 2^(n−1) because a fixed label root determines the source-switched order uniquely and the n−1 other switching signs.

Let R reverse the bit word. It gives the converse tournament by reversing the underlying linear order. RTR=T^(-1), up to the same convention of left shift, and R²=1. The number A(n) of T-orbits fixed by R (self-converse isomorphism classes) is the twisted Burnside sum (1/(2n)) Σ_{k=0}^{2n−1} |Fix(RT^k)|. This follows by counting solutions RT^k(w)=w: for every SC orbit of length l, each of its l words has exactly 2n/l such k; other orbits have none.

For k in 0..n−1, RT^k consists of a reversal with complementation on the first k sites and ordinary reversal on the remaining n−k sites. It has no fixed words for odd k, and exactly 2^(ceil(n/2)) for even k. For k+n, the roles of the complemented and ordinary blocks switch, so fixed words exist iff n−k is even, again with that same count. There are exactly n admissible k's: for n odd exactly one per pair; for n even both for even k, neither for odd k. Therefore
    A(n)=2^(ceil(n/2)−1).
The number of pairwise-converse pairs is (L(n)−A(n))/2. The SC fraction is asymptotic to n*2^(−floor(n/2)); it decays exponentially, unlike the small orders in the archive. At n=5 all four local classes are SC, at n=7 there are eight SC and one converse pair, and at n=14 there are 64 SC among 586 classes.

## 3. Resolve the self-converse ledger by actual automorphism order

Any automorphism preserves the projective circular order, so acts by a rotation. Its group is cyclic and its order r is odd and divides n (an even-order tournament automorphism would have a power swapping a pair and reversing its arc). Equivalently its order is the number of T powers fixing a representing word, since T^n is fixed-point-free and projection to the site rotations is injective on the stabilizer. For any odd divisor r|n, the words of T-period dividing 2n/r are precisely the antiperoidic repeats of words of length n/r: reading a word in blocks of length n/r, consecutive blocks are complements, and the global n-step complement is consistent because r is odd. This is a bijection at the necklace level and commutes with converse up to rotation (reversing the alternating blocks may globally complement the word, which is a T power).

Thus the number of classes with automorphism order divisible by r is L(n/r); the corresponding SC count is A(n/r). By odd-divisor Möbius inversion the exact order-r SC count is
    sum_{e|n/r, e odd} mu(e) 2^(ceil(n/(re))−1).
The analogous total replaces the power by L(n/(re)). For example at n=15 the SC stabilizer histogram is {1:123,3:3,5:1,15:1}. All converse isomorphisms are reflections of the projective circular order, so are involutions, and when the tournament is SC its extended automorphism/anti-automorphism group is dihedral of order 2r. Every anti-automorphism fixes exactly one physical site for odd n and none for even n (a reversing permutation cannot fix two vertices). This makes the modular parity and the named symmetry tree explicit.

## 4. Marked edit-stability certificate

Let B be the number of W4/L4 cards of an arbitrary tournament on n≥4. For vertex r let B_r count those cards containing r. After switching the in-neighbors of r to make r a source, the other n−1 vertices have exactly B_r directed triangles, by switching invariance of the forbidden cards and the universal root. In a minimum-backward-arc linear ordering of any tournament, every backward arc from position j to i<j is the long edge of some directed triangle whose middle vertex lies between i,j. Indeed moving i immediately after j, or j immediately before i, cannot improve the ordering. Hence i beats at least ceil((j−i)/2) of the other vertices of [i,j], and j loses to at least ceil((j−i)/2) of them. Both conditions exclude the opposite endpoint as the arc is backward, so there is a common intermediate k with i→k→j. Distinct backward arcs yield distinct such triples (each assigned triangle identifies its long backward edge). Therefore the minimum number of backward arcs is at most the directed-triangle count.

Repair the switched root-deletion tournament to a linear order by these flips, and switch back. The resulting tournament is local, with no flips incident to the original named root, and at most B_r total flips. Since Σ_r B_r=4B, the distance to the local class is at most floor(4B/n) (and at least ceil(B/binom(n−2,2)) since each flip changes at most that many four-cards). This gives a quantitative half-turn chart repair, not a regularity-preserving carousel repair and not a Lonely Runner proof.

## 5. Exact replay

```js
let rows=[];
for(let n=1;n<=18;n++){
 const N=2**n;
 function T(x){return (x>>1)|((1-(x&1))<<(n-1))}
 function R(x){let r=0;for(let i=0;i<n;i++)r=(r<<1)|((x>>i)&1);return r}
 let seen=new Uint8Array(N),counts=0,sc=0,hist={};
 for(let x=0;x<N;x++)if(!seen[x]){
   let a=x,cyc=[];do{seen[a]=1;cyc.push(a);a=T(a)}while(a!==x);
   let r=2*n/cyc.length,c=cyc.includes(R(x));counts++;sc+=c;hist[r]=(hist[r]??0)+Number(c);
 }
 if(sc!==2**(Math.ceil(n/2)-1))throw Error("SC");rows.push({n,counts,sc,hist});
}
console.log(rows);
```
Through n=18: totals 1,1,2,2,4,6,10,16,30,52,94,172,316,586,1096,2048,3856,7286; SC counts 1,1,2,2,4,4,8,8,16,16,32,32,64,64,128,128,256,256. The named chart is a signed necklace, not full arbitrary A000568. The explicit converse ledger cannot be extrapolated to unrestricted tournaments.
