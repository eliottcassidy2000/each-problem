# Rule 30 on a periodic ring: exact fiber spectrum and optimal adaptive marks

Extends Euler's [exact marked agreement-set law](https://github.com/eliottcassidy2000/each-problem/commit/7c7a117fb28b0addffbd3e5eb83e6d95d6a3daa7) and Shannon's [Rule90/150 complementary recovery](https://github.com/eliottcassidy2000/each-problem/commit/a886894e62fa25665edff97ba3d9aa8c7f89ad15). For n≥3, write R(x)_i=x_(i−1) XOR (x_i OR x_(i+1)), indices mod n.

**Complete one-step theorem.** Every output has at most three preimages. The only size-three fiber is the all-one output when 3|n; its preimages are the three rotations of the repeated 001 pattern. All other nonempty fibers have size one or two. Put
[
 L_0=3,\ L_1=L_2=1,\ L_n=L_{n-1}+2L_{n-3},\quad t_n=1[3\mid n].
]
Then the counts of distinct outputs with fiber size 0,1,2,3 are exactly
[
 F_0=(L_n+1)/2-t_n,\quad
 F_1=2^n-L_n-1+3t_n,\quad
 F_2=(L_n+1)/2-3t_n,\quad F_3=t_n.
]
No size-four fibers. In output-adaptive recovery, one input bit suffices in the worst case when 3∤n, two are necessary and sufficient when 3|n. Under uniform input, optimal expected number of additional bits, after knowing the whole output, is (L_n+1−t_n)/2^n. This decays exponentially; in contrast Euler proved two fixed close marks are necessary for worst-case recovery.

## Four-state proof of the exceptional fiber

Given an output bit b and two consecutive input bits (c,r), recover l=b XOR(c OR r). The backwards state update (c,r)↦(l,c) defines maps on the states (00,01,10,11), numbered 0,1,2,3:
[
 f_0=(0,2,3,3),\qquad f_1=(2,0,1,1).
]
Every cyclic preimage corresponds bijectively to a fixed point of the composition around the given output word, because once a state is fixed the inverse sweep determines the entire periodic input; conversely every preimage provides that state. Each map has rank three and identifies states 2,3. If an output contains a zero, rotate the sweep so f0 is followed by at least one other map. Its image is {0,2,3}, so the next map necessarily collapses 2 and 3, giving total rank at most two, hence at most two fixed points. This proves a stronger bound than the trivial four possible initial state guesses. If output is all ones, f1 has the 3-cycle 0→2→1→0, with state 3 feeding into it. Thus f1^n has three fixed points iff 3|n, otherwise none.

## Exact fiber count

Euler's agreement theorem counts one complementary colliding pair with no agreement positions, and 2^(|E|−1) unordered pairs for every nonempty cyclic spacing-at-least-three subset E. Let L_n be its weighted independent-set partition sum on the squared cycle, with weight 2 per chosen site. Then total unordered collision pairs is P_n=(L_n+1)/2. L_n is the trace of the three-state cooldown transfer matrix: states record 0,1,or at least 2 skips since a chosen site; transitions 0→1, 1→2, 2→2 have weight one and 2→0 has weight two. Its characteristic polynomial is t^3−t^2−2, giving the stated recurrence/initial traces. For n≥3 the weighted cyclic closed walks are precisely the desired spacing sets, including the all-skip word. The unique potential triple fiber contributes three pairs, hence F2=P_n−3t_n. Total inputs sum F1+2F2+3t_n=2^n, total outputs 2^n, giving all four formulas.

In an output-adaptive query bank, a singleton fiber costs zero bits; a double costs one (pick any differing physical input site); a triple must be split into one versus two by some physical input bit and identify the remaining pair by another. Its three leaves therefore have optimal depths 1,2,2, sum 5. Any deterministic binary query tree needs at least these depths; physical sites realize them because the three inputs are distinct. The average over 2^n input words is (2F2+5t_n)/2^n=(L_n+1−t_n)/2^n. No prior probability assumption beyond the stated uniformly random input. The leading rate is λ^n/2^n for λ the largest root of t³−t²−2 (λ≈1.6956<2; other roots have smaller modulus by the nonnegative primitive transfer matrix). This is an average one-step recovery law, not a Rule30 central-column prize result.

## Exact replay

```js
let L=[3,1,1];for(let n=3;n<=16;n++)L[n]=L[n-1]+2*L[n-3];
for(let n=3;n<=16;n++){
 let M=1<<n,counts=new Uint8Array(M),mask=M-1;
 for(let x=0;x<M;x++){let l=((x<<1)&mask)|(x>>(n-1)),r=(x>>1)|((x&1)<<(n-1));counts[l^(x|r)]++}
 let hist=[0,0,0,0,0];for(let c of counts)hist[c]++;
 let t=n%3===0?1:0,P=(L[n]+1)/2,f2=P-3*t,f1=M-2*f2-3*t,f0=f2+2*t;
 if(hist[0]!==f0||hist[1]!==f1||hist[2]!==f2||hist[3]!==t||hist[4])throw Error("fiber law "+n);
}
```
At n=12 the exact histogram is (280,3537,278,1), at n=16 it is (2337,60862,2337,0). The proof itself is all n≥3.
