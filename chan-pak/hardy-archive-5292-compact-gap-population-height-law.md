# S243: exact asymptotic population of the compact strong deletion pairs

Source [S243](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S243.md), THM-5112. It constructs one actual strong deletion pair for every half-gap N, with (H_L,H_R)=(2N+D,4N+D), 1<=D<=N. Use precisely its unique preword from U=2, D=1, E=0; do not treat all realizations as uniform.

## Digit reversal and population law
At depth k let b_i=1 for Z,0 for O (i=1..k), N=2^(k+1)-m, m=sum b_i 2^(k-i), and R=sum b_i 2^(-(k-i+1)). Then R is the reversed-bit fraction of the k-bit m (leading zeros retained).
The source transitions give U_i=2U_(i-1)-b_i, E_i=b_i, D_i=D_(i-1)+b_i(U_(i-1)-E_(i-1)). From U recursion,
U_(i-1)=N/2^(k-i+1)+theta_i, 0<=theta_i<1. Therefore
```
D=N R+1+sum_i b_i(theta_i-b_(i-1)), b_0=0,
|D-NR|<=k+1.
```
This is the exact separation of gap magnitude from forward/reversed phase. For N=2^k+1,...,2^(k+1) the m run over the entire binary bank. Prefix bits determine normalized N/2^k; suffix bits determine R. Splitting at floor(k/2) gives a rectangular net, with one word per cell and each side O(2^(-k/2)); the correction to D/N is O(k 2^-k).

Consequently, for fixed intervals I,J in [0,1] and x>0, the count of N<=x with D/N in J is x|J|+O(sqrt(x)+log^2(x)); more generally the empirical law of (N/x,D/N) for N<=x tends to independent uniforms. Proof: in each binary bank or truncated bank count the net cells entirely inside the rectangle; only O(2^(k/2)+k) cells intersect its sides or the D/N correction strip. Sum the geometric error over banks. Same argument works for the monotone height boundary N(c+D/N)<=x, c fixed positive, restricted additionally by D/N in any fixed interval. For each bank the curve intersects only O(2^(k/2)) cells (sum horizontal and vertical grid crossings). Integrating in N then summing gives
```
#{N: (cN+D)<=x, D/N in [a,b]}
  = x log((c+b)/(c+a)) + O_c(sqrt(x)+log^2(x)).
```
The exceptional N=1 is O(1), and c=2,4 apply to the actual lower and upper count, respectively.

Thus lower-height population is x log(3/2) and upper-height population x log(5/4), each with the above error. These count distinct gap-indexed pairs, NOT distinct endpoint values: N=7,8 both give upper H=33. Actual upper-height biased margin D/N has density (4+t)^-1/log(5/4) on t in [0,1]; by contrast uniform N-cutoff has uniform t. The gap-to-total ratio 2/(4+t) inherits that bias. This is an exact restricted population law, not prime probabilities or a density lower bound for the full spectrum.

## Replay
524,287 exact state/bit-reversal error comparisons for N=2..2^19. Compute inverse word via U->ceil(U/2), b=U mod2; replay forward states, retaining leading zeros. Check integer |D*2^k-N*rev(m)| <= (k+1)2^k. Direct dyadic height census e.g. x=524288: 212595 lower-index pairs, 116998 upper-index pairs (ratios .405493 and .223156, near log(3/2) and log(5/4)). The asymptotic error uses the exact grid argument, not curve-fitting.

## Dictionary
S237 endpoint energy and S231 protected-context multiplicity already distinguish counting words from distinct occupied counts; this is a *different actual physical deletion pair* population. S217 forward/backward binary run defect motivates using the literal reversed tape instead of an independent random coin. S241 height-phase covariance shows why height sampling must be named before local probabilities are multiplied. Parmenides' sparse Hydra condition loses Haar mass with full dimension; here net equidistribution is for a specified uniform finite-digit population and does not speak about a selected seed. Chan-Pak unrestricted target placement remains open.
