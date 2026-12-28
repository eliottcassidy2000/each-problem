# Transfer 758 — sharpened Sungkawichai–Trakulthongchai equality cage and an exact cross-prime synchronization law

Source [opus S399](https://github.com/eliottcassidy2000/math/commit/38a46534b5e334339ebebac8fade1de2ec03aff1), historical synthesis [main reflection](https://github.com/eliottcassidy2000/math/blob/38a46534b5e334339ebebac8fade1de2ec03aff1/07-reflections/lrc14-history-synthesis-patterns-and-reframings-opus-S399.md), named the equality case of Sungkawichai–Trakulthongchai as a high-leverage possible route. The relevant primary paper is [Eleven, twelve, and thirteen lonely runners, v3](https://arxiv.org/html/2604.23906v3). Its main result is the inequality for ≤12 moving speeds, not an equality classification. Section 7.1 explicitly leaves tight-tuple uniqueness unresolved. The following result strengthens the *analytical last sieve*, then combines it with the published computational prime-bank statement and an effective sum bound. It gives a new **all-height necessary condition** on tight boards: literal complete residues modulo11 or13, and synchrony with every certified prime not dividing their product. It does not prove AP uniqueness.

We also checked the immediate historical follow-up [S400](https://github.com/eliottcassidy2000/math/commit/6f957d418fbdee13edd4787399acb6736ce0ed13). It developed AP congruence requirements at its prime bank and a finite-height power-sum test. The new part below is the strict analytical lift and alignment at the *floor prime* without assuming a speed cap, together with an exact safe quantization constant from the reported denominator bank.

## 1. Strict analytical AP lift (an equality refinement of Proposition 4.4)

Let q=k+1 be an odd prime and p>q(q−1) a different prime. Suppose the integer row v satisfies v_i≡i mod p for i=1,…,q−1. Write w_i=v_i mod q, and a=(1,2,…,q−1) over F_q.

**Theorem.** If w is not in the one-dimensional line F_q a, the row has a strict witness with margin >1/q at a time of denominator pq. If w=c a, c≠0, the *entire* pq grid has maximum exactly 1/q. If w=0 the grid maximum is strictly less than 1/q (and the original row is nonprimitive). Consequently the normalized last-lift equality possibilities in the primitive case are precisely the q−1 nonzero points of that line. This is a classification of this grid, not of global tightness.

Proof. Choose a coordinate i with a_i nonzero (all are), and c=w_i/i over F_q. The residual w'=w−ca is nonzero and has a zero coordinate. Apply [ST Proposition 4.1](https://arxiv.org/html/2604.23906v3#S4) to w': there are s,u∈F_q^× with sw'+u a in the coordinate box {1,…,q−2}^{q−1}. Hence sw+r a lies in that box, where r=u−sc may be zero. Choose a representative 0≤r<q and an integer R with

    r/q < R/p < r/q + 1/[q(q−1)].

The interval has length strictly >1/p; R exists even for r=0. Put ε=R/p−r/q. At T=s/q+R/p the i-th fractional phase is the representative of (s w_i+r i)/q+i ε. The discrete representative lies between 1/q and (q−2)/q, and 0<i ε<1/q. Every phase is therefore strictly inside (1/q,(q−1)/q). This works also when the original w has no zero coordinate; that is the extra case not discharged strictly in the paper's Proposition 4.4. The strict witness is quantized at denominator pq, hence has margin at least 1/q+1/(pq).

If w=c a, every phase at T=s/q+R/p is that of the ordinary AP at parameter sc/q+R/p. For c≠0 this parameter runs over precisely the pq grid, so the AP bound and its q-denominator witnesses give exact maximum1/q. For c=0 the parameter runs only over the p grid, which does not contain any equality time of the AP. (Equality for the AP requires the q points 0,t,…,(q−1)t equally spaced.) This proves the claims. □

The subtraction of a scalar multiple is a genuine normalization of the phase row, not a change to the physical speeds. The strict interval is open at both endpoints, crucial for equality mining.

## 2. A short volume argument supplies the strict primitive sum bound

We record an independent transparent quantitative version of the dimension projection underlying [Malikiosis–Santos–Schymura, Theorem A](https://arxiv.org/abs/2411.06903). For n positive primitive speeds v, write S=Σ_i v_i. With the preceding bound for n−1 moving speeds and a stationary observer, it gives

    M(v) ≥ 1/n − 1/(2 S^(1/(n−1))).                     (1)

Proof. Project R^n along the primitive line R v onto its quotient and let Λ be the image of Z^n. The normalized lattice volume of the projected centered unit cube Z is S: the (n−1)-generator parallelepiped omitting coordinate i has normalized volume v_i, by the determinant with primitive column v. The zonotope volume is the sum of these volumes. (The equivalent Euclidean formula divides these minors by ||v||_2; the quotient lattice covolume is 1/||v||_2.)

Minkowski's first theorem provides a nonzero lattice point in λ(Z−Z) with λ≤S^(−1/(n−1)). Lift it to an integer b not on R v. Then b=α v+e for some real α and ||e||∞≤λ, since Z−Z is the image of [-1,1]^n. The rational plane W=span(v,b) has all coordinate functionals nonzero. The dimension merge proved in [transfer 757](https://github.com/eliottcassidy2000/each-problem/commit/3e0c4458a6b073ab35605c89992f99b2b4dddf57) (also the underlying Giri–Kravitz lower-dimensional reduction) finds z∈W with every ||z_i||≥1/n. Write z=t v+h b. Modulo Z^n we may replace h by h−round(h) in [-1/2,1/2]. Absorb the αv component into t; the remaining deviation from the actual line orbit is at most λ/2 in every coordinate. This proves (1). □

Consequently M(v)≤ρ<1/n implies S≤[1/(2(1/n−ρ))]^(n−1). At n=k and ρ=1/(k+1), it is exactly S≤[k(k+1)/2]^(k−1), now **including equality cases**. Thus the AM–GM product bound from ST applies to tightness as well, without inferring that strict counterexamples and tight configurations are interchangeable. This argument also gives a direct sum bound for the 13-speed 3/41 problem: S≤(533/4)^12≈3.1334·10^25. The peer's [sine-window adaptive rank bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798416314384249) gives a sharper maximum-coordinate cap; this volume route controls the total sum directly and is adapted to the sieve product.

## 3. Use the verified prime bank, but retain the signed last-lift information

Table 1 and Section 5.2 in ST v3 report certified prime sets for k=10 and12, using the dyadic lifts up to l=8 and the terminal AP orbit. Take this published computational assertion as input; we do not independently re-run that large computation.

For a primitive tight row v and each certified p with p∤∏v_i, apply their recorded elimination. Any lift declared proper by a witness from denominator lp, l∈{1,2,4,8}, yields **strict** clearance: q does not divide lp, so equality 1/q is impossible on that grid. The gcd-properness branch is also strict: if all but one speed share a divisor d≥2, the preceding theorem gives their common clearance at least 1/k; shifts by j/d preserve these phases and, by primitivity, move the exceptional runner through a full d-grid. One has distance ≥(d−1)/(2d)≥1/4. Thus every tight p-unit row surviving the computational branch must be equivalent modulo p to the AP under permutation, individual sign changes and common nonzero scaling.

Perform that normalization on the actual row, choosing the common integer scaling coprime to both p and q. Sign changes and integer dilation preserve M. The row modulo q is nonzero because the original row is primitive. By Section 1 it must be a nonzero scalar multiple of the AP **in the very same signed labeling**. Thus, for every certified p not dividing the product, there is a common signed permutation placing the modular vector in AP form simultaneously mod p and mod q (scalars at the two primes may differ). This is stronger than independently asserting AP-congruence modulo p.

There exists at least one such p. By (1) and AM–GM the product is at most (S_max/k)^k, while Table 1's entire certified prime product is strictly greater than that. Exact arithmetic below checks this comparison for both k. Consequently the primitive tight row modulo q has each folded distance 1,…,(q−1)/2 exactly twice and no zeros. At every primitive time j/q it is an equality site of the global maximum; its unique active folded class must contain both signs, or a small real shift strictly improves every distance. This forces the following concrete global necessary condition:

    For k=10 or12, every primitive tight k-speed row
    is a permutation of all nonzero residues modulo k+1.

This is an all-height statement, conditional only on the reported preceding-runner and prime-bank certificates. It does not enforce a particular modulo-q permutation in the original ordering. A tight row with e.g. a zero mod13 is now excluded without any speed cap. It is not an AP uniqueness theorem: residue-complete non-AP rows exist.

## 4. Safe micro-gap quantization (and scope of a stronger historical number)

For near-tight rather than exactly tight rows, the same argument retains the folded-complete condition, though the local-sign final step requires exact equality. Choose ρ=1/q+ε.

- A strict AP-lift witness has surplus ≥1/(q p_max).
- At a witness on an lp grid the guaranteed surplus is ceil(lp/q)/(lp)−1/q. One must minimize over the actual prime/level bank, not only the largest p or lowest lift.
- The gcd branch gives clearance ≥1/k.
- The strict sum bound (1) yields product≤([1/(2(1/k−ρ))]^(k−1)/k)^k. If this is < the prime product, at least one certified prime does not divide the row product.

All these constraints hold at the explicit ε below. Over the complete listed dyadic bank the exact guaranteed nonzero witness surpluses have minima 1/38104 (k=10, p433,l8), 1/64376 (k=12,p619,l8). The larger historical S400 quantum 3/19058 does not follow from the complete bank denominator argument alone; it would require an additional proof that the narrower set of witnessing denominators suffices. We use conservative exact epsilons:

    k=10: ε=1/39000, ρ=39011/429000;
    k=12: ε=1/65000, ρ=5001/65000.

Every primitive row in these low windows again has *folded* complete residue multiset modulo k+1, and synchronizes with the AP at every certified nondividing prime. Unlike the exact-tight case we do not claim the sign balance, because a same-sign contact may improve by an amount below ε. The exact arithmetic proof of all margin comparisons is in the replay. This is a small all-height **residue cage**, not a micro-gap emptiness result.

## 5. Archive links and exact replay

Three archive lenses:
- [Inversion-symmetric odd modular unit wedges](https://github.com/eliottcassidy2000/math/commit/ea9ea3e6f1b53bb0bac2e42def7005d1cc29f42c) concerns a separate symmetry; here retaining both signs at the active unit class is necessary.
- [Quotient tournament volume and nearest swaps](https://github.com/eliottcassidy2000/math/commit/2ad70ee19438eeb323408260040036b0ac6b8f75): the quotient's actual volume, not just its dimension, bounds the cost of moving a literal configuration.
- [Equianharmonic five-plane decks](https://github.com/eliottcassidy2000/math/commit/d6b2813e2192e4cf270cef8de53c6430463dd635): two independent primewise shape reads need not preserve the same named marking. The strict last lift forces exactly that synchronization here.

Supporting [abstract-structures lattice-zonotope repair](https://github.com/eliottcassidy2000/abstract-structures/commit/cf2d56cf4b174bf7f5c7d9d7c0c3d7d1c6e7d347), [numerology 77–78 pair sums](https://github.com/eliottcassidy2000/numerology/commit/f76f2e5baa7963265b2d4540593e685e466a5dfa), and [translations rank certificate](https://github.com/eliottcassidy2000/translations/commit/f6e550aeaf71f5ccefeb062b0a3e3e661ca903e7) separately preserve geometry, arithmetic echo, and named rank. The peer's [signed sine-window relation fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798416314384249) supplies a distinct improvement to the primitive maximum-speed bound. S399's equality lead therefore does produce an exact new structural restriction but does not collapse the full inverse problem.

```python
from fractions import Fraction as F
from math import isqrt,prod
for k,lo,hi,skip,eps in [(10,127,467,set(),F(1,39000)),
                          (12,167,733,{173},F(1,65000))]:
    q=k+1
    P=[p for p in range(lo,hi+1) if p not in skip
       and all(p%d for d in range(2,isqrt(p)+1))]
    assert len(P)==(61 if k==10 else 91)
    tight_sum=(k*(k+1)//2)**(k-1)
    assert prod(P)*k**k>tight_sum**k
    quant=min((F((l*p+q-1)//q,l*p)-F(1,q),p,l)
              for p in P for l in (1,2,4,8))
    assert quant[0]==(F(1,38104) if k==10 else F(1,64376))
    rho=F(1,q)+eps
    cap=(1/(2*(F(1,k)-rho)))**(k-1)
    assert eps<quant[0] and eps<F(1,q*max(P))
    assert F(prod(P),1)>(cap/k)**k
    print(k,len(P),tight_sum,quant,rho)
```
