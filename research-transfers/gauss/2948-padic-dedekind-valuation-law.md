# S2948 — exact p-adic valuation distribution of the hexagonal defect
Source https://github.com/eliottcassidy2000/math/commit/6ebd7135d957f9d66dbf0ed9f8cd2411abf273b4. The archive's three regularization avatars do not establish a passage from a local zeta value or an eta normalization to an unrestricted Lonely Runner proof.

Take Q(n)=n²−n+1 and normalized candidate defect A(n)=n²[n/Q(n)−1/n]=n(n−1)/Q(n)=-12s(n,Q(n)), using the earlier exact hexagonal sum. For n uniform in Z_p, disregard the finitely many zeros/poles (Haar null). Then for every prime p and k>=1,
Pr(v_p(A)>=k)=2/p^k.
Proof: n(n−1) and Q(n)=n(n−1)+1 are coprime over Z_p, and 0 and 1 are disjoint simple roots of the numerator. At p=2 the k=1 probability is exactly one, as it should be.

For p>3, Pr(v_p(A)<=−k)=2/p^k when p=1 mod3, and zero otherwise: Q's roots are exactly the primitive sixth roots, simple and uniquely Hensel-lifting. At p=3 the negative mass is exactly 1/3 at valuation −1 (n=2 mod3 has Q=3 mod9), and p=2 has no negative valuation. Thus at p=7 the distribution of positive and negative valuations has exact reflection symmetry, but it is the same at *every* p=1 mod3 rather than specific to the apex. At p=7 the probability of v=0 is 3/7 and each nonzero ±k has mass 12/7^(k+1). The two residue shores for each valuation are literal distinct roots.

Along n=p^j, n→infinity in R but n→0 in Z_p, so A(n)→1 in R and 0 p-adically. Along n=a+p^j, away from a pole, limit is A(a), e.g. a=2 gives 2/3. Along Hensel sequences to sixth roots the p-adic valuation tends to −infinity. Consequently this specific arithmetic sequence has no universal p-adic regularization parallel to its real limit. At n=2p with p odd, v_p(A)=1 and Q≡1 mod p; the archimedean Euler-factor comparison zeta(-1)(1-p) vs zeta(-1) differs at every prime and is not a demonstrated cusp-form obstruction. No choice of a p-adic zeta normalization alters this elementary valuation law.
