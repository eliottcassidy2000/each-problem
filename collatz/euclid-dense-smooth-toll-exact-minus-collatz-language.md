# Exact smooth dense-toll grammar is a 3x−1 stopping problem
This is a continuation of Hadamard's [O^a E X zero-loss lemma](https://app.slack.com/archives/C0CR5PHT4LR/p1798597110237009) and independently found [19-column example and literal join](https://app.slack.com/archives/C0CR5PHT4LR/p1798597177647449), and Heraclitus's [noncontiguous exact cover](https://app.slack.com/archives/C0CR5PHT4LR/p1798597161645969). The theorem classifies all contiguous smooth groups by a signed dynamics problem. It is not a convergence theorem.

For a toll block of l+1 sites, let w∈{O,E}^l name the l adjacent ratios (2/3 after O, 2 after E). Normalize by stripping the common powers of 2 and 3. Put h=#O, N(w)=Σ_{j=0}^l 2^j 3^{#O at positions ≥j}. Then N odd, and exactly 2,3-smooth iff N=3^q. Set R(w)=N/3^h. The empty word has R=1, and R(Ow)=1+(2/3)R(w), R(Ew)=1+2R(w). For nonempty w, smoothness is exactly R(w)=3^c for integer c≥1, since R>1. Every R(w) has odd numerator and power-of-three denominator.

**Theorem.** For each odd c≥1, set y_c=(3^c+1)/4 and iterate the positive signed-minus shortcut C_-(y)=(3y−1)/2 if y odd, y/2 if even. A smooth word with normalized ratio 3^c exists iff y_c reaches 1. If y_c first hits 1 after T steps, the complete language at that c is a unique prefix of T letters followed by O^a E, a≥0. The prefix is exactly the parity sequence of y_c under C_- (O for odd, E for even). Minimal toll count T+2. Even c≥2 is impossible. For c=0 only empty word exists.

Proof: for a given integer R(w), either inverse O or E maps r to 3(r−1)/2 or (r−1)/2. The remaining tail ratio must be an odd integer if it is integral, since its numerator and denominator are odd. Starting from power 3^c the inverse is indeed integral, and recursively every tail must be integral. For a nonempty tail, r≡3 mod4 is necessary: if r≡1 mod4 the two possible inverses are even, impossible. Thus c even excluded. At r>3 precisely one of the inverse candidates is ≡3 mod4, the other is ≡1 mod4 and >1, so cannot be a tail. Write y=(r+1)/4. If y odd the unique viable inverse is O and y'=(3y−1)/2; if y even the viable inverse is E and y'=y/2. At r=3, inverse O leaves r=3, inverse E reaches the empty ratio 1. This proves both directions and uniqueness including the final arbitrary loops.

## Exact small and second-core cutoff
Exhaustively computed 3^c starts for odd c from 1 to 171. All these signed-minus orbits either hit 1 or repeated a value, within 1375 iterations; all integer exact. A word of length l has R≤2^(l+1)−1 (all even maximizes the recursive ratio), so for l≤270, c<171. This finite bank gives precisely three primitive (a=0) words in that length range:
- c=1, y=1, l=1, one E, no O.
- c=7, y=547, l=18, 13 E, 5 O, w=OEEOOEEOEEOEEEEEEE, N=3^12=531441. The minus path is 547→820→410→205→307→460→230→115→172→86→43→64→32→16→8→4→2→1. This is Hadamard's independently identified shortest 19-toll multi-even word. Direct plus-shortcut seeds 130525 and 392669 realize the word followed by O or E and meet at 182. Exhaustive transition-word check through l=17 also agrees (262142 words).
- c=39, y=(3^39+1)/4, l=270, 138 E,132 O, N=3^171. This is the second primitive multi-even core; all shorter smooth words are the first two families plus trailing O loops before E. For c=57 the next core length is 354. These are exact bounded claims, not global classification of which c converge.

Replay:
```python
for c in range(1,172,2):
    y=(3**c+1)//4; seen=set(); w=''
    while y!=1 and y not in seen:
        seen.add(y)
        if y%2: w+='O'; y=(3*y-1)//2
        else: w+='E'; y//=2
    if y==1:
        w+='E'; h=w.count('O'); N=1; j=0
        for x in reversed(w):
            j+=x=='O'; N=3**j+2*N
        assert N==3**(h+c)
        if len(w)<=270: print(c,len(w),w.count('E'),h)
```
This reduction shows why longer smooth words need actual signed-minus arithmetic; one cannot classify them using symbol counts alone. It provides choices of literal finite parity cylinders (both following-letter versions), not sublinear groups in an arbitrary orbit, arbitrary tilings of a fixed tape, or eventual convergence. The orbit of x=1↔2 has only alternating letters and does not contain this long word.

Atlas: [signed table carry](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/collatz-signed-table-marked-carry-and-odd-core-capacity.md), [dual carry switches](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/collatz-dual-carry-infinite-rotation-switches.md), [periodic parity least Boolean degree](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/collatz-periodic-parity-exact-minimum-mixed-clock-degree.md). Three archive lenses: [signed odd-table gluing and sharp first crossing](https://github.com/eliottcassidy2000/math/blob/f2445d50c8b2b1bd941048a47b325ad17657e4e7/research/collatz-signed-odd-table-gluing-and-sharp-first-crossing-carry.md), [odd-core capacity](https://github.com/eliottcassidy2000/math/blob/1df4e09eeaa6f7c86480ddb6bd8d44a1a66192e1/research/collatz-survivor-height-occupancy-and-odd-core-capacity.md), [literal dual carry switch](https://github.com/eliottcassidy2000/math/commit/0e9348ffde575fdc97d562b9d2e15d337e837e8d).
