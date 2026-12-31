# Exact mixed-bank skew lifts at all odd heights and for at least three even-height banks

Start with a transitive base on t>=2 labels. At height h give distinct base labels sets C_i of sheets in F_2^h. Require cross-orthogonality x·y=0 for every x in C_i, y in C_j, i≠j, and require each sheet bank to induce a transitive subtournament. Thus the base arcs stay fixed and the lifted banks concatenate transitively. The pair-dot rule comes from the sign of the bottom-bottom tile in [skew doubling](https://github.com/eliottcassidy2000/proven-conjectures/commit/2b8fd7e53dd197612aa9905a5996b3eb26f11a3a). The bank constraint is stronger than merely asking that an arbitrary induced set be transitive.

Put S=2^a. The exact optimum is (t+1)S at every odd height h=2a+1. At every even height h=2a, for t>=3 the exact optimum is tS and equality requires a single common full-dimensional isotropic bank of size S. The only even-height two-bank case not handled by this argument has bank span dimensions (a+1,a−1), up to interchange.

## Two bounds

Write L_i=span(C_i). Nondegeneracy of ambient dot product gives dim L_j<=h−dim L_i for every j≠i. Also any individual bank is a transitive set inside the singleton skew-doubling tower. For its sign-skew matrix S_h the exact square recurrence is S_(h+1)^2=diag(2 S_h^2−I,2 S_h^2−I); from S_0=(0), the norm is sqrt(2^h−1). A transitive tournament of order b has skew norm cot(pi/(2b)). To see this, along the eigenvector consecutive coordinates have ratio (lambda−1)/(lambda+1), and the endpoint equation forces its b-th power to be −1. Thus compression gives b<=pi/(2 arcsin(2^(−h/2)))<(pi/2)2^(h/2), except the trivial h=0 case can also be checked directly.

## Odd height

If every size <=S, total <=tS. Otherwise choose a bank with size >S, so dim L_i>=a+1. If dim=a+1, this bank has at most 2S and each other bank at most S. If dim>=a+2, each other bank has size at most S/2 and the large bank has size <pi S/sqrt(2). So total is <[pi/sqrt(2)+(t−1)/2]S <(t+1)S for every t>=2. This proves the upper. For equality construction put a common paired-bit isotropic code of size S on the high 2a bits. Give one base label both low-bit sheets and the rest only the zero low-bit sheet. Cross products are all zero. The chosen bank is a two-chain lifted by the high isotropic code, which preserves both low-bit chain order and transitivity of its own fibers; the other banks are transitive isotropic fibers.

For t>=3, equality necessarily has one full (a+1)-space L and the other banks all equal to its full orthogonal complement L^perp. Two of these smaller banks force L^perp isotropic. This is a necessary geometric description, not an assertion that every such L has the transitive internal orientation.

## Even height

If some bank exceeds S then its span has dimension >=a+1, so all other sizes are at most S/2. The total is then <[pi/2+(t−1)/2]S<tS when t>=3. Otherwise all are <=S. For equality take one common paired-bit isotropic code. Conversely equality forces every size S and every span dimension a: a larger span would bound the other sizes by S/2. Thus every bank is its whole span. With t>=3, L_2 and L_3 must both equal L_1^perp, so L_1^perp is isotropic and equals L_1. All banks coincide. For t=2, if the large bank's span dimension >=a+2 or the other span dimension <=a−2, the upper is <(pi/2+1/4)S<2S. The one untreated dimension pair is as stated. The result does not determine the entire skew-doubling tower's unrestricted transitive height.

Archive parallels: [shifted characteristic radical splitting](https://github.com/eliottcassidy2000/math/commit/8c9ba6b699a12b4072bc2e6ef3bba8627f7c9131) separates a common isotropic radical from an orthogonal complement; [crown parity staircase](https://github.com/eliottcassidy2000/math/commit/e3fd249376b7ced18cb232d0e5ed6cca9b7b9b73) keeps integer dimension thresholds instead of optimizing a continuous width; [transitive Galois-compressed spectral observers](https://github.com/eliottcassidy2000/math/commit/779b8b8d18716a6fde033789616d0ad6bd2ea075) uses a transitive skew normal form for a different observation problem.
