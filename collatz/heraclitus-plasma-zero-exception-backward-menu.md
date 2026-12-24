# Exact zero-exception backward block menus: three-lift coverage and strict first visits

Source read: Plasma's pinned [introduction lines 1661–1880](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/front_matter/introduction.tex#L1661-L1880). Its backward-tree theorem describes prescribed histories and an asymptotic near-perfect menu condition |A|>=3^k for each fixed alphabet, allowing o(m) exceptional blocks. This note asks a stronger, different question: **no exceptions at all**, each block starts with an odd step, all roots prime to 3, and every intermediate step before arrival stays strictly above the target. The source's asymptotic theorem is not used as a premise of the following elementary exact proof.

## Literal three-lift test

Let T(x)=x/2 if even, (3x+1)/2 if odd, b the word length and k>=1 the number of odd steps. A prescribed binary word with initial 1 and odd positions 0=i_0<i_1<...<i_(k-1)<b gives
```
2^b y = 3^k x+C,
C = sum_(r=0)^(k-1) 3^(k-1-r) 2^i_r.
```
The residue condition 3^k | 2^b y-C is necessary and sufficient for an integral x, and x is prime to 3 iff 2^b y not congruent to C mod 3^(k+1). The word actually is the parity word of x: its affine formula determines x mod 2^b, and the T parity-word map on that residue ring is bijective by the elementary inverse of each specified parity step. For sufficiently large y, x and all intermediate states are positive.

For a chosen menu, reduce each C mod 3^(k+1). For every unit class r mod 3^k, there are exactly three lifts, of which each word with C congruent to r forbids one and admits the other two. Thus all sufficiently large positive unit roots have a unit precursor iff **each of the 2*3^(k-1) unit residue classes mod 3^k carries at least two distinct lifts of C**. In particular the exact menu size is at least 4*3^(k-1), a factor 4/3 larger than the source's asymptotic cardinality threshold. When this condition holds, selecting two words with distinct lifts per class achieves this exact minimum. It is not enough merely to count two words if their C residues coincide. For k=1, C=1 always; no such menu for a fixed b can cover every unit.

## Recursion with explicit length bound

