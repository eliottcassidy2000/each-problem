# Klein S313: the run-count universality and sharp truncation transition behind Pascal/Fibonacci

Archive pass 75 (record 3786), [Klein July15 S313 Vandermonde-tail proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/03-artifacts/drafts/vandermonde-tail-polygonal-polyhedral-2026-07-15-S313.md). Preserve its key distinction: integer locker parity is true, but THM-865's divisibility tournament mod4 analogue is false. The claim of a new OEIS sequence refers to July's search, not a current inventory. New extension: a physical run interpretation gives every skew and every cap at once, and determines the sharp moving-cap entropy transition.

## One combinatorial object, arbitrary skew

For integer s>=1, tile a line of length d by ordinary unit tiles and marked length-s tiles. If s=1 the two distinguishable unit tile types give a binary word; s=2 gives monomer-dimer tilings (equivalently Fibonacci independent-set/Zeckendorf word addresses). Let R_d count maximal nonempty marked-tile runs. If there are k marked tiles and r>=1 runs, then
  N_s(d,k,r)=binom(k−1,r−1) binom(d−sk+1,r).
Proof: split k into r positive run sizes, require at least one ordinary tile between successive runs, distribute the remaining ordinary tiles into the two ends and r−1 interior gaps. The all-ordinary word contributes r=0,k=0.

Summing over k and marking r by u yields
  G_s(x,u) = (1+(u−1)x^s)/(1−x−x^s+(1−u)x^(s+1)).
The exact coefficient of u^r in this bivariate GF is, for r>=1,
  x^((s+1)r−1) / ((1−x^s)^r (1−x)^(r+1)),
with u^0=1/(1−x). In particular:
* s=1: exactly binom(d+1,2r) words in run layer r. Keeping r<=2 gives Moser's 1+C(d+1,2)+C(d+1,4).
* s=2: exactly S313's L_(r−1)(d); keeping r<=2 reconstructs D, including its quartic parity ripple.
* arbitrary s: the full count has recurrence F_s(d)=F_s(d−1)+F_s(d−s), with colored s=1 interpretation. It specializes to powers of two and Fibonacci at s=1,2.

Thus the Vandermonde layers are not just an algebraic decomposition: they count *runs*, not marked sites. Truncation D_{s,b}(d)=sum_{r<=b,k} N_s(d,k,r) has its first omitted word at d=(s+1)(b+1)−1. For fixed b>=1 the dominant pole gives
  D_{s,b}(d) ~ d^(2b)/(s^b(2b)!).
It is a quasipolynomial with period dividing s (all nontrivial s-th roots have pole order <=b; numerator may cancel). This is an exact all-cap extension of S313's quartic. It is not an enumeration of polynomially many *all* Fibonacci words.

## No holes at every fixed cap and skew

Remove the first tile of a word with <=b marked runs. If ordinary, the remainder has length d−1; if marked, length d−s. Neither increases the number of runs; the first tile also distinguishes the disjoint injections. Thus D_{s,b}(d)<=D_{s,b}(d−1)+D_{s,b}(d−s) whenever d>=s. For s>=2 and d>s the two earlier indices are distinct, so Brown's criterion holds outright; for d<=s the initial values are ones then at most two. For s=1 it follows inductively from the doubling bound and previous Brown inequalities. The cap-zero sequence is all ones. Therefore every fixed-skew, fixed-cap sequence is complete as sums of distinct indexed terms. This is existence, not uniqueness, and a rapidly changing cap can destroy Brown.

## The moving-cap transition is sharp

Let rho be the unique positive root of rho+rho^s=1; choose a uniform named tiling at length d. The marked run CGF is
  log E[e^(theta R_d)] = d log(rho/rho(e^theta)) + O(1)
locally at theta=0, where rho(u) is the positive dominant simple pole solving
  u rho(u)^(s+1) = (1−rho(u)^s)(1−rho(u)).
At u=1 all other denominator roots have strictly larger modulus (triangle inequality and unit step force equality only on the positive real ray); analytic perturbation preserves an isolated pole and the nonzero numerator. Extract the pole coefficient with exponentially smaller error locally, and Taylor expand at theta=t/sqrt(d) to obtain the CLT.

The mean and variance slopes have particularly physical forms. At rho, a run of marked tiles has geometric length with success 1−rho^s, followed by a positive run of ordinary tiles with success 1−rho. In the implicit-pole equation these are independent Boltzmann run lengths. Put
  L = s/(1−rho^s) + 1/(1−rho),
  V = s² rho^s/(1−rho^s)^2 + rho/(1−rho)^2.
Then mu_s=1/L and sigma_s²=V/L³ (differentiate log u + log E[(rho(u)/rho)^length]=0 twice). Hence
  (R_d−mu_s d)/sqrt(sigma_s² d) -> standard normal.
For binary s1 this is mean d/4, variance d/16 to leading order, not the ordinary Hamming weight. For Fibonacci s2, mu=0.1708203932499369, variance slope=0.041052449399714. If the cap is mu_s d+t sqrt(sigma_s²d), the retained share tends to Phi(t). Fixed polynomial caps are deep below this linear threshold.

Full exponential rates also follow directly without the pole heuristic. For r/d→alpha in (0,1/(s+1)), k/d→beta with alpha<beta<(1−alpha)/s, Stirling gives
  E_s(alpha,beta) = beta H(alpha/beta) + (1−s beta)H(alpha/(1−s beta)),
where H is binary entropy in natural logs. Uniform polynomial-factor binomial bounds and O(d) possible k give lim d^−1 log number of words of r runs = S_s(alpha)=max_beta E_s. The maximizer is unique by strict concavity in beta, and solves
  beta(1−s beta−alpha)^s = (beta−alpha)(1−s beta)^s.
At s2 it is explicit: beta=(6−alpha−sqrt((6−alpha)^2−32))/16. Boundary by continuity, S_s is concave, its unique maximum log(1/rho) occurs at mu_s (also follows from the exponential Chernoff concentration). Hence cap share at alpha<mu_s has exact exponent S_s(alpha)−log(1/rho)<0; the complementary tail at alpha>mu_s has that same expression. This separates the no-holes arithmetic property from exponential physical support loss.

## Replay and structural bridges

DP on physical append states (last tile ordinary or marked) agrees with binomial run coefficients for all s=2..8,d<=80,bounded r: 9,153 exact coefficients and 9,153 Brown controls. The s1 case is the ordinary binary run endpoint choice proof. S313's Moser and D are the R<=2 cross-sections of this SAME family. Peer S6012's cyclic figurate balance optimization and S88's three-binomial packing split use related binomial windows, but a different physical word grammar. The Zeckendorf Ferrers addresses here have a named marked-run budget; the exact entropy threshold provides a way to price how much information a finite figurate cap loses, in contrast with S14's algebraically saturated score lattice and Rule90's binary parity shadow. This is a run-layer theorem and completeness of distinct-index additive sums, not Pollock's bounded-number-of-summands conjecture, actual Gilbreath, or Chan–Pak.
