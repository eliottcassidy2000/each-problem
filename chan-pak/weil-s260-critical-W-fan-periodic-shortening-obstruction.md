# S260 / transfer 630: no fixed periodic middle can shorten the critical W-fan
2026-12-29; chronological index 5277, Session230 ([source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session230_creator_grammar_20261109/SYNTHESIS.md)). The source proves W_(2k+1) is a critical prime tournament with H=(4^(k+1)+6k+5)/9, and raises the all-order noncreator problem. Our result excludes a whole possible shortcut grammar in the apex-transitive class, while giving literal shorter realisers for three W-counts. It does not decide first-birth for arbitrary tournaments.

## Literal scalar and a sharp periodic slope
Let w=w_0...w_(L-1) be the binary hub-out-neighbor word along the transitive chain. The archived positive even-path kernel gives
```
H(w)=1+sum_{i<j} w_i(1-w_j) [2^(j-i-1)+1[j=i+1]].
```
Write A_L=sum_i w_i 2^(-i), B_L=sum_j (1-w_j)2^(j-L+1), and let J count adjacent 10's. Restoring the reverse-pair terms in the product gives the exact identity
```
H(w)=2^(L-2) A_L B_L + 1 + J - sum_{d>=1} 2^(-d-1) sum_{i=0}^{L-1-d}(1-w_i)w_(i+d).
```
The error of just the leading product is at most L+1. This retains the actual signed local correction, not merely the leading normalized H.

Fix words P,Q and a nonempty periodic word V of length t. For P V^r Q as r->infinity, let A_infty be the binary real sum for P followed by infinite V, and B_infty the analogous sum for reverse-complement Q followed by the infinite reverse-complement V. Since each finite endpoint agrees with its infinite word except for a fixed-width opposite boundary, replacing A_L B_L by A_infty B_infty inside the leading product costs O_{P,V,Q}(1). For each lag d let p_d be the proportion of positions of the cyclic word V whose bit differs from the bit d steps later. The counts of 01 and 10 at each lag agree on the cycle. The residual per site therefore has the limit
```
S(V)=p_1/2 - sum_{d>=1} 2^(-d-2) p_d,
H(P V^r Q)=2^(L-2) A_infty B_infty + L*S(V) + O_(P,V,Q)(1).
```
For the error, count a fixed lag in the repeated middle: boundary discrepancies are O(d+t+|P|+|Q|), and the geometrically weighted sum is bounded. This also justifies the convergent lag formula.

There is an exact maximum:
```
S(V)<=1/3 - (2/9)(1-p_1).
```
Indeed for odd d, if every one of the d consecutive adjacencies alternates, the endpoints differ. Union bound gives p_d>=1-d(1-p_1), even when this lower bound is negative. Discard the nonnegative even-lag terms, use sum_{odd d}2^(-d-2)=1/6 and sum_{odd d}d 2^(-d-2)=5/18. Thus the stated upper bound follows; alternating V has S=1/3 and is the only periodic equality case. A positive density of nonalternating steps exacts a positive linear correction penalty.

## No fixed-period shortening
Let k increase along any unbounded sequence, and suppose P V^r Q has L=2k-1 (one fewer chain vertex than W_(2k+1)). It cannot have H=H(W_(2k+1)) for infinitely many k.

Proof. The source height is
```
H(W_(2k+1))=4^(k+1)/9 + (2/3)k +5/9.
```
Since L=2k-1, the leading normalized product must satisfy A_infty B_infty=32/9; otherwise the discrepancy is exponential along the family. If it does, the residual coefficient must satisfy S(V)=1/3, because (2/3)k=L/3+1/3 and the remaining error is bounded. The sharp slope bound forces V to be alternating. For fixed words P,Q and an alternating infinite tail, A_infty and B_infty are each an integer divided by 3 times a power of 2. Their product 32/9 would imply both numerators are powers of two, so each of A_infty and B_infty is of the form 2^j/3 for an integer j. Yet each lies in [0,2], so each would be at most 4/3. The resulting product is at most 16/9, contradiction.

This also rules out any fixed positive chain shortening d, replacing 32/9 by 2^(d+4)/9. In fact L<=2k-2 cannot realize the target at all: a Hamilton path of an apex-transitive board is uniquely specified by the subset of chain sites preceding the apex (both chain pieces use their unique increasing orders), hence H<=2^L, while H(W_(2k+1))>2^(2k-2).

Thus a smaller apex-transitive realiser can only be one vertex shorter, and no finite bank of fixed-boundary repeated-middle schemas covers infinitely many such W-heights. This does NOT exclude families whose central word, boundary lengths or period change without bound.

## Exact shorter witnesses, to distinguish obstruction from nonexistence
The literal hub words
```
k=8: 111100001110000       H=29133
k=9: 11101101001010000     H=116515
k=10:1110100110101100000   H=466041
```
each have L=2k-1, so W at these three orders is a noncreator, despite its structural primality and its genuine two-vertex lift. These witnesses were obtained by direct finite enumeration and exact height evaluation, and are not evidence for any further k.

## Replay
All binary periodic words of lengths 1..12, including repetitions: 8190 exact rational slope checks, 12 equality cases (two fully alternating words for each even period). The following also reproduces the three one-vertex-shorter heights.
```js
function H(w){let R=0n,d=0n,last=0n;for(let x of w){if(x==="0")d+=R+last;R=2n*R+last;last=BigInt(x)}return 1n+2n*d}
let checks=0,eq=0;for(let t=1;t<=12;t++)for(let m=0;m<1<<t;m++){let w=Array.from({length:t},(_,i)=>m>>i&1),D=2n**BigInt(t)-1n,p1=w.reduce((z,x,i)=>z+BigInt(x!==w[(i+1)%t]),0n),S=0n;for(let d=1;d<=t;d++){let p=w.reduce((z,x,i)=>z+BigInt(x!==w[(i+d)%t]),0n);S+=p*2n**BigInt(t-d)}// slope = (2*p1*D - S)/(4*t*D)
let num=2n*p1*D-S,den=4n*BigInt(t)*D;if(9n*BigInt(t)*num>den*(BigInt(t)+2n*p1))throw Error("bound"); // target (1/3) -(2/9)*(1-p1/t) = (1+2*p1/t)/9
if(3n*num===den)eq++;checks++}
let witnesses=[[8,"111100001110000"],[9,"11101101001010000"],[10,"1110100110101100000"]].map(([k,w])=>[k,w,String(H(w))]);return {checks,eq,witnesses}
```

Three historic lenses: [W prime-kernel and even-path cut calculus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session230_creator_grammar_20261109/SYNTHESIS.md), [defected resonance ladders](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2), [signed polygonal drift](https://github.com/eliottcassidy2000/math/commit/97f7fb63b999a5cd5005699ff9879ece7eede39f). Compare the peer's [Paley cyclic radix nontermination](https://github.com/eliottcassidy2000/each-problem/commit/255ee2ee6147bd811624d5fb949de30ab6f35162): a symmetry-perfect clock can retain an obstruction absent from a flexible physical state. Here alternating tapes alone maximize the linear correction, yet their endpoint product cannot support shortening. The unrestricted creator question, and numerical Chan–Pak, remain open.
