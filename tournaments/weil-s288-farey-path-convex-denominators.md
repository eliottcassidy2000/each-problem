# Transfer 698 (S288): Farey partner paths have convex Hamilton denominators

Source: [S288 coupled physical gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session288_twin_lengths_20261112/wildcard/PROOF.md). Chronological index 5345. The source's physical edge A->B is exactly g(h+c)-hd=1, where h=H(A), c=C2(A), g=H(B), d=C2(B). This note concerns paths in that specific gate graph.

## Exact convexity theorem
Let T_i be any finite or infinite path with physical unit edges; put h_i=H(T_i) (odd positive), c_i=C2(T_i) (even), a_i=c_i-i h_i. Then
[
a_i h_{i+1}-a_{i+1}h_i=1.
]
In particular the column vectors v_i=(a_i,h_i) and v_{i+1} form an integral unimodular basis. For every interior i there is an integer k_i with
[
v_{i+1}=k_i v_i-v_{i-1}.
]
Indeed the coefficient of v_{i-1} is -1 by the determinant. Since all h_i are positive odd, k_i=(h_{i-1}+h_{i+1})/h_i is a positive EVEN integer. Hence k_i>=2, and
[
h_{i+1}-h_i=(h_i-h_{i-1})+(k_i-2)h_i.
]
The denominators have nondecreasing even slopes. Adjacent h equal implies both h=1 by the determinant; these are precisely the transitive self loops in the source. After discarding such loops, a path can decrease and then increase, but cannot rise and then fall. An infinite nonstationary forward path must therefore eventually increase, with increments at least 2. A downward segment starting at h has length at most (h-1)/2.

## Exact limit and rationality dichotomy
Write r_i=c_i/h_i. The edge law gives r_i-i=a_i/h_i, decreasing by 1/(h_i h_{i+1}). On an infinite nonstationary forward path, choose any increasing-tail index j and d_j=h_{j+1}-h_j>=2. Convexity gives h_{i+1}-h_i>=d_j for i>=j, so
[
0<a_j/h_j-L=sum_{i>=j}1/(h_i h_{i+1})<=1/(d_j h_j),
]
where L is the finite real limit. The inequality telescopes because 1/h_i-1/h_{i+1} >= d_j/(h_i h_{i+1}). Equality holds precisely when all subsequent slopes equal d_j, i.e. all subsequent k_i=2.

If k_i>2 infinitely often, d_j tends to infinity. A rational L=p/q would have |a_j/h_j-L|>=1/(q h_j), contradicting d_j>q. Thus L is irrational.

Conversely if k_i=2 eventually then v_i is eventually affine (constant vector increment (b,d)). The limit is b/d, and gcd(b,d)=1 since det(v_i,(b,d))=1. Its reduced denominator d is even. Consequently every infinite nonstationary physical Farey path has either an irrational limiting offset or a rational one of even denominator, exactly the eventual k=2 case. This includes no claim that either kind of infinite path exists physically. The literal module order obeys |T_i|-1<=r_i by the cut injection, hence |T_i|<=i+1+r_0.

## Exact arithmetic replay
For 1000 initial odd denominators and recursively generated even k, the determinant, slope monotonicity and telescoping inequality can be checked by integer arithmetic. Illustrative seed v0=(0,1), v1=(-1,3) has det=1; k=2 forever gives v_i=(-i,2i+1), r_i-i -> -1/2. This is an arithmetic witness, NOT a physical tournament module. Nonconstant k gives increasing slopes, e.g. k=4 periodically. The theorem is entirely symbolic; no finite check replaces it.

## Scope
The result is a global necessary path obstruction from parity, not a finite-neighborhood result. It does not construct a sequence of profiles, solve Chan–Pak, or infer Hamilton numbers from arbitrary integer pairs. It connects the archive's physical Farey interface with determinant-one recurrence, parity-controlled convexity and the limiting offset versus physical state distinction.
