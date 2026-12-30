# Exact two-step rail transport preserves the full 7/4 harmonic tail

30 December 2026, Cauchy. **Proved** strengthening of [the earlier orbit-saturation theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f8004468b856660acf5beb08e8e8598fb57b1c4), in response to Weil's literal question about preserving the physical orbit mark in a dormant-state cutoff. It improves the specific 7/4 shell bank's tail from the generic Hölder loss to the full Chernoff rate. The actual failure-to-exception coverage remains open.

Let C(n)=n/2 for even n and (3n+1)/2 for odd n. For a shortcut path write D_L(n)=7 O_L(n)−4L, where O_L counts odd source steps. Let E contain positive u if, at its own bit-length shell L=floor(log₂ u), at least one of its physical endpoints 1+729u, 2+729u has D_L≥0.

As before normalize an integer u into the 3:4 orbit
u_i=w 3^(h−i)4^i, 0≤i≤h, where 3∤w, 4∤w. The canonical minimum is v=u_0=w3^h. The exact common endpoint transport is

    C²(1+729·4a)=1+729·3a, prefix OE;
    C²(2+729·4a)=2+729·3a, prefix EO.

Both complete prefixes cost debt −1 (O=odd shortcut, E=even shortcut). Consequently the first 2i shortcut steps carry either endpoint of u_i exactly to the corresponding marked endpoint of v, leaving debt −i. Let

    l_i = floor(log₂(w3^(h−i))), L_i = floor(log₂ u_i)=2i+l_i.
    D_(L_i)(729u_i+b) = D_(l_i)(729v+b)−i, b∈{1,2}.

This is an exact relation on the actual integers, not a distributional substitution. The intermediate prefix debts of the first arm are 3−j and −j−1 after its jth complete rail pair (j=0,1,...,i−1); those of the second arm are −4−j and −j−1. Hence a running debt threshold greater than 3 cannot be hit in this rail prefix, and its remaining threshold is shifted by i. The first-return monitor cannot simply ignore that prefix: the left arm returns at its second shortcut, while the right starts nonpositive.

## 1. Full-rate bound on touched canonical roots

Put

    b0=(4/3)^(1/7),
    r=(b0³+b0^(−4))/2=(7/6)(3/4)^(4/7).

We have 1/2<r<1 and b0 r²=49/48 exactly. On a full dyadic shell v∈[2^J,2^(J+1)), the first l≤J shortcut letters of either endpoint are uniformly distributed: 729 is odd and the length-l shortcut parity word is a bijective read of the residue mod 2^l. Thus

    #{v in shell: D_l(729v+b)≥i} ≤ 2^J b0^(−i) r^l.

For a touched canonical root v, at least one representative u_i is in E. Translate its shell clock to l_i=floor(log₂ v−i log₂3); for fixed J,i there are at most two possible nonnegative integer l_i, and each satisfies l_i≥J−2i and l_i≤J. Ignore the restrictions 4∤v and 3^i|v when upper-bounding. Summing over the two arms and at most two possible clocks,

    #{canonical roots v in shell J touched by E}
      ≤ 4·2^J·r^J Σ_(i≥0)(b0 r²)^(-i)
      = 196·2^J·r^J.

More strongly touched roots whose witness requires i≥H have the same upper bound multiplied by (48/49)^H. This preserves a geometric tail in the *named transport depth* without any Hölder loss or independence of the two arms.

## 2. Physical harmonic tail, not just canonical

The total reciprocal orbit price at root v is at most 4/v. Moreover the reciprocal price of those members u_j=v(4/3)^j with u_j≥X is at most 4/X: start at the first allowed j, then sum a geometric series (the finite orbit may be shorter, which only decreases the price). Thus the full reciprocal charge contributed by each touched root above X is at most min(4/v,4/X)=4/max(v,X).

For X=2^J, the shell K contributes at most 784 r^K min(1,2^(K−J)); sum over K<J and K≥J to obtain the explicit uniform tail

    Σ_(u∈Sat(E), u≥2^J) 1/u
      ≤ 784 r^J [1/(2r−1)+1/(1−r)].

Indeed for K<J, sum of (2r)^K / 2^J is ≤r^J/(2r−1); for K≥J use the geometric r series. This is the original exponential shell rate r, versus r^(2/3) followed by a height exponent loss in the generic theorem. No asymptotic equality or sharpness of the constant is claimed. Because all theta weights used a literal endpoint mark and the exactly known prefix, no hidden reassignment of the physical seed occurs.

## 3. What remains

If every actual directed failure orbit in Principia's [PowerBoundarySummable.open_steps_iff](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d) meets E except finitely many, this tail proves the harmonic summability needed for both official open steps. It does not prove that coverage. This result answers only the price of the marked rail transport; the inherited bad seed obstruction and the first-power escaping-component issue remain.

Exact replay for canonical roots v<2^14 with 4∤v (12,288 roots, 36,864 arm/representative pairs):

```python
C=lambda x:x//2 if x%2==0 else (3*x+1)//2
def D(x,L):
 s=0
 for _ in range(L):
  s+=3 if x%2 else -4
  x=C(x)
 return s
checks=roots=0
for v in range(1,2**14):
 if v%4==0:continue
 w=v;h=0
 while w%3==0:w//=3;h+=1
 roots+=1
 for i in range(h+1):
  u=w*3**(h-i)*4**i;l=(w*3**(h-i)).bit_length()-1
  L=u.bit_length()-1
  assert L==2*i+l
  for b in (1,2):
   p=729*u+b
   for _ in range(2*i):p=C(p)
   assert p==729*v+b
   assert D(729*u+b,L)==D(p,l)-i
   checks+=1
assert roots==12288 and checks==36864
```

Three contextual bridges: [Weil exact symbolic monitor tariff](https://github.com/eliottcassidy2000/each-problem/commit/e37104e0e34ad9fd72ed8680cc58c18ec76ef821) distinguishes first-return state from mere debt threshold; this rail makes the physical owner and prefix state explicit. [Archived shallow-owner phase cone](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2276-shallow-owner-residue-aligned-crossing.md) keeps named owner and residue separate. [Archived crossing versus meeting](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md) distinguishes a later joined trajectory from its earlier height history. [Archived signed inverse entropy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-cycle-016-collatz-inverse-entropy-signed-rail.md) keeps inverse length and tariff distinct. The present physical two-step identity makes a specific exact transfer; no claim that those sources establish full Collatz.
