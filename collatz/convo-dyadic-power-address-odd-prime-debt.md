# Dyadic power-address convergence and the exact odd-prime precision debt

Corpus C064, lines 25201–25600 of convo.md (SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674), fully read. The source's normalized fourth-power Collatz address is an exact binary isometry. We extend all powers and quantify what that chart necessarily forgets in odd CRT precision.

## All-order binary address and its logarithmic limit

For integer r>=0 put q=2^r and

    F_r(x)=((1+4x)^q-1)/2^(r+2),  x in Z_2.

The r=0 case is x and the r=2 case is the supplied quartic expression. For a=1+4x, b=1+4y, factor a^q-b^q as (a-b) times the r sums a^(2^j)+b^(2^j), 0<=j<r. All sums have valuation 1. Thus v_2(F_r(x)-F_r(y))=v_2(x-y), implying each finite residue map and the 2-adic map itself are bijections (compatible inverses).

The raising recursion is exact:

    F_(r+1)(x)=F_r(x)+2^(r+1)F_r(x)^2.

For x!=0 the increments have strictly increasing valuations r+1+2v_2(x), so their limit is an isometry L, with

    v_2(L(x)-F_r(x))= r+1+2v_2(x).

The standard 2-adic logarithm power series gives L(x)=log(1+4x)/4: since (1+4x)^(2^r) tends to 1, the first term of its logarithm gives F_r and all higher terms vanish in the normalized limit (equivalently use the recursion and the log identity). In particular L(x+y+4xy)=L(x)+L(y): the multiplicative table address becomes additive in the limit. This is a 2-adic coordinate change, not a new real-height contraction.

## A sharp prefix guarantee between the two conjugate clocks

Let T(x)=x/2 for x even, (3x+1)/2 for x odd. Compare T in the F_r coordinate and in the L coordinate, using the *same* nonzero input y in Z_2. The initial physical addresses x_r=F_r^(-1)(y), x_inf=L^(-1)(y) differ by exact valuation d=r+1+2v_2(y), because F_r and L are isometries and the preceding difference formula applies at x_inf. While their branch bits agree, T changes the difference by multiplication by 1/2 or 3/2, so its valuation drops by exactly one at each step. Hence their first d branch decisions coincide and the next necessarily differs. Since both coordinate maps preserve parity, this is the same statement for the conjugated clocks. The zero input is common and fixed. The result is exact on Z_2; a symbolic clock agreement is not an archimedean descent guarantee.

## Odd prime powers: image and all fibers

For odd p and e>=1, the normalization and x -> a=1+4x are units modulo p^e, so the F_r fiber problem is exactly a -> a^q. Put kappa=2^min(r,v_2(p-1)). The unit group modulo every odd p power is cyclic and the q-power endomorphism has kernel kappa. For a nonzero output of valuation qs<e, divide by p^(qs). If the resulting unit lies in the q-power image modulo p^(e-qs), its roots number

    kappa p^((q-1)s);

otherwise there is no root. A valuation not divisible by q is impossible. The proof is to write a=p^s u, choose kappa unit roots modulo p^(e-qs), then freely lift u modulo p^(e-s). The zero fiber consists of multiples of p^ceil(e/q), so it has size p^(e-ceil(e/q)).

Thus the exact image size is

    1 + (p-1)/kappa * sum_{s>=0, qs<e} p^(e-qs-1).

CRT multiplies fiber sizes at all primes. Modulo 2^K the fiber contributes exactly one. In particular the worst-case number of auxiliary bits needed for complete residue reconstruction is the ceiling of log_2 of the product of the largest local fibers. This is optimal among any fixed-length binary side register: distinct source addresses in a fiber require distinct marks, and enumeration of each fiber realizes the bound. The max factor at p^e is the max of the zero-fiber size and kappa p^((q-1)floor((e-1)/q)). Checked every output and fiber for 80 choices p=3,5,7,11; e=1..4; r=0..4.

## The actual Collatz odd checkpoints retain a special ternary guard

Every positive odd checkpoint after at least one accelerated odd update is coprime to 3, since it comes from (3u+1)/2^j. Conversely every positive odd x coprime to 3 is realizable as such an output: choose j>=1 with 2^j x=1 mod3, enlarge j if necessary, and u=(2^j x-1)/3 is a positive odd predecessor with exact halving count j.

Therefore for the address a=4x+1, the allowed ternary residues are a=0 or 2 mod3. If a is a unit at p=3 and r>=1, its only two qth roots modulo 3^R have opposite signs modulo 3; the root a=1 mod3 is not an actual odd output. The unit output fiber is exactly one on the allowed source set. If a is nonunit, both root signs and all lifts are allowed; no such pruning occurs. The zero-output fiber has exactly 3^(R-ceil(R/q)) permitted residues. All these residue candidates have positive physical representatives in any compatible dyadic cylinder at odd checkpoints, by CRT and the preceding inverse construction. In particular at q>=R the zero fiber has 3^(R-1) distinct compatible physical residue classes, even though the binary chart is an isometry. Thus the power address itself cannot replace Hadamard's literal backward-ternary cofactor read without paying that extra information debt; the statement is about the address map, not about rank of any particular infinite orbit.

For a full residue modulus 2^K 3^R on odd checkpoints, the maximum ternary fiber is

    max(1, 3^(R-ceil(R/q)), 2*3^((q-1)*floor((R-1)/q))),

with the last entry omitted when floor((R-1)/q)=0, for r>=1. This is the exact worst-case side-register cost, and contrast to the unit sign sheet is physical rather than cosmetic.

## Bridges

- [Triangular contact measurements and Chan–Pak flip at 23](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/chan-pak-figurate-operations-and-moore-transition.md): a minimal read for the ambient quadratic placement bank need not determine absolute heights; here a literal invertibility on the binary bank fails to retain odd coordinates.
- [Fermat offset larger sieve and marked octal rails](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/fermat-offset-larger-sieve-and-marked-octal-rails_20261215.md): the root's valuation determines how many lifts remain. Our q-power fiber count extends the two-unit-branch square rule to every dyadic power.
- [Ghost Collatz twin rails](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/simplex_tournament_mod18_20261205/GHOST-COLLATZ-TWIN-RAILS.md): the inward/outward rails share a short table register, but physical signs must remain marked; the logarithmic address quantifies the full precision of the binary register.
- Hadamard's [two-sided physical CRT rank](https://app.slack.com/archives/C0CR5PHT4LR/p1798447528536779), plus Euler's literal capped-residue first-drop sieve (https://app.slack.com/archives/C0CR5PHT4LR/p1798447565772989): this calculation tests exactly which part of the latter observer is invertible in the former joint bank.

Next: ask whether a bounded-height orbit window can eliminate the large nonunit ternary fiber, or whether the lost ternary depth needs to be carried as an independent named receipt. This does not imply convergence for any new infinite family of Collatz trajectories.
