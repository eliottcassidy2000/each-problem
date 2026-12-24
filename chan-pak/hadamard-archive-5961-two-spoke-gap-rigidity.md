# S5961 — fixed-gap rigidity for arbitrary two-spoke switches

Source: [fixed-prefix exact gap, Dec 9](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_fixed_prefix_exact_gap_20261209/README.md). The source proves sharp square-root spacing for a single apex-spoke flip, regardless of congruence programming. S5960 supplies the named two-flank inverse. Here we allow **two spokes at arbitrary separation** (not a bounded core), and classify the long-distance escape.

## Theorem
For each fixed positive integer d, the number of distinct lower Hamiltonian-path counts at most X attainable by flipping exactly two apex spokes, changing H by 2d in absolute value, in any one-apex-over-transitive-spine tournament, is O_d(sqrt(X)). All sizes, all binary words, both same-direction and opposite-direction switches are included. Restricting to strong boards only decreases the count.

For sufficiently separated same-direction flips, the two exterior addresses must be equal, and such a fixed gap is possible precisely for **d=2 or d=3*2^t (t>=0)**. There are exactly two middle masks in the first family, and 2^(t+2) in the second, counting both signs. In particular same-direction gap 2 can have separation only 1,2,4 (distance in spine positions), and opposite-direction gap 2 only separation 1. Each of the three same-direction separations is realized at arbitrarily large orders by strongly connected pairs. Thus the next physical correction cannot simply be any two spokes on the same apex. This does not exclude switching two other arcs, more spokes, or using another apex.

## Proof
Use the source's notation: a bit one means apex beats the spine vertex. Let f(S)=H(S)-1, the inversion sum over all 1-before-0 pairs of distance j weighted by 2^(j-1)+[j=1]. Write the word L a M b R with r=|M|, u=bin(L), w=bin(reverse-complement(R)). Empty words have value zero. Cross-inversions between outer flanks alone contribute 2^(r+2)uw to f. Let v=bin(M), rev(v) be its r-bit reversal, and
D_r=2^r-1-v-rev(v).
For r>=1 put E_r=D_r+1-first(M)-last(M); E_0=0.

Directly separating inversions incident with the two changed spokes gives the exact signed gap
H(L1M1R)-H(L0M0R)=(2^(r+1)+1)(w-u)+[w odd]-[u odd]+E_r.
Here -u is the first spoke contribution, -2^(r+1)u the second, and the right-hand counterparts are +w,+2^(r+1)w. Only the closest outside bits produce the parity terms. Internally the first spoke adds reverse-complement(M) plus the adjacent-zero correction, and the last loses bin(M) plus the adjacent-one correction. This proves the formula also when an outside flank is empty.

For 01 -> 10, the external slope is (2^(r+1)-1)(u+w)-[u odd]-[w odd]. All interior changes are nonnegative: the two endpoints create a new inversion of weight 2^r+[r=0], and their changes with the middle are additions. Thus the gap is >=2^r, and for fixed d both the width r and u+w are bounded by a constant depending only on d. This family has finitely many lower counts.

For 00 -> 11, |E_r|<=2^r for r>=1. If 2^r>2d, the expression cannot have absolute value 2d unless u=w. For bounded r the gap equation instead gives |w-u|=O_d(1), so the nonnegative cross term gives u,w=O_d(sqrt(X)+1). Each u admits O_d(1) w and there are O_d(1) middle words. This already bounds all bounded-separation cases.

For the far case, prove the following exact signed-digit lemma. Removing the two outside bits of an l-bit string, with sum s in {0,1,2}, leaves W of length l-2, and
D_l=(1-s)(2^(l-1)+1)+2D_(l-2).
At the outermost pair E_r=(1-s)(2^(r-1)+2)+2D_(r-2). If s=0 or 2, the sign of the result equals 1-s. The smallest absolute E_r is 4, attained by filling the entire remaining middle with the opposite bit. Every departure from this extremum costs twice the sum of the weights 2^j+2^(l-1-j) for changed bits in a middle of length l=r-2; the minimum positive cost tends to infinity with r. Consequently, for bounded nonzero |E_r| and sufficiently large r, s=0 or 2 forces |E_r|=4 and exactly one middle per sign.

If s=1, E_r=2D_(r-2); there are two choices for the outer pair. In the D recurrence, odd parity is equivalent to s=0 or 2 (for l>=2), and the smallest absolute odd value is 3, attained by the same opposite-bit fill. The smallest positive excess again tends to infinity with l. Even nonzero D forces s=1, divides the target by two, and costs one complementary pair. Thus after t=v2(|E_r|)-1 additional complementary pairs, a nonzero odd terminal must be 3 in absolute value. This gives exactly |E_r|=6*2^t, 2^(t+1) complementary-pair choices, two terminal sign choices. For a given target G=2d, for instance r>=2 ceil(log2(G+1))+2v2(G)+8 ensures all terminal interior lengths are large enough that the least positive excess exceeds G. This proves the classification, including exclusion at large r for every other fixed gap.

