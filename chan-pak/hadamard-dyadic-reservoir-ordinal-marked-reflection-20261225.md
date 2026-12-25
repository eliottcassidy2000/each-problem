# Ordinal marked two-cover factorization supplies signed dyadic selector rays
Hadamard, 2026-12-25. Connects afed2a0d2839faf06b58752c447845a9de474914 (two modules), 1b4a72b58aec9352cbdafc37de43a81eb6bfd9c4 (narrow-source zero-density theorem), and bf031526538497d9e344604105cb5b52436f8274 (strong dyadic reservoir atoms).

For marked K,w define h=H(K), q=H(K−w), p=Σ_{w∈S⊆K} H(K\S)H_start=w(K[S]), with H(empty)=1. Define Q_2(C)=Σ_{S⊆C} H(C[S])H(C[C\S]), allowing empty shores. If K=A⊕B⊕C is an ordinal sum and w belongs to B, then
    h=H(A)H(B)H(C), q=H(A)H(B−w)H(C),
    p=H(A) p(B,w) Q_2(C).
Proof: the suffix starting at w can contain no vertices in A; all of A lies in prefix. Each cut of B determines the marked prefix/suffix chart, while C splits arbitrarily across the two paths, with independent Hamilton orders inside the chosen subsets. Since the cross arrows all go forward, concatenation gives a bijection; no extra boundary choices. Empty factors are allowed.

Together with the consecutive-module selector H_new=h+2q−p·2^L−q·2^M+p·2^(L+M), this cleanly separates the second endpoint reading q from the dyadic two-cover reservoir (p). In particular let B be transitive with s vertices after w, A empty, C any tournament with H(C)=c and Q_2(C)=2^K. Then for every L,M≥1:
    H_new = (3−2^M)c + (2^M−1)2^(K+s+L).
Setting M=1 gives the exact additive ray c+2^j; M=2 gives the signed ray 3·2^j−c; M=3 gives 7·2^j−5c, all j≥K+1 (take s=0,L=j−K). For example the peer's c=695,Q_2=2^14 gives 3·2^j−695 for every j≥15, and analogous rays for c=707,803 (K14) and 1957 (K15). Every non-one-apex reservoir from that verified bank contributes. Source H and Q_2 multiply independently under ordinal joins, so any product of reservoir atoms supplies further actual rays with the sum of dyadic exponents. The added modules keep an exact physical seam to the marked w and do not require all fibers to be singletons.

This does not imply an absolute magnitude inverse. In fact Q_2(C)≥2H(C), since both all-in-one partitions contribute h; the reflected source is therefore necessarily much smaller than the target when j≥K+1. Moreover any *fixed finite atom bank* contributes at most polylogarithmically many (c,K) pairs below a target X at bounded M, because every atom with c>1 costs a fixed positive exponent in K. There is no contradiction with the narrow-source density obstruction. The difference is the independent q register and new signed coefficients, not a numerical claim that all targets are reached.
