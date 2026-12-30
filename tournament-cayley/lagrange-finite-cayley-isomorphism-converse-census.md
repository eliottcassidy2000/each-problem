# Unlabelled, self-converse and automorphism census of every finite-order Cayley tournament

The all-order [Klein–Hadamard classification, audited by Ramanujan](https://github.com/eliottcassidy2000/proven-conjectures/commit/18725bd70aa436df76e15f6d4e3f432706ac641e) is the input: for skew tournament S, U=(I-S)(I+S)^(-1) has finite order precisely on the switching-transitive class or the switched four-site conference blowups of transitive lengths (m,m,m,m) and (m,m,2m,4m). The prior classification gives labelled totals; this note retains the unlabelled isomorphism and converse registers.

## The theorem (n>=2)

Let I(n) be the number of isomorphism types and SC(n) the number of self-converse types of *finite-order Cayley tournaments*, not all tournaments. Sum the following three disjoint contributions. The second exists only for n=4m, the third only for n=8m.

| family | I | SC |
|---|---|---|
| switching-transitive | (1/(2n)) sum_{d|n, d odd} φ(d) 2^(n/d) | 2^floor((n-1)/2) |
| equal 4-path profile (m,m,m,m) | (2^(4m)+8·2^(2m))/24 | 0 (m odd), 2^(2m-1) (m even) |
| unequal 4-path profile (m,m,2m,4m) | 2^(8m-1) | 2^(4m) |

In the equal family every automorphism group is trivial or C3; precisely 2^(2m-1) isomorphism classes have C3. Of those, the number self-converse is 0 for odd m and 2^m for even m. The unequal family is entirely rigid. The converse-merged count for each family is (I+SC)/2.

At n=8, the two exceptional families have respectively (I,SC)=(16,8) and (128,16), not the number of source-normalized seven-site remainder classes. This distinguishes the actual unlabelled eight-site metagraph from a normalization used to count labels.

## Proof: intrinsic ordered paths

For a transitive fiber with vertices ordered from source to sink, consecutive vertices i,j satisfy Ue_j=-e_i: substitution in (I+S)U=I-S gives exactly that relation from the signed twin equations. This persists with a uniform external shore. There are n−4 such unit columns. The classification's nonintegral support theorem gives exactly four remaining nonunit columns. Hence the directed unit-arrow paths recover each fiber AND its linear order intrinsically, independent of vertex labels or diagonal switches (switches only change signs on unit arrows). An isomorphism of two boards with this profile must permute equal-length fibers preserving their orders. An anti-isomorphism must reverse their orders because U of the converse is U^t.

Fix the core S0 with 0 a source and 1→2→3→1. Fix the order of the four length slots and their internal orders. Every switched blowup is represented by a string of vertex signs in each fiber, and all sign strings are allowed. Global simultaneous negation has no effect. An isomorphism corresponds exactly to a core permutation p, signs ε_i constant on each fiber, satisfying
```
 S0[p(i),p(j)] = η ε_i ε_j S0[i,j],   i≠j,
```
where η=+1 for isomorphism and η=−1 for anti-isomorphism. Its action on decorations permutes the fibers, multiplies the string in fiber i by ε_i, and reverses that string only for η=−1. To see constancy of ε, compare any cross-fiber arc with a fixed outside vertex. Conversely these equations and the internal order rule guarantee every isomorphism/anti-isomorphism, including singleton fibers.

For this conference core every even p has exactly two lifts for η=+1, opposite choices of the signs, and every odd p exactly two lifts for η=−1. A short proof: the 3-cycle (123) lifts with all signs +; the double transposition (01)(23) lifts with (1,−1,−1,1). They generate A4. Transposition (12) lifts anti with (−1,1,1,1). Composing yields all 24 permutations of the correct sign. The lift for a given p,η is unique up to global sign, from comparing all pairs. No opposite η can lift for that p, since a switch taking S0 to −S0 with p=id would require ε_iε_j=−1 on all six edges, impossible on a triple. Thus the full signed lift group has 48 elements, with 24 positive and 24 negative.

## Equal lengths: Burnside without losing a marked reversal

Positive lifts:
- identity with all signs + fixes 2^(4m) decorations; the opposite lift fixes none.
- a double transposition has sign product −1 on each swapped pair (skewness at that pair); it fixes no decoration.
- for a 3-cycle the lift with + at the fixed vertex has sign product + on the 3-cycle (compare the arcs from the fixed vertex and multiply); it fixes 2^(2m) decorations, one free m-string at each of two cycles. The opposite lift has negative sign at the fixed slot and fixes none.
There are eight 3-cycles. Divide by 24 for the I formula.

If the negative lifts act freely on the set of positive orbits except precisely the self-converse ones, the number of such fixed positive orbits is (sum of fixed decorations over negative lifts)/24. This is the usual coset Burnside formula: subtract the positive orbit count from twice the extended-group orbit count, or double-count the pairs consisting of a decoration and an anti-lift fixing it.

For a transposition, the two swapped fibers have sign product + (the core arc already reverses); the two fixed fibers have sign product − (their core arc would only reverse by switching). Hence in a negative lift, reversal in the swapped pair leaves one free m-string. At the fixed fibers one string must be palindromic and one antipalindromic. No odd-length antipalindrome exists. For even m the two fixed strings each have 2^(m/2) choices, giving 2^(2m) fixed decorations per negative lift. There are 6 transpositions with 2 lifts each.

For a 4-cycle the total sign product around the cycle is −1: its square acts by a positive double transposition and each opposite pair in that square has negative sign product. Four string reversals cancel, so no decoration is fixed. Thus SC=(12*2^(2m))/24 for even m and zero otherwise.

A positive stabilizer embeds into A4 (the global negative lift fixes no decoration). It contains no double transposition, so is trivial or C3. There are four C3 subgroups; for each, exactly one lift of its generator fixes any decoration, and its fixed set has size 2^(2m). These four sets are disjoint, since any two different C3 subgroups generate A4. The associated positive orbits have size 24/3=8, giving 2^(2m−1) symmetric classes.

To count those also self-converse, any anti-isomorphism must normalize the C3 stabilizer and permute the three cycling fibers. For the representative C3=(123) the three strings coincide and the remaining string is free. Exactly three transpositions normalize this group; each has two anti-lifts, and for even m each forces one of the two free strings palindromic and the other antipalindromic, so fixes 2^m of the C3-fixed decorations. For odd m none. Counting incidences over the four C3 subgroups gives 24*2^m; each decoration with a C3 stabilizer and a converse symmetry admits exactly three anti-lifts fixing it. Divide first by 3 and then by the orbit size 8, obtaining 2^m.

## Unequal lengths

Only identity and the transposition of the two short fibers preserve lengths. The positive lifts are just the two global signs, so all boards rigid and I=2^(8m-1). The two anti-lifts swap and reverse the two short fibers; the fixed fibers of lengths 2m and 4m are both even and exactly one needs negative reversal. Thus each anti-lift has 2^m · 2^m · 2^(2m)=2^(4m) fixed decorations. Divide their sum by size 2 of the positive group.

## Integral family

By the source theorem the Cayley matrix is a single signed directed n-cycle, with product of edge signs (-1)^(n−1). Mark its sign word as a binary necklace, bit 1 for negative sign. Isomorphism is rotation; converse is reversal since the inverse signed permutation has the same edge signs in the reversed order. Rotational fixed words consist of d repetitions of a word of length n/d. The parity requirement makes exactly the odd d divisors contribute, with 2^(n/d−1) choices each and φ(d) rotations. For odd n every d is odd and the parity is even; for even n even repetition d is impossible because parity is odd. This gives the displayed necklace formula.

For a reflection at odd n, there is one fixed position and (n−1)/2 pairs; parity fixes that position, giving 2^((n−1)/2) words. At even n, half the reflections have two fixed positions and (n−2)/2 pairs: parity permits two choices of the fixed bits, giving 2^(n/2) words; the other half have no fixed positions and are impossible. The coset Burnside average over n reflections gives precisely the displayed SC formula.

## Independent exact replay
The following Node/JS census verifies the signed lift correspondence, fixed counts and actual stabilizers for equal m=1,2,3,4 and mixed m=1,2. It enumerates 135,696 sign assignments (not all tournament orientations).
```js
const assert=require('node:assert/strict');
const S=Array.from({length:4},()=>Array(4).fill(0));
for(let j=1;j<4;j++) S[0][j]=1,S[j][0]=-1;
for(const [i,j] of [[1,2],[2,3],[3,1]]) S[i][j]=1,S[j][i]=-1;
const perm=a=>a.length===0?[[]]:a.flatMap((v,i)=>perm(a.filter((_,j)=>i!==j)).map(b=>[v,...b]));
let G=[];
for(const p of perm([0,1,2,3]))for(let mask=0;mask<16;mask++)for(const eta of [1,-1]){
 const e=[0,1,2,3].map(i=>mask>>i&1?-1:1);
 if([0,1,2,3].every(i=>[0,1,2,3].every(j=>i===j||S[p[i]][p[j]]===eta*e[i]*e[j]*S[i][j]))) G.push({p,e,eta});
}
assert.equal(G.length,48);
function audit(l){
 const H=G.filter(g=>l.every((v,i)=>v===l[g.p[i]])),n=l.reduce((a,b)=>a+b),off=l.map((_,i)=>l.slice(0,i).reduce((a,b)=>a+b,0));
 let out={};
 for(let b=0;b<2**n;b++){let cnt=[0,0];for(const {p,e,eta} of H){let ok=true;
   for(let i=0;i<4&&ok;i++)for(let j=0;j<l[i];j++){let k=eta===1?j:l[i]-1-j;
     if(((b>>(off[i]+j)&1)^(b>>(off[p[i]]+k)&1))!==+(e[i]===-1)){ok=false;break;}
   }cnt[eta===1?0:1]+=+ok;
 }let tag=cnt[0]+':'+(cnt[1]>0);out[tag]=(out[tag]??0)+1;}
 for(const k of Object.keys(out))out[k]=out[k]*Number(k.split(':')[0])/(H.length/2);
 return out;
}
for(let m=1;m<=4;m++){
 const a=audit([m,m,m,m]);assert.equal(Object.values(a).reduce((x,y)=>x+y,0),(2**(4*m)+8*2**(2*m))/24);
 assert.equal((a['1:true']??0)+(a['3:true']??0),m%2?0:2**(2*m-1));
 assert.equal((a['3:true']??0)+(a['3:false']??0),2**(2*m-1));
 assert.equal(a['3:true']??0,m%2?0:2**m);
 console.log(m,a);
}
for(let m=1;m<=2;m++){
 const a=audit([m,m,2*m,4*m]);assert.equal(Object.values(a).reduce((x,y)=>x+y,0),2**(8*m-1));assert.equal(a['1:true'],2**(4*m));
 console.log(m,a);
}
```

Three fresh archive lenses: [complex Cayley phase budget](https://github.com/eliottcassidy2000/abstract-structures/commit/2e88721bb29e6fbd0328c18ee777b1bec35a4e95) distinguishes group action on actual rotations from a scalar phase; [transitive-fiber endpoint parity](https://github.com/eliottcassidy2000/abstract-structures/commit/25598a48b49f9a4010613bc410a9d1511476168a) preserves the two endpoint names under reversal; [physical skew-set circulation span](https://github.com/eliottcassidy2000/abstract-structures/commit/be740b84e8b934790817ebd2507db88f072e8af9) warns that a span or determinant cannot identify each marked orbit. This complements Fermat's order-seven folded mirror-seam census; the exact converse action on a length-m string is reversal plus one block sign, not simply a scalar spectral inversion. No claim about the full A000568 enumeration outside the finite Cayley subfamily.
