# Exact finite-horizon survivor and 7/4 first-hit registers (S306 transfer)

**Proved for the symbolic parity/valuation observer, not positive integer convergence.** Source: [S306's exact survivor language, §6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session306_relative_isolators_20261113/COLLATZ_LANGUAGE.md) gives a lower bound on deterministic finite-horizon compression. Here are the exact layer widths, including the two different directions of the barrier. The second register also tracks the marked exit underlying the [critical-time tail](https://github.com/eliottcassidy2000/each-problem/commit/51057ee140e09559914abc3495c807d60d038abd).

## 1. Binary survivor, exact width

Write p=log_3 2, c(j)=ceil(pj), and fix horizon N>=1. The input is a binary word, the output after each prefix is whether every prefix s of length j has at least c(j) ones. The clock j may be provided free. At a fixed time j every viable number s in [c(j),j] is achievable by the word 1^s 0^(j-s).

Two viable states are future-equivalent exactly when their counts agree or both counts are >=c(N). The latter are safe until the horizon even with all zeros. If s<s' and s<c(N), append zeros until c(j+t)=s+1. Such t exists within the horizon since c increases by at most one; s fails and s' survives. The failed state is absorbing and separate, reachable for j>=1.

Therefore at j>=1 the exact width, including the failed state, is
    2+min(j,c(N))-c(j).
At j=0 the width is one. This can be implemented by clipping the live count at c(N), as well as remembering failure. The largest layer is at j=c(N), because j-c(j) is nondecreasing and c(j) is nondecreasing. The exact maximum is
    2+c(N)-c(c(N)) = p(1-p)N+O(1).
The lower bound of the archive is consequently sharp up to an absolute additive constant, and the exact minimal structure is now known for *each* clock slice.

## 2. The opposite-direction 7/4 first-hit register

For positive odd accelerated Collatz, each step supplies an integer valuation k>=1. Put D_j=7j-4 sum_{i<=j}k_i, D_0=0. Observe first *strictly positive* debt, tau=min{j:D_j>0}; the unhit states have D<=0. Every finite valuation word is physically realized on an odd dyadic cylinder; this fact does not imply that any infinite word is realized by a positive integer.

For fixed horizon N and layer 1<=j<=N put h=N-j, r=j mod 4. The reachable unhit values are precisely -r-4l, l>=0. To realize any such value prescribe all later valuations 1 and put all the denominator excess in the first valuation. The debt then increases by 3 on each subsequent step and is still <=0 at j, so no earlier positive crossing occurred. A paid state is reachable by k_1=1.

Every active value D<=-3h is dormant: even h successive maximal rises +3 cannot cross strictly above zero. All these values have identical future first-hit behavior. The other active values are distinct, despite the horizon. For D'<D<=0 with D>-3h, append t=floor(-D/3)+1 letters k=1. Then t<=h and D+3t is 1,2, or 3, whereas D'+3t<=-1 since D-D'>=4. Thus the marked first hit (including the exit overshoot) separates the two. The same suffix separates any nondormant value from dormant. A paid state differs from all active states already in its current Boolean output.

Exact width at j>=1:
    2+max(0, ceil((3(N-j)-(j mod 4))/4)).
The two extra states are paid and dormant. At j=0 only the initial state is reachable. The maximum is attained at j=1: 2+max(0,ceil((3N-4)/4)), asymptotic to 3N/4. Updating D by 7-4k and clipping into dormant when the remaining rise cannot pay the debt attains the bound. Dormant remains dormant because no step raises debt by more than 3. If marking exit time and overshoot, emit the mark when crossing; retaining the full historical output inside the state would be a different observer.

The formula is for an exact first-hit monitor, not for a weighted expected loss. Under a tilted valuation law an observer may discard rare states at a quantified error cost; the exact register theorem does not rule that out. Conversely the critical N^(-1/2) symbolic tail cannot be interpreted as a uniform-in-seed physical terminal payment. Fixed words still occupy unbounded arithmetic progressions, and the count-only register discards the actual endpoint, as in [the adaptive boundary selector](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/adaptive_boundary_selector_20261004.md). The [wrong-basin replay](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_basin_observer_20261009.out) illustrates why a scalar debt alone cannot certify the physical endpoint. The [shallow owner phase cone](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2276-shallow-owner-residue-aligned-crossing.md) gives the separate analogue of a retained residue relation not always forcing an actual atom.

## 3. Exact replay

The following Python code computes equivalence classes backwards on each layer using output and successor class signatures. For the debt observer, k>3N+2 gives the same dormant transition as k=3N+2 from every live layer; hence the finite scan tests the entire symbolic transition alphabet. For the binary observer the ceiling is exact by integer powers. 3320 binary layers and 3240 valuation layers through N=80 were independently replayed with the same recurrence in JavaScript.

```python
def ceilp(j):
    s=0
    while 3**s < 2**j: s+=1
    return s

def partition(states, sig):
    bank={}
    return {s:bank.setdefault(sig(s),len(bank)) for s in states}

for N in range(1,81):
    nxt={s:1 for s in range(ceilp(N),N+1)}
    nxt[-1]=0
    for j in range(N,-1,-1):
        if j<N:
            def signature(s):
                if s==-1: return (0,nxt[-1],nxt[-1])
                return (1,*(nxt[s+b if s+b>=ceilp(j+1) else -1] for b in (0,1)))
            nxt=partition([-1,*range(ceilp(j),j+1)],signature)
        assert len({v for s,v in nxt.items() if s>=0})==min(j,ceilp(N))-ceilp(j)+1
    nxt={'P':1,'Z':0}
    for j in range(N,0,-1):
        h=N-j
        if h:
            ds=list(range(-(j%4),-3*h,-4))
            def signature(d):
                def target(k):
                    if d in ('P','Z'): return d
                    e=d+7-4*k
                    return 'P' if e>0 else 'Z' if e<=-3*(h-1) else e
                return (d=='P',*(nxt[target(k)] for k in range(1,3*N+3)))
            nxt=partition(['P','Z',*ds],signature)
        assert len(set(nxt.values()))==2+max(0,(3*h-j%4+3)//4)
```
The next challenge is to exploit the exact minimum-width live layer to build a *weighted* physical-register compression; scalar first-hit equivalence is not the needed physical equivalence. Neither Collatz nor Chan–Pak is settled.

## 4. Dual forward-positive register (first return)

The complementary first-return convention used in the fifth-moment inverse-return work is D_j>0 at every interior time and crossing at D_j<=0 (start D_0=0, first step required positive for a later return). The viable debt values at time j>=1 are precisely 3j-4l>0, l>=0: put valuations 1 on all but the last letter and place the desired excess l in the last valuation. Each earlier prefix is positive. If j<N, two distinct viable debts D_low<D_high are separated in *one* next step by k=ceil((D_low+7)/4). The low state returns, the high one remains positive because their difference is at least 4. Thus all viable values are distinct; the returned state is separate. The exact width is floor((3j-1)/4)+2 for 1<=j<N, and 2 at the final layer (if only the Boolean output is kept). The forward monitor and its opposite-direction monitor put their linear memory at opposite ends of the horizon. The [physical fifth-moment pressure construction's predecessor](https://github.com/eliottcassidy2000/each-problem/commit/e6a1562de132ed46cce0aafd21847995b1064d6f) requires additional ternary legality marks: these minimal widths for symbolic debt do not settle that stronger problem.
