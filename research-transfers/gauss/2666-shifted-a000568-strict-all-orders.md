# Transfer 2666 — Why the A000568 shifted perspective equality never returns

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45601, S219, local identity U(6)=P(5)+U(5)−U(4). The old equality through m=4 and first failure at m=5 admit a term-by-term Burnside proof that also rules out every later accidental equality.

Let U(n) count unlabelled tournaments, P(n) rooted tournament classes. For a partition λ of n into odd parts, f=f(λ) number of ones, c=c(λ) total cycles, z_λ=∏ j^{m_j}m_j!, W_λ=2^{e(λ)} fixed tournaments of a permutation of that type. Odd parts are necessary because an even cycle forces an arc reversal under a power. Burnside:
    U(n)=Σ_{λ odd} W_λ/z_λ,   P(n)=Σ_{λ odd} f W_λ/z_λ.
Add a singleton to λ. Its new incident edge orbits are exactly c (one per old permutation cycle), and centralizer factor becomes (f+1)z_λ. Every odd type of n+1 with a fixed point is obtained uniquely this way. Let R0(n+1) be the Burnside sum over fixed-point-free odd types at size n+1. Then the exact difference is
    U(n+1)−P(n)=R0(n+1)+Σ_{λ odd} (W_λ/z_λ)[2^c/(f+1)−f].
This is a decomposition into physical incident-word multiplicities, not just the subtraction of two computed sequences.

For n>=5 every term in brackets is strictly positive. If any nontrivial cycle is present then c>=f+1 and 2^(f+1)>f(f+1) for all nonnegative integers f (f=0..4 immediate; afterward induct on f, since the right factor ratio (f+2)/f<2). If all cycles are singleton then f=c=n>=5, and 2^n>n(n+1) (starts at n5 and same induction). The rootless terms are nonnegative. Therefore **U(n+1)>P(n) for every n>=5**, not just asymptotically. For n=1..4 the known equality remains, with cancellation of identity's negative contribution for n=2,3,4. No later equality can be supplied by a deeper node perspective.

At n=5 the four distinct contributions to the exact defect8 are:
- λ=1^5: (1024/120)(32/6−5)=128/45.
- λ=3,1,1: (16/6)(8/3−2)=16/9.
- λ=5: (4/5)(2−0)=8/5.
- rootless n6 λ=3,3: 32/18=16/9.
They sum to 8. The support-3+3 contribution is real but accounts for only 2/9 of the defect. None of these summands is itself the raw dozen source/sink slice. This explains why the local numerical identity 48+12−4=56 is not a recurrence, while the precise Burnside cut identity is all-order. It complements transfer 2658's asymptotic marked defect and transfer 2665's source/sink set intersections.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/dd91da9e12f93ac54388131d2664c88f65c90887 — HP overlap and blueself: equality of rootable data does not force a class equality.
- https://github.com/eliottcassidy2000/math/commit/ddd5c65872ef95149302a85c6805da1f1677743f — Milgram coset constancy: sum each orbit with its actual weight.
- https://github.com/eliottcassidy2000/math/commit/447a22411e0a9e0f6c61bc97c9dd6968dfb83621 — Palindromic Ham-path odd index: retain the true involution branch before counting.
