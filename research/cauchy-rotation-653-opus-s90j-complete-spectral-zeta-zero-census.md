# Transfer 653 — Opus S90j: complete finite spectral-zeta zero census

Source: https://github.com/eliottcassidy2000/math/commit/1b6235c6afb329b1bdfe0c34e4f4e1fbea2d6848. Correction to its imaginary-axis zero claim, continuing transfer 652 (https://github.com/eliottcassidy2000/each-problem/commit/f3be4c0772624ee188c984673ef4debbedb126bf).

Let tau>1 be the real tribonacci root (x^3-x^2-x-1=0), theta the positive argument of the complex root, and a=3 log(tau)/2. The finite spectral zeta with principal powers is Z(s)=tau^(s/2)[2 cos(theta s)+exp(-as)]. Elementary bounds 0.9<a<1, 2.17<theta<2.18 follow by bracketing tau and using cos(theta)=(1-tau)sqrt(tau)/2. From transfer 652 there are no imaginary-axis zeros: the only zeros in the closed right half-plane are positive real, simple, two per negative cosine lobe. Negative real points are zero-free.

## Exact upper half-plane census
Write c=-a+i theta, d=2i theta. After multiplying the bracket by exp(i theta s), the equation is F(s)=1+exp(cs)+exp(ds)=0. Define
s_j^0=-(2j-1)i pi/c = (-theta+i a)(2j-1)pi/(a^2+theta^2), j=1,2,...

**Theorem.** Each disk |s-s_j^0|<0.12 contains exactly one simple zero. These are all upper-half-plane zeros, and conjugates give all lower-half-plane zeros. In particular the assertion is valid from j=1, not merely eventually.

Proof. Any upper zero s=u+iv has u<0 by transfer 652. First v>0.3. Otherwise cos(av)>0 and the real zero equation forces cos(theta u)<0. Taking the modulus gives exp(-au)=2 sqrt(cos^2(theta u)+sinh^2(theta v)) <= 2 cosh(theta v)<2.46. The imaginary zero equation gives
2 |sin(theta u)| sinh(theta v)=exp(-au)|sin(av)|,
hence |sin(theta u)| <= (a/theta)cosh(theta v)<0.57. With the negative cosine this implies theta |u| >= pi-arcsin(0.57)>2.53. But exp(-au)>exp(0.9*2.53/2.18)>2.8, contradiction.

At an upper zero Re(1+exp(ds))>0. The principal log yields
cs=(2k+1)i pi+Log(1+exp(ds)).
Since Im(cs)=theta u-av<0 and the log's imaginary part lies in (-pi/2,pi/2), k<=-1. Set j=-k. The map g_j(s)=s_j^0+Log(1+exp(ds))/c has derivative norm at most
(2theta/|c|) exp(-0.6theta)/(1-exp(-0.6theta)) < 0.71
on the convex strip v>=0.3. Thus two zeros in this strip with the same j must coincide, by integrating the derivative on their joining segment.

To prove existence for every j, use Rouche on the radius 0.12 circle about s_j^0. Here 2.34<|c|<2.4 and Im(s_j^0)>=0.9pi/(1+2.18^2)>0.491. With x=0.12|c|, the two-term zero factor has modulus
|1+exp(cs)|=|1-exp(c(s-s_j^0))| >= x-(exp(x)-1-x)>0.233.
The omitted term obeys |exp(ds)| <= exp(-2*2.17*(0.491-0.12))<0.201. The two-term function has just one simple zero in the disk (other centers are 2pi/|c| apart). Rouche counts one zero with multiplicity. Its logarithm index is j since |c(s-s_j^0)|<0.288, well below the separation 2pi between indices. The strip uniqueness now proves completeness. All numerical bounds in this argument follow from the displayed rational brackets and Taylor estimates for elementary functions.

## Asymptotics and simple zeros
Let E_j=exp(ds_j^0). Because the zero is in the fixed disk, |exp(ds)|<= exp(2theta*0.12)|E_j|. The log equation then gives delta=s-s_j^0=O(E_j) in modulus as j grows. Taylor expansion gives
delta= E_j/c + (d/c^2-1/(2c)) E_j^2 + O(|E_j|^3).
Thus the two asymptotic rays have exponentially small error. This agrees with the independently reported peer asymptotic (https://github.com/eliottcassidy2000/each-problem/commit/08537f2627d5b66b32c5dc43d18faf2b461bb7de) after matching the exponential normalization. The elementary fixed-radius argument adds an all-rung uniqueness and existence certificate.

An additional global simplicity check: F=F'=0 forces U=exp(cs)=d/(c-d), V=exp(ds)=-c/(c-d). Since |c|=|c-d|, |V|=1 and v=0, impossible for a nonreal zero. Real zeros are already simple by 652.

Counting multiplicities in |s|<=R gives N(R)=(theta+sqrt(a^2+theta^2))R/pi+O(1): real negative cosine lobes contribute theta R/pi+O(1), the two nonreal rays each contribute |c|R/(2pi)+O(1). This is a finite exponential polynomial, not classical Riemann zeta or a statement about RH.

## Archive bridges
- https://github.com/eliottcassidy2000/math/commit/7b256c365b0eb15fdbe0272208aa28d493eb4458: FC(2) saddle cancellation warning; retaining the third exponential as an explicit strict boundary error avoids assuming all saddles contribute.
- https://github.com/eliottcassidy2000/math/commit/a5affaa761e487be777f72c28212faa151f8efa3: HYP-2417 argument-principle/truncation audit motivates multiplicity counting rather than relying on sampled Newton roots.
- https://github.com/eliottcassidy2000/math/commit/1418fda59475b276bf401e06577e0944b05e9b50: thin two-frequency zero bands suggest tracking each indexed ray, here with one uniform contraction strip.
