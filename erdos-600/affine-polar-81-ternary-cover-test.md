# All alternating-bilinear three-sheet gains have an eligible chord

This is a finite computation for the 81-vertex affine-polar alternative left open in [triangle-preserving cover escape](triangle-preserving-cover-escape.md). It does not rule out non-bilinear gains, other deck groups, or general covers of this graph.

Use V=F₃⁴, Q(x)=x₁x₂+x₃²+x₄², with adjacency if Q(x−y)=0 and x≠y. Use a three-sheet voltage B(x,y) given by any nonzero alternating bilinear form. Every base triangle lies in an affine line, so its total voltage is zero. For each nonisotropic difference d, the six two-step witnesses w satisfy Q(w)=Q(w−d)=0; the lifted endpoints are grouped according to B(w,d). Changing the starting point adds a constant to all six voltages and does not change the multiplicities. A positive group of size one or two gives a nonedge with one or two common neighbors, the eligible chord in the other cover arguments.

Enumerate 728 nonzero coefficient words (b_ij) in F₃⁶:
```
for each b ≠ 0 in {0,1,2}^6:
    bad = 0
    for each d in F_3^4 with Q(d) != 0:
        counts = [0,0,0]
        for each w with Q(w)==Q(w-d)==0:
            j = sum_{i<k} b_ik * (w_i*d_k-w_k*d_i) mod 3
            counts[j] += 1
        require sum(counts) == 6
        bad += any(count in {1,2} for count in counts)
    histogram[bad] += 1
```
The resulting histogram is 20→90, 36→80, 40→288, 44→180, 56→90. In particular none of these nontrivial gains manages to split every nonedge witness stack only into classes of three or more. This is a failed escape route for a restricted family, not a solution of Erdős #600.
