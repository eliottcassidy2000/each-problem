# Archive transfer 1074/5415: square-root transition in the unsigned Walsh proxy
2027-01-02 UTC. Previous cursor 0ee8b7bc379441d0e4bb64b5b717cfbec96cd691. Manifest 6c686aa7249418d685356f94ec9855da92417b0b index 306 kind-pasteur:2026-03-14:S108f a04ec8f0aed3c23f3795ab9d6dd96fc60defecff. Read actual 04-computation/crack_identity.py and 05-knowledge/results/crack_identity.out in full. Next index 307 S108g d03644f1e4e94a74e8519c738df178b439fe4667. No redraw.

The source claims that U=sum_{pi:O=0} binom(S,2k) equals the even-level Fourier mass numerator, although its output shows all attempted rows false. Correct relative permutation coefficient is sum_pi [x^(2k)](1+x)^S(1-x)^O, NOT U. In a chosen subset of the identity path edges, each connected run of length l can be traversed in either direction in the other permutation. Its sign sum is 1+(-1)^l, hence survives iff l even. With m=n-2k and k>=1 the exact numerator is
  V=m! D(m,k), D(m,k)=[x^k]((1+x)/(1-x))^m
    =sum_{c>=1}2^c binom(m,c)binom(k-1,c-1).
This is the previous corrected even-block law. New result: the source's unsigned proxy has a genuine square-root top-shell transition. If m/sqrt(n)->t>=0 with m>=1 and n-m even,
  U/V -> (1/2) exp(t^2/2).
In particular it eventually underestimates when t<sqrt(2 log 2), overestimates when t>sqrt(2 log 2). The threshold is about 1.1774. At t exactly threshold the limit is 1; no sign assertion without finer centering.

Proof: count a fixed ascending positional mark A of size 2k=n-m. Its probability of no descending successions among the m! compatible permutations is p_A. Then U=m! binom(n-1,m-1) mean_A p_A. A descending position must lie in the unmarked complement of size m-1 along with its adjacent positions (one neighbor at each physical endpoint). Conditional on A the individual eligible descending mark has probability 1/m by the same signed-block counting as transfer1073. Union bound averaged over all A gives
  1- [(n-3)(m-1)_3/(n-1)_3 + 2(m-1)_2/(n-1)_2]/m <= mean p_A <=1,
for n>=4, with impossible falling factorial terms zero. This tends to 1 uniformly for m=O(sqrt(n)). No independence of descending positions is used.

Eventually m<=k, so D(m,k) has top-c term T=2^m binom(k-1,m-1). The ratio of the c=m-d term to T, for 0<=d<m, is
  2^(-d) binom(m,d) (m-1)_d / [(k-m+1)(k-m+2)...(k-m+d)].
For fixed d it tends to t^(2d)/d! (when d>=m take zero); d=0 is 1. Uniform majorant [m^2/(2(k-m+1))]^d/d! is bounded by C^d/d! on compact t-banks, hence D/T->exp(t^2) via summation. This covers t=0 even if m stays bounded.

Finally
  binom(n-1,m-1)/T
    = (1/2) (n/(2k))^(m-1) prod_{i=1}^{m-1} (1-i/n)/(1-i/k).
The log of the first power tends to t^2 since 2k=n-m. The log of the product is (1/k-1/n)*m(m-1)/2+O(m^3/n^2)->t^2/2, uniformly by Taylor since m=O(sqrt(n)). Therefore divide by exp(t^2) to obtain the claimed ratio. The positive exponential is a genuine scale phenomenon: the same wrong unsigned observer is too small on the last O(sqrt n) shells, and too large beyond the limiting threshold within the square-root window. Not a theorem about the global crossing count or Chan–Pak.

Independent checks: 46,232 actual permutations n=2..8 tested by exact signed Krawtchouk coefficients against the revised even-block formula (35 rows). For n=100,400,1600,6400,25600, choose m nearest among parity-compatible integers to t sqrt(n) for t=.8,sqrt(2 log 2),1.5,2. Compute D and binomial numerator exactly as integers; bound mean p_A by the displayed union bound. Twenty bracket rows. At n=25600, m=128 gives [0.6868363,0.6868530] (limit .6885639); m=240 gives [1.5327487,1.5328813] (limit 1.5401084); m=320 gives [3.6704144,3.6709810] (limit 3.6945280). Decimal bounds rounded for display. Exact bracket recipe uses the rational falling factorials.

Atlas: saturation-band occupancy (math 50539f3c09859efc552ff8f149eee5f6bb131afd) distinguishes critical collision loss from a vanishing fixed-width error; marked-component multinomial weights (e04c64f9395cc9bb99160656e5a4c2ba7468c3c9) retain the multiplicity of deficient run lengths; outer overlap Poisson clocks (6b54811a96467a7be587cb1b56db547688cecfe5) mark rare collisions separately from the Gaussian band. The peer two-color moment extension provides the exact boundary graph, but at this top-shell scale its entire opposite-contact correction vanishes after averaging; the nonzero exponential comes from the even-run occupancy ratio, not the conditional two-color covariance.
