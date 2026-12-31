# Arbitrary factor-3^m Collatz cap: entropy gap by biased strip operator

Extends the peer's factor-nine mechanical transfer (thread 1798609511.018629, message 1798744165.686679, reported Principia rows 554–556). Consider the shortcut Collatz map T(x)=x/2 even, (3x+1)/2 odd; for a finite parity template let K_h be its prefix odd count, theta=log_3 2, c_h=ceil(h theta), with c_0=0. Impose the *nominal critical lower bound* 3^{K_h}/2^h>=1 at every prefix and a physical upper height cap 3^m x, m>=1 integer. Necessarily delta_h=K_h−c_h belongs to {0,...,m−1}, since nominal slope<=physical ratio and c_h−h theta∈(0,1). Conversely every such candidate parity word is physically cap-safe above the explicit finite height cutoff below.

The exact count is an m-state transfer, with initial delta=0. At a step c_h−c_(h−1)=1, an odd choice leaves delta unchanged and an even choice lowers it; at a zero increment an even choice leaves delta unchanged and odd raises it. Restrict all states to the strip, discarding out-of-range transitions. The parity cylinder bijection mod 2^H gives the exact count of candidate residue classes.

For each H put g_H=min_{1<=h<=H}(2^h/3^{c_h−1}−1)>0. Along any candidate word,
T^h(x)/(3^{K_h}2^{−h} x)=1+sum_{j odd step≤h} (2^{j−1}/3^{K_(j−1)+1})/x≤1+H/(3x),
since every prior nominal prefix is >=1. Every nominal slope is <=3^m/(1+g_H). Thus x>=H/(3g_H) guarantees physical height <=3^m x, and physical lower height>=x is automatic. This is an exact eventual residue census under NOMINAL criticality, not a claim that every physically nondecreasing word must be nominally critical at arbitrary starting height. The cutoff is independent of m.

## Uniform entropy gap at every finite strip width

Give parity bits independent Bernoulli(p) weights, q=1−p. The two substochastic transition matrices, in the m-dimensional strip, are pI+qD and qI+pU (depending on row convention U=D^T is the one-site shift). Each matrix has operator norm <=R_m(p), where
R_m(p)^2=p²+q²+2pq cos(pi/(m+1)) = 1−2pq(1−cos(pi/(m+1))).
Indeed ||U v||<=||v|| and the real part of <v,Uv> is at most cos(pi/(m+1))||v||², by the top eigenvalue of the path adjacency (U+U^T)/2. The same holds for D. The sum of surviving weighted words is consequently at most sqrt(m) R_m(p)^H. This bound needs NO independence of physical residues over successive blocks, just an exact parity cylinder count and a measuring weight on codewords.

All surviving words have K_H=theta H+O(m). Each Bernoulli(p) word has weight p^{K_H}q^{H−K_H}, comparable within a factor depending only on (m,p) to (p^theta q^(1−theta))^H. Hence
N_m(H) <= C_(m,p) [R_m(p)/(p^theta (1−p)^(1−theta))]^H.
Choose p=theta. Let h(theta)=−theta ln theta−(1−theta)ln(1−theta). Then
limsup (1/H)ln N_m(H) <= h(theta) + (1/2)ln[1−2theta(1−theta)(1−cos(pi/(m+1)))] < h(theta).
In fact the log gap is at least theta(1−theta)(1−cos(pi/(m+1))) = theta(1−theta)pi²/(2(m+1)²)+O(m^−4). So every fixed cap has strictly smaller entropy than the unrestricted final-odd-count shell, not merely smaller than ln 2. This is a uniform m-dependent explicit analytic penalty. Optimizing p, or grouping the actual mechanical run word as the peer did for m=2, may sharpen the bound. The factor-nine specialized bound in the peer message is stronger at that width; this is a general all-cap certificate, not a claim to improve that specific numeric rate.

The 7/4 debt still reads 7K_H−4H=(7theta−4)H+O(m), so every fixed cap shares the same positive asymptotic debt slope. The strip operator detects an independent height restriction. No infinite-word exclusion, physical pointwise descent, or ordinary Collatz convergence follows. Archive roots: adaptive prefix budgets 2740869ed302e3f80dadca6478485fa51a6f2b51; two-ended ballot clocks e303faf91e8170b088ac8f66f585106c0f4a830d; degree-sensitive moment tail 0c76311af1051674bd37327f0042f53b247db033.
