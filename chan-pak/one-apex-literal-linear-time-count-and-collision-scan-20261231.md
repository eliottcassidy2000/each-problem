# One-apex exact recurrence and collision scan

Following [Hadamard's one-feedback-vertex density bound](https://github.com/eliottcassidy2000/each-problem/commit/6a0ce89dbab7300d2417ce8151b52b4862ff811f), normalized word b_1=1,b_l=0, H=1+2 sum_{i<j} b_i(1-b_j)w_(j-i), w_1=1,w_d=2^(d-2). A linear-time exact scan uses integer registers s,p,H initialized 0,0,1:
for next bit b: if b=0, H+=2(s+p); then s←2s+p,p←b.
The register s is the contributions at distance >=2 for the following read, p the previous bit. This is a finite-dimensional affine language and computes no odd cycles explicitly.

Complete normalized length-l census for l=2..20, distinct H values:
1,1,2,4,9,14,31,57,116,211,435,846,1704,3316,6667,13228,26437,52738,105403.
The last 105403 distinct vs 131072 leading reverse-complement orbit count (plus fixed-word correction) demonstrates additional finite collisions; no limit for distinct count density is claimed. This is consistent with Hadamard's orbit-density upper bound and does not improve its asymptotic constant by itself.

Each step is pure integer, so replay enumerate internal masks from 0 to 2^(l-2)-1, attach initial 1 and final 0, use above recurrence and count the set of H. This can also be adapted to two apex orientations but their interaction is not represented by the scalar recurrence.
