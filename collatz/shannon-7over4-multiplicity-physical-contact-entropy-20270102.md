# Principia 7/4: improved uniform physical endpoint multiplicity, sparse-contact and entropy dividends

Source revision check: [Principia verified export](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d) unchanged, 4161 verified rows, SHA-256 cf6500b71bff0646db211db6762dde6a16bb4d7e9d08095e7f5c3696fda029f3 matched manifest. Actually read Lean declarations and proof bodies of ledger rows 645–649 (SyracuseHarmonicBalance and ShortcutEndpointResidue), not a Lean build. Row645 gives exact finite harmonic pair balance. 646 bounds the first dyadic block's endpoint by 3^k, 647 is the nonnegative cleared affine correction, 648 the unique terminal residue, 649 the least-positive representative. Hadamard's new h=10 weighted inverse certificate gives <62·1.23^M at high credit (Slack 1798859417). This independently improves the exponential base, at a larger prefactor and ternary precision, and derives two explicit downstream marked estimates. No Collatz proof.

## Uniform physical bound

Write shortcut T(n)=n/2 for even n, (3n+1)/2 for odd n. Inverse E(y)=2y always; inverse O(y)=(2y−1)/3 iff y≡2 mod3. Weight O by z=3/2. Unit-only histories (states not divisible by 3) obey the finite maximum-lift upper operator on residues modulo N=3^13:

    LV(r)=V(2r mod N)+(3/2) 1_(r≡2 mod3) max_{j=0,1,2} V(((2r−1)/3+jN/3) mod N).

Here V is zero on multiples of three and positive on units. This is an upper operator, not an exact law of correlated branch lifts. Starting from integer 10^7 on units, zero elsewhere, for 200 steps compute W=2LV and normalize each coordinate by ceil(10^7 W/max W). All arithmetic is integer and the final vector is explicitly re-generated, not taken on trust from a floating-point eigensolver.

The check on ALL 1,062,882 unit rows gives 100000 W ≤ 2·153470 V, minimum integer slack 2718020. V_max=10000000,V_min=184961; ratio <55. Let λ=15347/10000. For any positive unit y, weighted count of M fully unit inverse histories is ≤55 λ^M, by induction with the supersolution. On exiting into a multiple of three, only E is available thereafter, so sum the possible single odd exit times: the unrestricted weighted total, including these sterile arms, is ≤55(1+z/(λ−1)) λ^M <210 λ^M. For y divisible by three there is just the all-even arm. For a fixed y, distinct inverse words of length M that are valid cannot have the same positive start, since the forward parity itinerary is uniquely determined.

Consequently for every y,M,k0 the number of positive starts reaching y at length M with k≥k0 is <210 λ^M (2/3)^k0. Two useful rational specializations:
- 7k−4M≥0: count <210 (609/500)^M =210·1.218^M.
- physical ascending segment y≥x, all its states ≥256: every odd factor is at most (3+1/256)/2 and even factor 1/2. Hence 2^M≤(769/256)^k, and 769^63<2^100 256^63 gives k>63M/100 when M>0. Thus count <210(1189/1000)^M=210·1.189^M.

No assertion about a uniform bound on the actual trajectory's M before descent.

## Sparse contact families

For shell x∈[2^j,2^(j+1)), suppose a named bank Y_j has at most 2^(αj) endpoints. Consider starts with one contact to Y_j of length M≤cj and high credit. Union bound over endpoints and lengths gives O(2^(αj) γ^(cj)), γ=1.218 (geometric sum includes M=0). Thus the sum of 1/x over the union of such shell starts converges when α+c log₂γ<1. For ascending physical contacts with all intermediate states ≥256 replace γ by 1.189. In particular if α=1/2 and M≤2j in the physical ascending case, 1.189^4<2 exactly, so the reciprocal mass has an exponentially decreasing dyadic tail. For a bounded endpoint bank the corresponding depth threshold is c<log_γ 2, about 4.004 in the ascending case, 3.515 in the 7/4 case. Distinctness or a first-contact promise was not even needed for this upper bound; the crucial UNSOLVED hypothesis for a general escaping component is whether its literal endpoint bank and contact times satisfy such constraints. This does not infer descent from finite or sparse aggregate mass.

## Endpoint entropy in the first positive dyadic block

Each M-bit parity word corresponds to exactly one start in [1,2^M]: the parity prefix is bijective mod 2^M (successive affine maps have odd numerator, each additional parity bit splits the previous residue class into two). For fixed k there are binom(M,k) words. Rows 646–649 of the source identify the least-positive terminal residue in [1,3^k]. For a uniform fixed-k parity word the maximum atom of this actual integer endpoint law is bounded by 210 λ^M z^(−k)/binom(M,k), not merely a distribution on abstract ternary addresses. In particular for 7|M and k=4M/7 the endpoint min-entropy is at least

    M[H₂(4/7)−log₂(1.218)] − log₂(210(M+1))

using the binomial type-count bound. The bracket is approximately .700714 bits per shortcut. The support is at least 2^(M[H₂(4/7)−log₂(1.218)])/[210(M+1)], exponential base about 1.62531. This is an exact quantitative separation of many actual endpoints from mere parity word count; it does NOT imply that every residue, or any particular escaping endpoint, is present.

## Exact replay

All arrays int64. Maximum W ≤2.5·10^7 times 2 =5·10^7, so normalization products ≤5·10^14 and final coefficient products <10^13, well below int64. Floating point is used only to print a diagnostic candidate ratio, then the fixed integer constant and every row slack are checked exactly; no floating premise enters the certification. Run with arguments 13 3 2. Replayed output CERT 13 3 2 153470 184961 10000000 2718020 ... PASS all rational envelopes.

```python
import numpy as np,sys
h=int(sys.argv[1]);A=int(sys.argv[2]);B=int(sys.argv[3]);N=3**h
r=np.arange(N,dtype=np.int64);unit=r%3!=0;act=r%3==2
E=2*r%N;a=(2*r[act]-1)//3;O=np.stack([a+j*(N//3) for j in range(3)])%N
def apply(V):
 W=B*V[E];W[act]+=A*V[O].max(axis=0);return W
Q=10**7;V=Q*unit.astype(np.int64)
for i in range(200):
 W=apply(V);mx=W.max();V=(Q*W+mx-1)//mx
W=apply(V);ratio=W[unit]/(B*V[unit]);c=int(np.ceil(ratio.max()*100000))
assert np.all(100000*W[unit]<=c*B*V[unit])
print('CERT',h,A,B,c,int(V[unit].min()),int(V[unit].max()),int((c*B*V[unit]-100000*W[unit]).min()),'float',c/100000/(A/B)**(4/7),c/100000/(A/B)**.63,flush=True)
if (h,A,B)==(13,3,2):
 assert c==153470 and int(V[unit].min())==184961
 assert int((c*B*V[unit]-100000*W[unit]).min())==2718020
 assert 10000000<55*184961
 # two strict rational exponent checks
 assert 153470**7*2**4*1000**7<1218**7*3**4*100000**7
 assert 153470**100*2**63*1000**100<1189**100*3**63*100000**100
 assert 55*(53470*2+300000)<210*53470*2
 assert 769**63<2**100*256**63
 assert 1189**4<2*1000**4
 print('PASS all rational envelopes')
```

Three archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60). The recent [GLn quantile majorization law](https://github.com/eliottcassidy2000/each-problem/commit/4199eaa78c7293e62e4cc3f0cd6da97f567b4e6b) motivates keeping the full endpoint register rather than a scalar probability; no joint lattice law has been established for actual Collatz trajectories.