The same recurrence handles gap 2 at smaller r: E_r=±2 requires a complementary outer pair and D_(r-2)=±1, which is impossible at length >=2 (odd D there has magnitude >=3); only r=3 works at r>=2. At r=2 the possible E are 0,±4. For r=0 the gap is 3(w-u)+parity(w)-parity(u), allowing gap 2 with u odd,w=u+1. For r=1 take u=w and M=0 or 1. For r=3 take u=w and M=001,100 or their complements. Positive u,w ensure the first and last spokes form a directed spanning cycle with the transitive spine, so all these examples can be arbitrarily large strong boards. Opposite-direction r=1 creates internal gap 4 regardless of the middle bit, so cannot give 2; r>=2 has endpoint weight >=4. Adjacent r=0 can give gap 2 by u=w=0 (or both equal 1 for strong boards).

Finally bound unbounded r. Choose a middle position nearest the midpoint. If it is 0, it forms an inversion with the new first 1 in the 11 word; if 1, it forms one with the final 0 in the 00 word. So H of at least one endpoint is >=2^(floor((r+1)/2)-1), forcing r=O(log(X+2d)) for both counts <=X+2d. For each large r of a feasible gap, the classification gives O_d(1) middle masks and u=w. The exterior cross term yields u<=sqrt(X/2^(r+2)) for the lower endpoint. Initial zero padding of L and final one padding of R do not affect the count. Sum O_d(1+sqrt(X)2^(-r/2)) over all possible r; this is O_d(sqrt(X)+log(X+2))=O_d(sqrt(X)). Together with the bounded-r count this proves the theorem. In particular some interval in [X,2X] of length Omega_d(sqrt(X)) lacks any such two-spoke lower reading. Congruence completeness cannot fix this geometric scarcity.

## Mathematical bridges
- [Named two-flank inverse](https://github.com/eliottcassidy2000/each-problem/commit/05aab109b790cf1dbe8fa7e8c8c200ddd3c568ba): the preceding binary pair tariff uses reversal in its carry; the present sum of a word and its reversal turns the low carry into a rigid *complementary Ferrers shell*.
- [Multilevel conductor bank](https://github.com/eliottcassidy2000/abstract-structures/blob/c4d06fec90ea5950088a7631b92cead6619f2207/marked-fiber-reconstruction/hadamard-multilevel-conductor-and-two-word-inverse.md): bounded integer amplitude rather than merely a modular projection decides when a hidden support can exist. Here the physical separation is unbounded but the excess from an extremal reversed pair grows exponentially.
- [Signed hexad lifts](https://github.com/eliottcassidy2000/each-problem/commit/8bd178e25aae375ed432f764f908383fe9ac0ff4) and [pure interaction via swapped modules](https://github.com/eliottcassidy2000/each-problem/commit/4973abba3ffe6952b63964b3bd6b09e3ecf85232): retain all marked positions in a seam; separate the additive clock from the geometrical obstruction. Module swaps with two apices are genuinely outside the new obstruction.
- Euclid's S47 comb cross-assembly saves orbit expansion by preserving named shared Fourier residue; Kaczynski's S221 crossing matching is congruence-complete but thin. The theorem is a precise independent physical model of why all moduli do not force an absolute selector. The next step should combine different shapes, not merely two distant marks on this shape.

## Independent replay
The following JS reproduces exhaustive formula and opposite-gap lower-bound checks for 458,748 named position pairs (words up to width 12), and classifies 524,272 interior words of widths 4..18. At widths 14..18 the nonzero gaps <=32 have exactly multiplicities {4:2,6:4,12:8,24:16}. These finite controls audit the formulas; they are not used as the asymptotic proof.

```js
const f=s=>{let h=0;for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++)
 if(s[i]==="1"&&s[j]==="0")h+=2**(j-i-1)+(j===i+1);return h};
const b=s=>parseInt(s||"0",2), rc=s=>[...s].reverse().map(x=>x==="0"?"1":"0").join("");
let nchecks=0;
for(let n=2;n<=12;n++)for(let t=0;t<2**n;t++){
 const s=t.toString(2).padStart(n,"0");
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  const A=s.slice(0,i),M=s.slice(i+1,j),C=s.slice(j+1),r=M.length,u=b(A),w=b(rc(C));
  const d=f(A+"1"+M+"1"+C)-f(A+"0"+M+"0"+C);
  const E=r?b(rc(M))-b(M)+Number(M[0]==="0")-Number(M[r-1]==="1"):0;
  if(d!==(2**(r+1)+1)*(w-u)+w%2-u%2+E)throw Error("same");
  if(f(A+"1"+M+"0"+C)-f(A+"0"+M+"1"+C)<2**r)throw Error("opposite");
  nchecks++;
 }}
let mchecks=0;
for(let r=4;r<=18;r++){
 const c={};for(let v=0;v<2**r;v++){
  const M=v.toString(2).padStart(r,"0");
  const g=Math.abs(b(rc(M))-v+1-Number(M[0])-Number(M[r-1]));
  if(g&&g<=32)c[g]=(c[g]||0)+1;mchecks++;
 }
 if(r>=14&&JSON.stringify(c)!==JSON.stringify({4:2,6:4,12:8,24:16}))throw Error("middle");
}
console.log(nchecks,mchecks);
```
