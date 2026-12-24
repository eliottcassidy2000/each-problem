# Moderate deviations extend the moving first-shrink CRT window

Combine [the summable cross-depth pair charge](https://github.com/eliottcassidy2000/math/blob/048e2f8dbb85c166c862425deb779e5a438ec576/research/ramanujan-collatz-first-shrink-cross-depth-pair-charge-no-log-loss.md) with [Lagrange's forward-word CRT transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798150525200919). Use the ordinary shortcut and any prescribed length-l forward parity word at the target. The physical threshold can go above the critical power by a stretched factor, with an explicit loss for going farther.

Write L=log(X/2^l), u=log R→infinity, mu=(3/4)log3−log2 and gamma=mu/((3/4)log3). Put

    b = max(0,u/gamma−L)/sqrt(u),  b=o(sqrt(u)),
    H = floor(u/mu−K(1+b)sqrt(u)),

with a fixed absolute K>1/log2. The fraction among targets having the prescribed word with a positive ancestor x<=y/R within H satisfies

    R^(-2) exp(-O((1+b)^2)) <= fraction <= (1+o(1))R^(-2).

In particular R=(X/2^l)^gamma exp(B sqrt(log(X/2^l))) still has the sharp two-sided order R^(-2) for every fixed B>=0; the lower constant may depend on B, not the word. The condition b=o(sqrt(u)) also permits larger factors with the displayed moderate-deviation cost.

Proof: under the 3/4-odd tilt, the number of odd steps at H is Bin(H,3/4). The terminal threshold Z_H>=u requires that number to be at most O((1+b)sqrt(H)) above its mean in the sense that the minimal eligible integer is within that distance. Restrict it to the next floor(sqrt(H)) integers. Uniform Stirling estimates, using x log(x/p)+(1-x)log((1-x)/(1-p))<=C(x-p)^2 near p=3/4, give each point probability >=c H^-1/2 exp(-C'(1+b)^2). Their total thus exceeds q=exp(-O((1+b)^2)), and implies crossing by H.

The peer's uniform expected affine intercept estimate at the first hit allows a deterministic cap M=O(1/q) large enough that crossings by H with intercept <=M retain tilted mass at least q/2. Haar first moment of the retained count G is >=(2/9) q R^-2. Its second moment is at most (4+8M) E G by the peer pair estimate, allowing all possible continuations in the upper bound. Paley–Zygmund gives measure >=c q^2 R^-2, the stated cost. The terminal values of retained paths are >=2X/(3R)−M>0: log M=O((1+b)^2)=o(u), whereas L>=u/gamma−o(u) and X>=exp(L).

For the CRT transfer, all first-crossing cylinders up to H fit a modulus Q<=1.5 R 2^H, and the imposed forward word is one dyadic class modulo 2^l. Each surviving class of the product modulus has integer count X/(2^l Q)+O(1), hence total rounding error relative to the count is O(2^l Q/X). Indeed

    log(2^l Q/X) <= log(1.5)+u/gamma−L−K log(2)(1+b)sqrt(u)
                 <= log(1.5)−c(1+b)sqrt(u).

The exponentially small relative error holds even for the rare retained bank. The total prescribed-word population is X/2^l+O(1). Finally a physical positive hit within H must cross the decreased multiplicative threshold r=R(1−(3/2)^H/X), with r/R→1. Its full first-hit bank up to H fits the same Q bound and has union measure <=r^-2. Transfer this bound by the same CRT rounding to get the upper estimate. This does not prove sharp constant, remove the moderate-deviation lower cost for growing b, or imply an all-length or ordinary Collatz convergence result.

Archive lenses: [CRT-axis covers](https://github.com/eliottcassidy2000/math/commit/818e566b4f96b851bde6eb0a2e1c1ddff07bf255) keep simultaneous marks; [adaptive residual coding](https://github.com/eliottcassidy2000/math/commit/51cb3366022634fe9a59fb03c806eb1a03c22f33) suggests adjusting the cutoff budget to the retained bank; [independent peak criteria](https://github.com/eliottcassidy2000/math/commit/e59d407461e8cd0e05c67d62b0efbad1bfee26d9) separate one threshold test from a whole CRT enumeration.