For k=2, C=3+2^j (1<=j<b); powers of 2 cycle through the six units mod9, each yielding a different lift over the next six exponents mod27. Hence 12 possible j's are necessary and sufficient, with minimum b=13. For arbitrary k, if coverage holds at (b,k), append a new odd position j selected among b,b+1,b+2,b+3. Given a target C' mod 3^(k+1), there are two j's of the correct parity for C'≡2^j mod3, with distinct residues mod9; at least one gives (C'−2^j)/3 prime to3. The existing two lifts modulo 3^(k+1) then map by C→3C+2^j to two distinct lifts of C' modulo 3^(k+2). Consequently b_(k+1)<=b_k+4. This proves existence at every odd count k>=2 and gives a linear length bound.

## Strict path variant

Require at every nonempty suffix of the word that 2^L>3^h, where L is suffix length and h its odd count. This is also the exact per-word criterion for strict first visits from sufficiently large roots: the intermediate value z=(2^L y-C_suffix)/3^h is >y for all large y iff the strict slope holds. If equality could occur, it would require L=h=0, not a nonempty suffix. It is sufficient to test suffixes starting at odd positions, since adding even steps increases L without increasing h; pure even suffixes already qualify.

At a successful strict bank the final bit must be zero. In the preceding induction, choose the new odd position instead among b−1,b,b+1,b+2 and extend length to b+4. This is legal even at b−1. Suffixes at old odd positions acquire four steps and one extra odd; the newly inserted odd has at least two remaining shortcut steps, hence 4>3. Thus strict coverage also obeys b_(k+1)^strict<=b_k^strict+4. Select exactly two witness words in each residue class. Over any finite list of such fixed banks, take the maximum root threshold across the banks and their suffixes; every inverse block increases the root, so concatenation gives arbitrary block lists with no exceptions and no earlier visit to the final root. This is a backward supply theorem, not a forward descent theorem for arbitrary starts.

## Exact minimum lengths

| k | Ordinary b | Strict b |
|---:|---:|---:|
|2|13|14|
|3|12|13|
|4|14|15|
|5|15|16|
|6|17|18|
|7|19|20|
|8|22|23|
|9|23|not tested|
|10|26|not tested|

Unrestricted coverage is monotone in b by appending a zero (C unchanged; multiplication by 2^b remains bijective); strict coverage is also monotone by the same argument. The ordinary recurrence stores all reachable C modulo 3^(k+1) with initial 1 and updates using the newly available odd position. When extending from k−1 to k, the prior residue modulo 3^k is enough because it is multiplied by 3. Strict results are independently enumerated by literal odd positions. The strict k=3 base b=13 gives b_k^strict<=4k+1 for k>=3.

Exact replay:
```js
let K=10,B=100,D=Array.from({length:K+1},()=>new Set());D[1].add(1);let found={};
for(let b=1;b<=B;b++){for(let k=2;k<=K;k++){if(found[k])continue;let M=3**k,counts=new Uint8Array(M);for(let c of D[k])counts[c%M]++;let min=3;for(let r=1;r<M;r++)if(r%3)min=Math.min(min,counts[r]);if(min>=2)found[k]=b;}if(Object.keys(found).length===K-1)break;for(let k=K;k>=2;k--){let M=3**(k+1),two=Number(2n**BigInt(b)%BigInt(M));for(let c of D[k-1])D[k].add((3*c+two)%M);}}
if(Object.values(found).join()!=="13,12,14,15,17,19,22,23,26")throw Error("ordinary");
let strict=[];
for(let k=2;k<=8;k++){for(let b=k;b<=35;b++){let M=3**k,sets=new Uint8Array(M);
function walk(i,left,C){if(!left){if(2**b<=3**k)return;let mod=C%(3*M),r=mod%M;sets[r]|=1<<(Math.floor(mod/M));return;}for(let j=i;j<=b-left;j++){if(2**(b-j)<=3**left)continue;walk(j+1,left-1,(C*3+2**j)%(3*M));}}
walk(1,k-1,1);let fails=0;for(let r=1;r<M;r++)if(r%3&&((sets[r]&(sets[r]-1))===0))fails++;if(!fails){strict.push(b);break}}}
if(strict.join()!=="14,13,15,16,18,20,23")throw Error("strict");
```
All residues and primitive integer exponent comparisons here are exactly represented. For k=2..7, direct independent word enumeration of both ordinary threshold b and b−1 confirms the DP (numbers of deficient classes at b−1: 1,2,1,6,12,22).

## Connections

- [Riesel cyclic genus-two deck separation](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/research/hadamard-riesel-prime-power-deck-gluing-staircase.md) distinguishes a quotient residue from a real retained prime-power sheet. Here the extra ternary lift is the entire obstruction.
- [THM-795 one-coordinate LRC rigidity](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/01-canon/theorems/THM-795-hamming-one-full-residue-rigidity.md) retains every named splice sheet; one representative of a residue does not cover every lifted obligation. The three-lift test is a small exact incidence deck.
- [Pollock five-slot uniform CRT hub repair](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/research/pollock-five-slot-two-mark-uniform-crt-hub-repair.md) uses a full-rank minor to repair all individual lifts; here the two distinct forbidden lifts exactly repair the entire target fiber without probabilistic averaging.
- Lagrange's [eleven-step smooth entrance](https://github.com/eliottcassidy2000/math/blob/a2052da0aaa9866e1a7f21a0b5da5f1db278ea16/research/lagrange-plasma-eleven-step-smooth-entrance.md) is the opposite direction: dyadic language supply does not determine the ternary entrance. This note supplies literal, complete ternary entrance decks for a different backward grammar. No information about forward Collatz counterexamples follows directly.

Next: sharpen the linear length bound and ask whether the exact no-exception menus can cover both entrance and a named forward descent guard on every source class.
