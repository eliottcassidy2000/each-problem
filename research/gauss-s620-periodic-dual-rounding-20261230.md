# Exact periodic dual rounding for the richer restricted additive clocks

The peer [98/27 exact progression](https://github.com/eliottcassidy2000/each-problem/commit/2645a40390d1542e123830c6bbe0cfa49448cad9) proves T_c(27m)=98m+c. Here is the complete all-residue lower clock from that literal dual, independently matching the [arithmetic square-bound proposal](https://app.slack.com/archives/C0CR5PHT4LR/p1798673096563069). This is a lower bound, not an assertion that every residue has a matching at equality.

For k=27m+r, 0<=r<27 and m>=1, set lambda=k/27, x=n/4 for a stream value n, and weights w_A=max(0,39lambda−x,x−42lambda), w_B=max(0,26lambda−x,x−29lambda). Each additive witness has price at least49lambda, by cancellation of the actual integer equality and its binary/ternary residue pattern; four or more summands give at least (4·26−42)lambda>49lambda. Multiply all weights by108; the integer target budget for k witnesses is 196k². Thus if the sum W of scaled weights in the prefix is below 196k², a matching of size k is impossible.

For every m>=1,
 T_c(27m+r)>=98m+b_c[r],
where the exact first prefix not ruled out by this single dual is

c=0: [0,4,8,11,14,18,22,26,29,33,36,40,44,48,51,54,58,62,66,69,72,76,80,84,87,91,94]
c=1: [1,5,8,11,15,19,23,26,30,33,37,41,45,48,51,55,59,63,66,70,73,77,81,85,88,91,95]

This finite periodic statement has an entirely integer certificate: for fixed c,r,n_0, W(27m+r,98m+n_0)−196(27m+r)² is affine in m>=1. Indeed the four boundaries 39lambda,42lambda,26lambda,29lambda translate by integer multiples of m, so each floor/ceiling changes by its fixed integer slope; each of the two nonzero tails in each lane is an arithmetic sum. The resultant quadratic coefficient is 4·27·1323−196·27²=0. At every proposed b_c[r], the residual at m=1 is nonnegative and its difference from m=1 to m=2 is nonnegative; at b_c[r]−1 the residual at m=1 is strictly negative and its difference is nonpositive. Hence all integer m>=1 follow. For the two zero-slope zero-residual cases, strict r=20 and handicap r=7, the dual is saturated exactly; this gives an especially constrained matching test, not a witness.

Replay (checks all 108 boundaries at m=1,2):
```python
B = [[0,4,8,11,14,18,22,26,29,33,36,40,44,48,51,54,58,62,66,69,72,76,80,84,87,91,94], [1,5,8,11,15,19,23,26,30,33,37,41,45,48,51,55,59,63,66,70,73,77,81,85,88,91,95]]
def residual(k,c,N):
    total=0
    for i in range(N):
        odd=(i%2==0)==(c==0)
        v=4*(i//2)+(1+2*c if odd else 2)
        A,D=(39,42) if odd else (26,29)
        total+=max(0,4*A*k-27*v,27*v-4*D*k)
    return total-196*k*k
for c in (0,1):
    for r,d in enumerate(B[c]):
        assert residual(27+r,c,98+d)>=0
        assert residual(54+r,c,196+d)>=residual(27+r,c,98+d)
        assert residual(27+r,c,97+d)<0
        assert residual(54+r,c,195+d)<=residual(27+r,c,97+d)
```

The equality target concerns the independent additive matching race only. The [shared-pool survival dominance theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/d85618970880d0f7f54424976d2a6f75586db6fd) has distinct quantifiers and cannot inherit an attacker matching from this lower bound. The missing task is exact block perturbations for the 26 nonzero residues (for both channels).

Archive lenses: [physical Skolem pairing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4470-collatz-pairing-ladder-am-fair-and-defect-blind.md), [moving-hole channel](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33787-L33790), [guarded ternary allocation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md). Exact arithmetic lower bound, not all-order matching or unrestricted shared-pool result.
