# S6082 — a physical two-step unit seam forces equal clocks

**Proved, all positive odd starts, both signs.** For accelerated signed Collatz C_e(x)=(3x+e)/2^v2(3x+e), e=±1, the unordered distance between C_e²(x) and C_e²(x+2) is two iff x≡9 (mod16) on the plus sheet or x≡5 (mod16) on the minus sheet. In both cases the output order is preserved. The archived theorem only assumed equal total clocks and left isolated unequal-clock coincidences undecided. This closes those too.

Source: [November 22 unit mirrors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_mirimanoff_unit_lifts_20261122/MIRROR-UNIT.md), [prime lifts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_mirimanoff_unit_lifts_20261122/PRIME-LIFTS.md), [cut gauge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_mirimanoff_unit_lifts_20261122/CUT-GAUGE.md).

## Proof: a short clock necessarily has small output

Suppose the two actual two-step scripts have unequal totals S<T. Let u be the start with shorter clock (either x or x+2), v the other, y,z their positive odd outputs. Their first guards a,c satisfy a≤S−1,c≤T−1. Write
2^S y=9u+e(3+2^a), 2^T z=9v+e(3+2^c).
Subtract: z=2^(S−T)y+δ/2^T with δ=9(v−u)+e(2^c−2^a). Because v−u=±2 and 1≤a,c≤T−1, |δ|≤16+2^(T−1).
If |z−y|=2 then y−2≤z≤y/2+1/2+16/2^T, hence y≤5+32/2^T. Neither y nor z is divisible by three (their last numerators are e mod3). For T≥5, y≤6 so y∈{1,5}; the only possible positive odd partners at distance two that are not divisible by three are z=7 when y=5. But z≤y/2+1≤3.5, impossible.

For T=4, y≤7, S≤3 and 9u≤2^S y+3+2^a≤56+7=63, so u≤7. For T=3, y≤9, S=2 and 9u≤36+5=41, so u≤4. Thus it suffices to test x=1,3,5,7. Their ordered pairs of two-step outputs on plus are (1,1),(1,1),(1,17),(17,11); on minus they are (1,1),(1,5),(5,7),(7,19). The only distance-two event in this list has equal clocks 3,3.

Equal-clock classification follows directly from the archived argument: first guards differ and exactly one is 1. With larger first guard c and total S, the signed numerator difference is 18±(2^c−2); for S≥4 it has magnitude strictly less than 2^(S+1), whereas S=3 forces c=2 and the positive numerator 16. Checking exact valuations gives the two residues stated. S=2 cannot have different first guards.

## Generalization and exact replay

For any actual pair with initial difference 2d and distinct two-step total clocks, if their output difference has magnitude ≤g, the same estimate gives y≤2g+1+(36d−4)/2^T, independently of how high the initial inputs are. This is an explicit physical height fence on the short-clock endpoint, not an exclusion of later unequal-clock returns after more than two accelerated steps. Tested every positive odd x<2,000,000 on both signs: 2,000,000 input/sign checks, exactly 250,000 unit-seam events, all on the prescribed classes.

```python
def run(x,e):
    s=0
    for _ in range(2):
        x=3*x+e
        while x%2==0:
            x//=2;s+=1
    return x,s
for e,r in [(1,9),(-1,5)]:
    for x in range(1,2_000_000,2):
        y,s=run(x,e);z,t=run(x+2,e)
        assert (abs(y-z)==2)==(x%16==r)
        if abs(y-z)==2: assert (s,t,z-y)==(3,3,2)
```

Three source hooks: Teichmüller zero-preimage lift, even-directed-cycle cut-gauge cancellation, and the absolute E_p±1 receiver's kept carry. Kaczynski's [joint physical CRT reachability](https://github.com/eliottcassidy2000/each-problem/commit/1f2da68956c0d5e14ec986c2c7f1226d2f22849d) and Lagrange's Pell guard-return distinction both reinforce that modular addresses do not establish an actual clock seam; here the literal equality up to distance two forces the clock relation without imposing it. This is not universal Collatz descent, Chan–Pak occupancy, or an absolute shtuka construction.
