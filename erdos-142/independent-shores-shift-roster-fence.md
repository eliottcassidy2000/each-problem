# Erdős 142: extremal independent shores have sparse rosters of low-repair shifts

This follows the [independent-shore correction](https://github.com/eliottcassidy2000/each-problem/commit/f9aefe897c132934d99b6e2b340038cd6cd19cc8), which identifies a genuine obstruction at a single shift. The obstruction cannot repeat freely over many shifts for a *fixed* pair of shores.

Let A,B be AP-free subsets of [0,m) each of size s=r(m), and let ν_h be the maximum number of disjoint 3-APs in A∪(B+h). For any integer W>0 and any W-term nonconstant arithmetic progression P of positive shifts h≤floor((m+1)/3), one has
  sum over h in P of max(0, s/2−3ν_h) ≤ s r(W).
Consequently at most floor(r(W)/(1/2−3η)) shifts in P can satisfy ν_h≤ηs for 0≤η<1/6. For zero repair this is at most 2r(W). Globally within that window the number of zero-repair positive shifts is at most 2s. These bounds are uniform in the two shapes.

Proof. A maximal packing leaves an AP-free remainder. As r(m+h)≤3s/2 (the short translate packing argument), with t_h=|A∩(B+h)| we get 3ν_h≥2s−t_h−r(m+h)≥s/2−t_h. For each b∈B, the set of h∈P with b+h∈A pulls back to an AP-free subset of the W progression indices, hence has size at most r(W). Double count each hit (b,h), giving the weighted bound. Without restricting to a progression, the sum over shifts of t_h is at most s², giving the global zero-repair count.

Two further sharp *overlap thresholds* (not claims of sharp extremal constants): if t_h>3s/4, at most one such shift can exist globally, since two hit subsets of B would intersect in more than s/2 elements, giving more than s/2 pairs at one fixed nonzero distance in A. Such pairs must be a matching in an AP-free set, impossible. The shifts with t_h>2s/3 are 3-AP-free: three hit subsets in an AP of shifts would have total complement smaller than s, so a single b witnesses a forbidden AP in A.

The shift bank is measured with A and B held fixed. The result does not constrain a different pair at each shift and gives no signed power mean. [Dossier issue](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
