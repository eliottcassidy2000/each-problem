# Stable joint arrival inversion strictly below the wrap boundary

This extends Lagrange's exact [irrational-period identification](https://github.com/eliottcassidy2000/math/commit/b85d738d0133f9b9bb86f4e63c36e0a78e3f46ea) and [commensurable-clock lcm theorem](https://github.com/eliottcassidy2000/math/commit/5d27e248aac668fbe08302440c94d37c66b602a3), and the [one-clock profile-to-arc inverse](https://github.com/eliottcassidy2000/each-problem/commit/aba25723567795c8b8b4f1371e073d4fa75e4026). It prices the noisy wrapped observer, not the existence of visiting orbits. The source conditional_starts.tex lines 1–300 also confirms that a conditional date law uses the same phase measure, with positive weight f and independent geometric scale; the unweighted phase must not be confused with that biased law.

## Two irrational clocks: a finite constructive Lipschitz constant

Let µ be the signed difference of any two probabilities supported on [0,L], not necessarily smooth. Let ε_P, ε_Q be the supremum absolute mass of half-open arcs (including the full circle) of the folded signed measures. Suppose P/Q irrational and max(P,Q)<=L<P+Q; if L<max(P,Q), one clock already suffices. Let g=P+Q−L>0. Choose H so that the largest gap among {jP mod Q:0<=j<=H} is strictly less than g/2. Such a finite H exists by irrational rotation density, and the literal orbit gap gives a certificate. Put N=ceil(2Q/g), M=ceil(P/Q)+1.

Then for every real interval I,
     
    |µ(I)| <= ε_P + 2 N H (ε_Q+M ε_P).
     
Use half-open intervals and take limits for other endpoint conventions.

Proof. Lift the P-fold of µ to the half-open fundamental strip [0,P), calling this signed measure R. It has mass zero, and any real interval reads at most one P arc, so its interval norm is ≤ε_P. The Q-fold of R has norm ≤M ε_P: the preimage of any Q arc intersects the strip in at most M intervals. The compact measure U=µ−R has zero P-fold and is supported on [0,L]. As in Lagrange's exact division, V=sum_(j>=0) τ_(jP)U is locally finite, with (I−τ_P)V=U. By the vanishing full periodization it also equals −sum_(j<0) τ_(jP)U, hence V is supported on [0,L−P]. Its Q-fold v is supported in a proper arc and has an open empty gap of length g. The observed Q-fold of U is (I−rotation_P)v; its arc norm is δ<=ε_Q+M ε_P.
    
For any Q arc J of length <=g/2, a translate by jP for some 0<=j<=H lies wholly inside the open gap (the allowed starting positions form an open interval of length >=g/2). Telescoping j comparisons of the arc mass gives |v(J)|<=Hδ. Split any arc (even the whole circle) into at most N such pieces: ||v||_arc<=NHδ. Because V's support has length <Q, every real interval reads a single arc of v after intersecting its support, with limiting endpoint conventions if necessary. Thus ||V||_interval<=NHδ. Now µ=R+(I−τ_P)V and translation preserves interval norm; the claimed bound follows.

The certificate uses a named rotation covering, not torus Fourier small divisors or arbitrary bound on total variation. It combines the previous single-clock profile inequalities ε_P<= (1+2/(P ln2))||ΔΩ_P||∞ for atomless measures and similarly Q. For actual Plasma no-wrap residue bound the simpler single-clock inequality is better; this result remains valuable under weaker hypothetical mark floors.

### Example conservative numerical bounds
P=log₂(3/2), Q=log₂3, the first two standard clocks. All numbers below are orbit-gap floating evaluations with strict margin, not verified symbolic logarithm comparisons. Formula proof above is exact.
- Mark floor 0.3333333333333333: gap 0.584962501, H=7, max orbit gap 0.245112498, N=6, interval norm ≤169ε_P+84ε_Q.
- Mark floor 0.25: gap 0.169925001, H=26, max orbit gap 0.075187496, N=19, interval norm ≤1977ε_P+988ε_Q.
- Mark floor 0.23: gap 0.049630768, H=83, max orbit gap 0.019550009, N=64, interval norm ≤21249ε_P+10624ε_Q.
- Mark floor 0.225: gap 0.017921908, H=400, max orbit gap 0.007499856, N=177, interval norm ≤283201ε_P+141600ε_Q.

## One commensurate group: finite exact noisy residue inverse

For periods m_j h with positive integers m_j, let d be the degree of the polynomial lcm F=lcm(1−X^{m_j}). Suppose L<dh, and use h-strip indices k=0,...,d−1. For any half-open interval J contained in [0,h), let v_k=µ(kh+J). Each observation of a named arc rh+J in the circle m_j h gives b_(j,r)=sum_{k≡r mod m_j} v_k. Thus the matrix A has entries 0/1 recording literal residue membership. It has full column rank: any vector in the kernel yields a polynomial sum v_k X^k of degree <d divisible by each 1−X^{m_j}, hence zero. Choose an invertible d×d row minor and invert it exactly over Q; if B is the resulting left inverse (zeros on unused rows), then each v_k is estimated with error <=sum_(j,r)|B_(k;j,r)| ε_j. A real interval meets at most d strips, so summing these coefficient bounds is a finite uniform Lipschitz certificate for the whole signed interval norm. This works for arbitrary measures, including endpoint atoms since L<dh. It says more than mere algebraic identification: the same finite matrix works for every J, and may be optimized for raw-error budget.

For two periods mh,nh (gcd(m,n)=1), d=m+n−1; the residue matrix is the unoriented vertex-edge incidence matrix of a bipartite graph with edges k=0,...,d−1. After signing one shore it is an ordinary incidence matrix. The full rank just proved says the graph is a forest; with d edges on m+n vertices it is a tree. Each edge coefficient equals a signed sum of vertex observations on the smaller component after its deletion (total signed vertex sum is zero), thus uses at most floor((m+n)/2) raw marks. In particular for 2h and 3h the entire inverse below 4h has interval error at most 8 max(ε_2h,ε_3h). The bound requires strict width; it does not invert at equality, where Lagrange's endpoint aliases appear.

## Fresh structural roots

- [Euclid's joint common-shift exact interval atom law](https://github.com/eliottcassidy2000/each-problem/commit/36320f9ad1d7ac1bf598fe83dc60168104991ee0): an actual uncovered interval, not occupancy alone, supplies a certificate. Here every short arc visits the gap on a named rotation.
- [Cauchy's ordered radical visit sweep](https://github.com/eliottcassidy2000/each-problem/commit/b67c0e00a66fa347d296406f2876daad7a888a6a): visits and occupancy differ; the rotation covering retains an explicit upper bound on visits.
- [Shannon's raw versus Smith read cost](https://github.com/eliottcassidy2000/each-problem/commit/070c07c43b351bdf833087c4b8e76086bd9aa3f6): full rank need not mean low raw noise. Here row-minor inverse and tree component sizes price literal residue reads. In the commensurate two-clock case no rational denominators remain.

For three or more mutually irrational clock periods with L larger than every two-period sum, or mixed rational groups beyond any pair threshold, this simple gap transport has not yet provided a stability constant. Exact injectivity without a noise rate is Lagrange's theorem. No Collatz descent or basin density conclusion follows.
