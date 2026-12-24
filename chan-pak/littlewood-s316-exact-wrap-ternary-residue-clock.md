# S316: exact all-order ternary residue clock for cyclic wrapping

[Archive S316 cyclic wrap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/CYCLIC_WRAP.md) gives the physical strong self-converse operator W(T)=C3[T,1,1] and the transfer

    (Lf)(z)=z² f(z)+z(f(z+1)−f(z−1)), f=Q_T,
    H(W^t(T))=(L^t f)(1).

It derives eventual mod9 doubling and the loss of a 3-adic refill layer. We extend to every 3-power modulus with an explicit universal preperiod/period bound, and prove a sharp full valuation-one residue traversal for the repeated singleton wrap. This is an actual named count clock, not an arbitrary residue model or a return to the exact 7-ray.

## 1. All odd seeds have a short eventual period at every precision

Fix r≥2 and treat L as a linear operator on the functions on Z/3^r with values in Z/3^r, evaluating all neighbors cyclically. Integer polynomials indeed define such functions. Modulo3 the rows at x=0 mod3 vanish. Once input values on those sites are zero, the row at x=3j+1 and that at x+1=3j+2 both equal f(x)+f(x+1), since x²≡1 and x≡±1. Hence after two applications the mod3 image is supported on each such pair with equal coordinates, and L acts there as multiplication2. Let E=L²−I. As an integral matrix,

    L² E ≡0 mod3.

For odd integer polynomial f (every odd-order tournament Q has this parity), Lf is identically divisible by3: it vanishes on zero residues, and at the two unit residues the oddness cancels f(1)+f(−1). The operator also preserves the odd parity. Put t≥2r−1 and v=L^t f. Because E commutes with L, for 0≤j≤r−1,

    E^j v = (L²E)^j L^(t−2j) f ≡0 mod 3^(j+1).

For larger j, E^(r−1)v already is zero modulo3^r. Consequently

    (L^(2·3^(r−2))−I)v = Σ_(j≥1) binom(3^(r−2),j) E^j v ≡0 mod3^r.

For clarity, v3(binomial(3^k,j))≥k−v3(j) for 1≤j≤3^k, and j−v3(j)≥1. Each term with j≤r−1 is therefore divisible by 3^r, and those with j≥r−1 already vanish. This proves:

**Every odd seed's evaluation vector, and hence its actual H sequence, has eventual period dividing P_r=2·3^(r−2), from time t=2r−1 onward, modulo3^r.** At r=1 all positive-time values vanish mod3. The proof concerns the full finite residue vector, not only evaluations at1,2,3, and does not assume a valuation-specific scalar recurrence. At r=2 the period divides2 from t=3, reproducing S316's mod9 conclusion.

## 2. Exact sharp period and complete residue traversal for singleton seed

Take f(z)=z, the actual singleton tournament, and let h_t=(L^t f)(1). At r=2, from t=3 onward the alternating residues are 6,3 mod9. At r=3, direct six-phase computation from t=5 gives

    h_5,...,h_10 ≡ 6,3,15,21,24,12 mod27.

The universal theorem proves repetition; in particular for every t≥5,

    (E L^t f)(1)=h_(t+2)−h_t ≡ 9 if t is odd, 18 if t is even (mod27).

Now fix r≥3 and t≥2r−1, and use the shorter shift P_(r−1)=2·3^(r−3). Expanding the same binomial gives

    (L^(P_(r−1))−I)v ≡ 3^(r−3) E v mod3^r.

All j≥2 terms have valuation at least r because j−v3(j)≥2. At coordinate1 the leading term is congruent to +3^(r−1) if t odd or −3^(r−1) if t even. Hence

    h_(t+P_(r−1)) ≡ h_t ±3^(r−1) mod3^r,

with sign determined by the parity of t (unchanged by this even shift).

Induct from r=2. Every exact-valuation-one residue modulo3^(r−1) occurs once per prior full period. Over three successive copies of that shorter period at precision r it lifts to all three distinct residues above it, by the displayed nonzero arithmetic progression. Thus **every residue of exact valuation one modulo3^r occurs exactly once per eventual period**, and the exact least period of h_t is P_r for every r≥2. This proves sharpness of the period bound and a stronger modular-address property. The bound 2r−1 on preperiod is observed sharp for r≤8 in the control below; no all-order minimal-preperiod assertion is made.

This sharp sequence remains a very sparse sequence of absolute counts. Strongness and self-converse are preserved by W; the modular clock traverses all valuation-one addresses, not higher valuations or exact prescribed 3-free factors. It is a concrete obstruction to treating the singleton family as a repeatable 7·3^j refill.

## 3. Independent finite replay

```python
def values(r,T):
    M=3**r
    f=list(range(M)); out=[]
    for t in range(T+1):
        out.append(f[1])
        f=[(i*i*f[i]+i*(f[(i+1)%M]-f[(i-1)%M]))%M for i in range(M)]
    return out
assert values(3,10)[5:]==[6,3,15,21,24,12]
for r in range(2,9):
    P=2*3**(r-2); t=2*r-1; M=3**r
    H=values(r,t+2*P)
    assert H[t:t+P]==H[t+P:t+2*P]
    assert set(H[t:t+P])=={x for x in range(M) if x%3==0 and x%9!=0}
    assert H[t-1]!=H[t-1+P] # finite-only sharp preperiod check
```

The replay works directly on the exact evaluation operator. The source proves the operator models physical wrapping using the odd-cycle polynomial identity; no extrapolation from sequence fitting is used here.

## Retrieval connections

* S316 wrap and S315 paired self-converse ray: the actual strong wrap stays in a valuation-one clock for this seed, while the ordinal 9x sandwich transports the exact ray but forfeits strongness. They are distinct physical operations.
* S313 modulo-three bypass: modular completeness does not select an integer. Here the exact valuation-one residues are each visited once per finite period even without changing the core template.
* S312 Berggren–Price precision loss and S305 82-bit hard affine stopping cylinder: the torsion/precision update is captured by an actual operator relation, not a scalar histogram.
* Weil's cat-map Smith cycle index provides the same kind of finite modular period question; our operator is generally noninvertible before the preperiod, unlike a Hamiltonian cat map.
* The old 27/125 and Collatz modular multiplication tables theme has a literal 3-adic residual clock here: mod27 period6 and its unique lift to every next exponent, without identifying it with Collatz iteration.

Next: exact minimal preperiod in every modulus, classification of other seeds by their stabilized unit-mode readout, and a genuinely new strong count-changing reentry mechanism. No general Chan–Pak or Collatz claim.
