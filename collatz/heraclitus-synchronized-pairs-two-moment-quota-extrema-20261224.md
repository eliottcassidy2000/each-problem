# Synchronized pairs §§5–6: exact two-moment quota decoder for the one-step overlap

Read the owner's attached Le–Nguyen–Nguyen–Duong, *Synchronized pairs in the Collatz map*, SHA256 7a622fd478760c2c65de277f0149c943540361cffbfdf4dfafc92a6282d58c12, §§5–6 pp.17–22, including exact first-meeting word lists, historical zero weights, one-step comparison, stabilization, small mean group witnesses, separated pairs, and signed-excess merger accounting. The source itself states eventual finite-bank stabilization in §6.2, consistent with our earlier generalized uniform-limit result. This pass gives a new exact coarse-data decoder: the two observed moments can sometimes already force the full *minimum* quota, but can leave a large upper ambiguity.

## The exact signed residual, not two triangle inequalities

Align the source vectors by its shift S and write e_i=n_(floor(X/2))(i), n_i=(S n_Z)(i), g_i=(S g)(i). Thus e,n are known marked-label histograms and g_i is the favorable subset count, with integer 0≤g_i≤n_i. For q=17/50 let
```
b_i=e_i+q n_i,
r_i=(g_i−q n_i)_+/(1−q),
d_i=(q n_i−g_i)_+.
```
Here r is the total favorable weight in each *final* group, even though historical individual weights can differ. Then r_i d_i=0 and the source one-step identity 6.1 becomes exactly
```
C_next=||b||²+(1−q)² R+2(1−q)⟨b,r⟩−2⟨b,d⟩+||d||²,
R=||r||².
```
Since 0≤d_i≤b_i, the negative mass subtracts at least ||d||². On known positive-support region J,
⟨b,r⟩≤√(Σ_(i∈J)b_i² · R).
With only total r mass U, a different sharp support-free relaxation is
```
⟨b,r⟩ ≤ inf_(λ≥0) [λU+sqrt(R Σ_i (b_i−λ)_+²)].
```
Proof: subtract λ from the coefficients and use nonnegativity plus Cauchy–Schwarz. It is the optimum for nonnegative vectors with sum ≤U and norm²≤R: the linear-ellipsoid KKT solution is proportional to (b_i−λ)_+ at interior λ; at λ=0 or λ=max b use the boundary allocations. In particular it improves on the ordinary angle only when the actual mass or support is retained. This does not itself upper-bound R under stabilization.

## Exact integer decoder for both possible ends

Suppose we know only the aligned e and n histograms, total favorable G=sum_i g_i, and actual C_next=sum_i(e_i+g_i)². We intentionally forget WHICH labels supply the favorable residue 2 mod3. The sharp lower and upper quota R in this relaxed model are both finite integer dynamic programs.

Take arbitrary rational q=A/B in (0,1) with A,B positive integers. For each label i, choices j=0,...,n_i have moment contributions (j,(e_i+j)²) and integer quota cost (Bj−An_i)_+². The exact generating polynomial is
```
P(u,v,w)=∏_i Σ_(j=0)^n_i u^j v^((e_i+j)²) w^((Bj−An_i)_+²).
```
The smallest and largest w exponents in [u^G v^C_next] P are Q_min,Q_max, so the best possible interval from this coarse model is [Q_min,Q_max]/(B−A)². The total coefficient at w=1 counts all formal relaxed assignments. All exponents are nonnegative, so one can keep only the pair of moments as state and min/max cost and path count as payload, discarding states beyond (G,C_next). Complexity O(number of labels · (G+1)(C_next+1) · (1+max n_i)), rather than enumerating all independent counts. The exact normalizing denominator is (B−A)²=1089 for the paper's q=17/50. Extra arithmetic constraints from §5 parity lists, §13 tree flows and §§21–23 no-passing tests can restrict label menus or require a refined state. This is a sharp interval for the stated relaxation only.

The source's stabilization §6.2 gives C_next=C for all sufficiently late counterexample deadlines, and G is then also known from the marked count at X and the even population. Thus the selected target is available under the hypothetical finite bank without assuming a small R/C. Any proposed argument based only on these two moments and the ambient label histogram has to pay the exact ambiguity in this polynomial.

## Independent real deadline replays

For each pair (t,X) from the paper, iterated T(x)=x/2 if even, (3x+1)/2 if odd, keeping the odd count; retained labels with T^t x>2. Recomputed Y=floor((3X+1)/2), Z=floor(501Y/500), e,n,g and R from quotas. Then removed g entirely from each label, preserving only G and C_next, and ran the exact integer DP.

```
t X   G  C_next  actual 1089R    relaxed min   relaxed max  # assignments
14 81  18   43      8231             6021         41382       4338638626
17 67  10   18      6692             5026         17424       143000
72 199  6   19      2304             2304         19602       86
```
At t=72 the two coarse moments and actual e,n bank already force the observed *minimum* R=256/121, but allow maximum R=19602/1089=18. Thus no upper transfer from the two moments alone is possible at the observed quota level even in this small source example. These 86 are formal-count vectors, not necessarily actual prime-residue or Collatz populations. At t14,17 source arrival assumption does not hold; no convergence comparison invoked.

For the same examples, upper bounds on C_next at observed R from the simple triangle inequality versus named positive support plus negative deficit are 58.152→51.777 (actual43), 24.127→20.904 (actual18), and 23.096→20.48 (actual19). Exact signed residual equals C_next in all three. Rounded displays only; the DP and source counts use exact integers/rationals.

Reproduction pseudocode:
```
dp={(0,0):(0,0,1)}
for label i:
  new={}
  for (g,c),(lo,hi,count) in dp:
    for j in 0..min(n_i,G−g):
      c1=c+(e_i+j)^2
      if c1>C_next: continue
      cost=max(0,50*j−17*n_i)^2
      update (g+j,c1) with min(lo+cost), max(hi+cost), sum(count)
  dp=new
return dp[G,C_next]
```

## Archive transfers and remaining proof question

- [Gilbreath unknown-wheel phase chart](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/gilbreath_unknown_wheel_phases_common_proximity_chart_crossing_spans_20261214.md) preserves exact margins while selecting phase fibers; the present two moments are similar coarse constraints but allow multiple allocations.
- [Roth nine-slip table-free dyadic moment decoder](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/roth-dyadic-moment-decoder-table-free-nine-slip-threshold_20261215.md) distinguishes a prescribed moment image from literal witnesses; the source row residues are additional here.
- [Hofstadter Q weighted path moments](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/euler_erdos422_length_weighted_path_moments_diagonal_gate_20261212.md) retains physical path weights rather than applying a pointwise barrier; the signed residual similarly separates positive and negative physical components.
- [Euclid's §§21–23 audit](https://github.com/eliottcassidy2000/each-problem/commit/25ddfd6d0c2baffb847751c4843d64715ac71c5d) gives a potential way to eliminate inadmissible favorable menus. The proposed next task is to incorporate the exact first-meeting word list and residue suppliers into the same quota extrema rather than only bound the unmarked group size. The large-deadline upper bound remains open; this is not a Collatz proof.
