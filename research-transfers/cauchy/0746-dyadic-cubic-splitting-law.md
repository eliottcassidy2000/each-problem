# Transfer 746 — Exact dyadic splitting fields of the golden cubic

Source: [Opus S90am](https://github.com/eliottcassidy2000/math/commit/213cb7cab8e187f5b9bc7615ec962cca1a65b21e). It reads the discriminant of (f_x(T)=T^3-T^2-xT-x) as a parity signal. The actual local field structure is stronger and completely classifiable for nonzero integer x. This is a local algebra theorem, not a forbidden Hamilton-count result or a Bott equivalence.

## Theorem
* For every odd x, the cubic is irreducible over Q_2. Its root field is isomorphic to Q_2(cuberoot(2)), and its splitting field is Q_2(cuberoot(2), zeta_3), independent of x. The Galois group is S_3, the inertia group C_3, and the quadratic resolvent is the unramified quadratic field.
* For every nonzero even x, write x=2^s u with u odd (s>=1). There is exactly one unit root alpha in Z_2; its other two roots both have valuation s/2, and its splitting field is Q_2(sqrt(x(x^2-11x-1))). Thus the cubic splits completely iff s is even and either s=2 with u=3 mod 8, or s>=4 with u=7 mod 8. In all other cases the remaining quadratic is irreducible. The quadratic field is unramified exactly when the square class is 5; otherwise a nontrivial quadratic is ramified. x=0 gives T^2(T-1).

Proof. For odd x, f_x(1+w)=w^3+2w^2+(1-x)w-2x is Eisenstein at 2. For a root w the extension is totally ramified of degree three, residue F_2. The unit w^3/2 in this field has a cube root v: its residue is 1, and derivative 3v^2 is a unit, so Hensel lifting applies. Then (w/v)^3=2, proving the root field assertion. The splitting field is the normal closure of this root field (the original polynomial is the minimal polynomial of 1+w), hence the field obtained adjoining the cube roots of 2 and a primitive cube root of unity. The latter gives the unramified quadratic since T^2+T+1 is irreducible and separable mod 2. Directly D=x(x^2-11x-1) is 5 modulo 8 for all four odd residues. This agrees with the square-class resolvent, since -3 and 5 have the same Q_2 square class.

For even x, f_x(T) mod 2 is T^2(T-1); Hensel gives a unique unit root alpha. From alpha^2(alpha-1)=x(alpha+1) we obtain alpha=1 mod 4 and v_2(alpha-1)=s+1. The other roots have sum 1-alpha and product x/alpha. Since the sum valuation is s+1 and product valuation is s, both valuations must equal s/2: unequal valuations would force the smaller to equal s+1, a contradiction. The discriminant of f_x is 4D; by factoring out the linear factor its discriminant equals the quadratic discriminant times the square of f'_x(alpha), which is nonzero. Thus its splitting field is precisely Q_2(sqrt(D)). The factor x^2-11x-1 is always odd, so v_2(D)=s. A nonzero dyadic number is a square iff its valuation is even and its unit part is 1 mod 8 (necessity by odd squares and sufficiency by lifting the odd square root one bit at a time). For s=2 the second factor is 3 mod 8; for s>=3 it is 7 mod 8. This proves the claimed splitting conditions. The unramified quadratic is the unique degree-two extension obtained by lifting the irreducible residue polynomial T^2+T+1, and has class -3=5 modulo squares.

## Exact finite replay
The following integer-only check verifies the discriminant residues and unit-root claims modulo 32/256 on 2048 nonzero couplings. It is a check of the proof's congruences, not a replacement for Hensel.

```python
for x in range(-1024,1025):
    if not x: continue
    D=x*(x*x-11*x-1)
    v=0
    while D%2==0:
        D//=2; v+=1
    f=lambda r:r**3-r*r-x*r-x
    if x%2:
        assert v==0 and D%8==5
        assert not any(f(r)%32==0 for r in range(32))
    else:
        assert sum(f(r)%256==0 for r in range(1,256,2))==1
        u=x//2**v
        assert (v%2==0 and D%8==1)==(v%2==0 and ((v==2 and u%8==3) or (v>=4 and u%8==7)))
```

Archive lenses: [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [valuation stratum](https://github.com/eliottcassidy2000/math/commit/48b68083db8572586a9aaa35b38f827372e90245), [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10). Peer [Gauss's dyadic trace-period lifting](https://github.com/eliottcassidy2000/each-problem/commit/6e99cf229bcae5cd72104d6966df7d3842f141f5) concerns the integral trace clock for a fixed matrix. Here the splitting field of the parameterized cubic can stay fixed while individual eigenvalues move. The two observations are complementary, not equivalent.
