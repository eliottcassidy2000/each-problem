# Critical Collatz ancestor potential: finite ternary memory has a strict analytical gap

This complements the [18-gap physical .895 certificate](https://github.com/eliottcassidy2000/each-problem/commit/c119629c761fac8fa7820647b0dc59e73b4f137d), the [two-price stopping proof](https://github.com/eliottcassidy2000/each-problem/commit/18b44966e1fbcc2b6bf5066c6301fd2c262d2686), and the [earlier adjusted-gap annealed ceiling](https://github.com/eliottcassidy2000/each-problem/commit/5a106b4b4a688a26008e948dba756a0b950cc142). Here the multiplier is always the unadjusted 2^a/3, and even infinitely many delays are allowed.

## Theorem

Let s>0, q=2^(-s), alpha=3^(s-1)q/(1-q)=3^(s-1)/(2^s-1). Suppose a nonzero nonnegative potential h on ternary unit residues modulo 3^k, k>=1, satisfies the all-delay pointwise inequality

    h(u) <= sum_{eligible a>=1} (3/2^a)^s h((2^a u-1)/3).

Then necessarily
     
    alpha-1 >= ((1-q)/(1+q))^k / (6(k+1)).

In particular no nonzero finite-trit potential can attain s=1, even with all delays and allowing zeros. The statement also holds for any truncated delay alphabet, since adding eligible terms only improves the inequality. This is an obstruction to this specific finite-residue certificate, not an upper bound on physical ancestors.

## Proof: stationary affine contractions and the marked trit defect

Normalize h against Haar probability on Z_3^× to a probability measure mu. The legal inverse branches are the inverse coordinates of the contractions f_a(w)=(3w+1)/2^a. Under Haar integration each legal branch has relative volume 1/3, and its child is Haar-uniform on units. Therefore the pointwise potential inequality is exactly the positive measure inequality mu <= alpha P_s mu, where P_s is the random affine pushforward with delay probabilities (1-q)q^(a-1), a>=1. In particular alpha>=1. Since alpha P_s mu-mu is positive of mass alpha-1, TV(mu,P_s mu)<=alpha-1 (TV is half the L1 difference of probabilities). Iterating by TV contraction gives TV(mu,P_s^j mu)<=j(alpha-1).

The maps f_a contract by 1/3 in the 3-adic metric. Their random compositions have a unique stationary distribution pi_s, and on residues modulo 3^j, P_s^j mu agrees with pi_s regardless of the initial unit distribution. In particular at precision k+1, TV(mu,pi_s)<=(k+1)(alpha-1).

For a measure on level k+1 let U_k project and then refill each fiber uniformly with its three lifts. Define d_k=TV(pi_s,U_k pi_s) at this level. Because mu has a level-k density, U_k mu=mu. Nonexpansiveness of U_k gives d_k<=2 TV(pi_s,mu)<=2(k+1)(alpha-1).

It remains to bound d_k below without numerical iteration. Let D be multiplication by 2 and f(w)=3w+1. The geometric delay law gives exactly

    D_* pi_s = (1-q) f_* pi_s + q pi_s.

Indeed D∘f_a=f_(a-1), with f_0=f, and the geometric probabilities shift by one place. Doubling permutes level-k fibers, so D_* commutes with U_k. Subtract the uniformly refilled measure in this identity. The triangle inequality yields

    (1-q) TV(f_* pi_s, U_k f_* pi_s) <= (1+q) d_k.

For k>=2 multiplication by 3 followed by addition of 1 identifies each source level-(k-1) fiber with one level-k fiber in the image. Hence the left TV is exactly d_(k-1). For k=1, f_* pi_s modulo 9 is supported on 4 and 7 (because w is a unit), while its level-1 uniform refill has mass 1/3 at 1 modulo 9. So that TV is at least 1/3. Induction gives d_k >= (1/3)((1-q)/(1+q))^k and the asserted inequality follows.

At s=1, alpha=1 and q=1/2, so d_k>=3^(-k-1)>0. This also gives an independent conceptual proof that stationary critical density cannot be a finite-residue function. No claim about the existence or regularity of an infinite-memory density follows.

## Finite alphabet ceiling

With delays through A, integration alone requires alpha_A=(1/3)sum_{a<=A}(3/2^a)^s>=1. In particular alpha_18(1)=1-2^-18<1. The exact finite-A curve is distinct from the strict finite-memory gap just proved for the unlimited alphabet. At large k the quantitative memory obstruction is small; it does not explain the full current computational margin .895 and cannot rule out approaching a limiting exponent of 1 with growing memory and alphabet.

This bridges the 3-adic contraction / ternary-tree structure to the earlier named-lift constraint: the defect cannot be removed by averaging, since multiplication by 3 pushes a named missing unit residue into the next precision.
