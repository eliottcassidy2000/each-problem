# Exact componentwise envelope for the far-runner comb

Source: [klein S65](https://github.com/eliottcassidy2000/math/commit/3c8e0d41009c31b3b7427cee7835debb7d9e30d6). A finite speed lonely set L at positive threshold is a finite union of intervals (not literally a Cantor set). The prior uniform discrepancy bound loses their lengths. This transfer keeps them.

For a single interval I of length ell and positive integer w, write w ell=k+r with integer k>=0 and 0<=r<1. For the danger indicator D_w(t)=1[||wt||<h], with p=2h in (0,1), the exact possible range over translations of I is
    (kp+max(0,r+p−1))/w <= int_I D_w <= (kp+min(r,p))/w.
Proof: k full periods each contribute p, and the remaining circular interval length r intersects a circular danger arc of length p in an amount between max(0,r+p−1) and min(r,p). Sliding attains both extremes. Endpoints have zero measure. This also gives the sharp uniform error bound p(1-p)/w after subtracting p ell.

For L=disjoint intervals I_j, lengths ell_j, let U_w(ell) be the displayed upper endpoint. Then for any extra speeds w_i, survivor mass on each individual component is >=max(0,ell_j−sum_i U_{w_i}(ell_j)). Sum these lower bounds. This is at least as strong as the earlier summed signed bound, and can be strict when a short component has negative lower bound but a longer one survives. It is sharper than using just total number of components and w_i; no numerical quadrature is necessary. For a single added speed, the condition w ell>p suffices whenever ell is one component: if k>=1 then U_w<ell for p<1, and if k=0 then r>p by hypothesis. The threshold is sharp for arbitrary interval placement: an interval of length <=p/w can lie wholly in one danger tooth.

For example p=1/7, w=100 and ell=1/500 gives exact U=1/700 (rather than p ell+6/(49w)=37/24500), so at least 1/1750 survives independent of phase. A far runner can dodge all named rational probes and yet cannot cover this continuum interval. This does not bound the joint multi-far correlations when all componentwise bounds vanish, nor show every beater of the proposed construction contains its particular core.

Related [13-comb Eisenstein resonance](https://github.com/eliottcassidy2000/math/commit/3165f8e27fcdb9bf74c2601c642dac07e1a6c6d2).