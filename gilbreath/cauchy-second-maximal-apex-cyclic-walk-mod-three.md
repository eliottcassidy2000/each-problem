# The M=2 mod 3 second-maximal prime-gap event is a marked walk on a cycle

Complement to [the M=1 cap collapse](https://github.com/eliottcassidy2000/each-problem/commit/704d69ec8a51232497e505d678eabd030d5655fc) and the [prior maximal single-short classification](https://github.com/eliottcassidy2000/each-problem/commit/481096ee1d14052b53e20a11cf919bd34bfa4038). This is the exact degree-two cycle carrier for the next highest attainable apex, not a claim about a degree-three Moore graph.

Let M>=5, M congruent to 2 mod 3, g_0,...,g_t half-gaps of consecutive primes >3, all in [1,M], t>=2. Write H=M-1. Then D^t(g)<=H-1. Equality is equivalent to the following two tests on the actual tape:
1. g is a walk on the labeled cycle C_M, with each adjacent difference either 1 or H (the wrap edge 1--M).
2. The number of traversals of the wrap edge at positions i=0,...,t-1 for which i & (t-1-i)=0 is odd.

Proof: the only way D^2 reaches H is when Dg contains adjacent 0,H. A high difference requires raw endpoints 1,M; an adjacent zero requires a repetition of one endpoint. But repeating a nonzero half-gap residue modulo 3 forces zero at one of three consecutive prime sites. Thus D^2<=H-1 and all later rows obey this bound.
If a later apex reaches H-1, the entire second row lies in {0,H-1} by backward maximal-cone propagation. Hence the first row is one of the two alphabets {0,H-1}, {1,H}, by an occurrence of the high second difference and adjacent propagation in [0,H]. The former would force raw gaps to lie in {1,M-1} or {2,M}, as in the cap-collapse proof. In each pair both residues are the same nonzero class modulo 3 (respectively 1 and 2). Even two consecutive steps are impossible! Thus Dg consists of 1 or H. On that alphabet its next difference is XOR times H-1, giving the Lucas condition. Conversely the walk plus parity test computes the desired apex exactly. The walk must contain both types of edges, because t>=2; therefore it uses the actual maximum M.

## The prime-three guard has a literal graph interpretation
For an arbitrary positive integer C_M walk, its cumulative prime sites avoid zero modulo 3 for some starting residue **iff it never turns back at an internal vertex divisible by 3**. Indeed ignore gap symbols divisible by 3; all remaining nonzero gap residues must alternate, and this condition is sufficient by choosing the first prime residue appropriately. Along the cycle, neighboring nonzero vertices have opposite residues, including 1--M. Zeros are isolated. A visit to a zero vertex followed by a return to its preceding vertex repeats a nonzero gap residue; traversing straight through instead changes it. This proves the equivalence, including endpoints. Suppressing the forced-straight vertices 3,6,...,M-2 gives a cycle on 2(M+1)/3 vertices with edges of lengths 1 or 2; the distinguished wrap edge still has length 1. Boundary starts and stops at removed vertices may be kept as half-edges. Consequently the mod-3-legal near-maximal words are exactly walks in this weighted cycle with a named parity read on length-one wrap traversals, not arbitrary independent XOR bits.

At dyadic depth t=2^s, every one of the t edge positions is selected by Lucas. The parity is therefore precisely the sheet-change bit in the **double cover C_(2M) -> C_M**, with the wrap edge as the chosen cut. At t=2^s+1 only the first and last edge are selected. This is an exact cycle-cover interpretation of the 1/8 wedge / named phase idea; it does not require a geometric identification with a tournament metagraph.

## Higher prime wheels, finite compiler and exact checks
For t and M fixed, extend the cycle state by cumulative residues modulo primes 3<=p<=t+2, starting with cumulative offset zero. Reject the word if its cumulative offsets exhaust any such prime. This is necessary and sufficient for the *existence of a prime-wheel starting residue at every prime*, using CRT. For primes larger than the number t+2 of sites, exhaustion is impossible. Compute the Lucas bit as each edge is appended; keep the complete cumulative-residue visited masks, rather than merely the endpoint. The admissible counts (depths 2 to 10) are:
- M=5: 4, 12, 20, 38, 52, 100, 130, 194, 200.
- M=8: 4, 10, 14, 26, 32, 62, 76, 70, 86.
- M=11: 4, 12, 16, 18, 34, 70, 80, 64, 104.
- M=14: 4, 12, 20, 36, 64, 136, 218, 256, 388.
These are exact directed word counts, not quotienting reversal. For M=5 and t=4, the archived actual consecutive prime example 137,139,149,151,157,163 has half-gaps (1,5,1,3,3), but that particular word is **not** in this near-max class: its apex is 2, not M-2=3. This illustrates why the earlier cap-four sharpness example is a different event. Under Dickson, any finite admissible word in the new class has consecutive-prime realizations via fresh composite guards at all unmarked offsets as in the earlier wheel proof. No unconditional realization of every word is asserted.

Replay:
```python
from sympy import primerange
def count(M,t):
    P=list(primerange(3,t+3)); C=0
    def rec(w, x, sets, bit):
        nonlocal C
        if len(w)==t+1:
            C+=bit; return
        opts=range(1,M+1) if not w else [(w[-1]-2)%M+1,w[-1]%M+1]
        for v in opts:
            y=x+2*v
            ss=[a|{y%p} for a,p in zip(sets,P)]
            if any(len(a)==p for a,p in zip(ss,P)): continue
            j=len(w)-1
            mark=bool(w and abs(v-w[-1])==M-1 and j&(t-1-j)==0)
            rec(w+[v],y,ss,bit^mark)
    rec([],0,[{0} for _ in P],0)
    return C
```
This algorithm can alternatively be implemented with a finite visited-mask transfer matrix or phase-labeled directed hypergraph; its state size depends on the wheel and requested depth. It is not an efficient all-infinite-depth decision or proof.

Three archive lenses: [coprime triple grading](https://github.com/eliottcassidy2000/math/commit/808f068b42611b3f4bd940e892e21e7ca3d55b00) warns why the whole cumulative residue set, not one local frequency, matters; [post-Jacobian problem atlas](https://github.com/eliottcassidy2000/math/commit/bd7b13d1ce83c678c7338eb495b9afe8619dfdef) supplies the distinction between an actual sheet permutation and the scalar degree; [labeled tournament warmup](https://github.com/eliottcassidy2000/math/commit/46e5bc91c217985de2cd797047f8629867b4f91c) gives the labeled-vs-quotient caution. Peer [Nemenyi's cyclic CA sector law](https://github.com/eliottcassidy2000/each-problem/commit/166ac652e24cd9d52859a4fd0dcba0755e1a3165) similarly requires independent time/phase registers; here cycle-wrap parity is observable only at selected Pascal times.

Scope: exact top-height test for actual consecutive primes and exact wheel-admissibility compiler, not original infinite Gilbreath.