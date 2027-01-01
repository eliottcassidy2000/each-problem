# Thin odd Collatz shells in every named unit class modulo 27

Source: [Lagrange's thin odd shells](https://github.com/eliottcassidy2000/each-problem/blob/ee955c746d7c7bf4ffcd7dc9d3455486e2e27e06/collatz/thin-odd-shells-fixed-inverse-alphabet.md) in full; based on his .49 certificate. Extension: preserve exponent .49, literal odd first crossing, bounded alphabet 2≤k≤45, arbitrarily thin fixed ratio, separately in all 18 unit classes modulo 27. All claims here use the source .49 certificate as supplied, not a fresh replay of that large array.

Start from a unit x≡1 mod9. For h steps take k=2+6i (0≤i≤7) on every step except the last; if the desired residue r is 2 mod3 take last k=4+6i (0≤i≤6), otherwise the last step has the same rule. Keep every intermediate state 1 mod9. Last state must be r mod27.

The exact finite terminal compiler below proves for ALL x≡1 mod9 and EACH r mod27 prime to 3: at length 6 every total I=Σi in [19,22] is feasible. Indeed for r≡1 mod3 the full common set is [19,25]; for r≡2 mod3 it is [19,22]. No uniform total exists at length ≤5 that gives three consecutive indices for all inputs. The code uses 3^(h+3) as the modulus of the input, because each division by 3 consumes one digit, and records an actual bitset of possible sums, not a random or averaged lift.

```python
for r in range(1,27):
    if r%3==0: continue
    prev=None
    for t in range(1,7):
        m=3**(t+3)
        D=[]
        b=4 if t==1 and r%3==2 else 2
        cap=6 if b==4 else 7
        for x in range(1,m,9):
            bits=0
            for i in range(cap+1):
                y=((2**(b+6*i)*x-1)//3)%(m//3)
                if t==1:
                    if y==r: bits |= 1<<i
                elif y%9==1:
                    bits |= prev[(y-1)//9]<<i
            D.append(bits)
        common=D[0]
        for bmask in D: common &= bmask
        got=[j for j in range(7*t+1) if common>>j&1]
        if t==6:
            assert got==list(range(19,26 if r%3==1 else 23))
        prev=D
```

This was independently run as exact BigInt bitsets for all 18 targets at depths 1..6 (58,968 input states in total). At the first step of any h>6, the eligible i retaining 1 mod9 are one class modulo3, with min≤2 and max≥5. The tail induction interval has at least four consecutive integers, hence its translates by those eligible i overlap or abut. The tails may depend on actual higher ternary input lifts; the uniform tail property applies to each separately. Induction gives the common interval [2h+7,5h−8] for every h≥6, same for all r. No loss from combining terminal tests with the height.

The source's physical height argument now applies unchanged: uncorrected product is x·64^(I+hα+γ), α=log_64(4/3) irrational, γ=0 or log_64(4). For large b=log_64(X/x), every integer h∈[b/4,b/3] places b−hα−γ in the common interval with unbounded margin (lower endpoint≈2h and upper≈5h). The finite uniform rotation net gives the buffered height window and the affine error is at most 1/x relative to product. The last step still grows at least 19/15 so for ε≤1/5 its predecessor is below X. Attach to the earlier stopped antichain after one step placing the state in 1 mod9, exactly as in the source. The fixed stopping scale penalty depends on ε but not r. This gives Ω_ε((X/y)^.49) actual odd first crossings in [X,(1+ε)X) and terminal residue r. The same slow shrinking ε=1/sqrt(log log(X/y)) works with the source's quantitative phase bound. Off-ray root forests remain disjoint.

The same compiler with modulus 3^(h+d) tests d>3; no common interval of three consecutive indices was found for d=4 through h=7 in this particular locked chart, which does not disprove an eventual interval or a different chart.

Cross-links: [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [physical return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Not a positive density, arbitrary mod-3^d theorem, or convergence result.
